import { store } from '../store.js';

// The lines of one warning: the "Updated" mark, the first line, the rest, and when it was sent.
function card(w) {
  const { mark, first, rest } = store.warningLines(w);
  return `${mark ? `<p class="mark">${mark}</p>` : ''}<p class="first">${first}</p>
    ${rest.map(l => `<p>${l}</p>`).join('')}<p class="sent">${store.text('warnSentAt', { time: w.at })}</p>`;
}

// Spec 03: trains first, then other means of transport; "Buy ticket" only where a ticket is sold; a taxi,
// which has no departure time, has "Chiama un taxi" instead (R5).
// The ways stay folded under "Vedi alternative", so the card keeps only the main facts (2026-12-10).
function ways({ trains, others }, open) {
  const t = (key, values) => store.text(key, values);
  // Train rows are cards; no vehicle picture, since a bus or a taxi has none.
  const row = (text, ticket, train) => `<li class="${train ? 'train' : ''}"><span>${text}</span>${ticket ? `<button type="button" class="buy"
    data-from="${ticket.from}" data-to="${ticket.to}" data-depart="${ticket.depart}" data-means="${ticket.means}"
    aria-label="${t(ticket.depart ? 'buyTicketLabel' : 'callTaxiLabel', ticket)}">${t(ticket.depart ? 'buyTicket' : 'callTaxi')}</button>` : ''}</li>`;
  const items = trains.map(w => row(
    `${t(`wayRole.${w.role}`)} ${t(w.own ? 'wayOwn' : 'wayTrain', w)}${w.delay ? ' ' + t('wayDelay', { minutes: w.delay }) : ''}`,
    !w.own && { ...w, means: t('ticketMeansTrain', w) }, true));
  if (!trains.length && others.length) items.push(row(t('wayNoTrain')));
  items.push(...others.map(o => row(t(o.depart ? 'wayOther' : 'wayTaxi', o), (o.ticket || !o.depart) && { ...o, depart: o.depart ?? '', means: o.name })));
  if (!items.length) items.push(row(t('wayNothing')));
  return `<details class="ways"${open ? ' open' : ''}><summary>${t('waysShow')}</summary><ul>${items.join('')}</ul></details>`;
}

// Spec 02: warnings sent unasked, newest first: the Avvisi page, over the app, opened from the bell,
// a push or a train's chip (author's decision, 2026-12-17). Attribute: open; closed, only the announcements stay.
// Sends "warnings-closed" and "buy-ticket". Only warnings that arrive while the clock moves are announced (spec 00, R12).
class MtWarnings extends HTMLElement {
  shown = 0;

  connectedCallback() {
    this.innerHTML = `
      <div class="announce" role="alert"></div>
      <section class="page" role="dialog" aria-modal="true" aria-labelledby="mt-warnings-title">
        <header class="top">
          <h2 id="mt-warnings-title" tabindex="-1">${store.text('warningsTitle')}</h2>
          <button type="button" class="close" aria-label="${store.text('warningsClose')}"><img src="assets/icons/close-white.svg" alt="" width="32" height="32"></button>
        </header>
        <ol></ol>
        <p class="none">${store.text('warningsNone')}</p>
      </section>`;
    const close = () => this.dispatchEvent(new CustomEvent('warnings-closed', { bubbles: true }));
    this.querySelector('.close').addEventListener('click', close);
    this.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    this.addEventListener('click', e => {
      const buy = e.target.closest('.buy');
      if (buy) this.dispatchEvent(new CustomEvent('buy-ticket', { bubbles: true, detail: { ...buy.dataset } }));
    });
    store.addEventListener('change', this.update);
    this.update();
  }

  disconnectedCallback() { store.removeEventListener('change', this.update); }

  update = e => {
    const warnings = store.warnings();
    const moved = e?.detail === 'clock' || e?.detail === 'running';
    if (moved && warnings.length === this.shown) return; // nothing new; keep the last announcement
    const announce = this.querySelector('.announce');
    announce.textContent = moved ? warnings.slice(this.shown).map(w => { const { mark, first, rest } = store.warningLines(w); return [mark, first, ...rest].filter(Boolean).join(' '); }).join(' ') : '';
    this.shown = warnings.length;
    this.querySelector('.none').hidden = !!warnings.length;
    // One card per train (option C, 2026-12-09): its newest warning, a notice only when there is nothing else,
    // with the other ways under it; the older ones fold under "N earlier updates".
    const opened = (number, part) => !!this.querySelector(`[data-number="${number}"] > .${part}[open]`);
    // Where the train is opens inside its warning, so the commuter keeps their place; a train cancelled for its whole
    // run is nowhere to be seen (usability test findings 5 and 9).
    const gone = number => store.runningOf(number).some(e => e.cancelled && !e.cancelledFrom);
    const byTrain = new Map();
    for (const w of warnings.slice().reverse()) byTrain.set(w.number, [...(byTrain.get(w.number) ?? []), w]);
    this.querySelector('ol').innerHTML = [...byTrain.values()].map(list => {
      const main = list.find(w => w.kind !== 'notice') ?? list[0];
      const earlier = list.filter(w => w !== main);
      return `<li class="${main.kind}" data-number="${main.number}" tabindex="-1">
        <p class="number"><span class="brand">${store.text('buyRegionale')}</span> ${main.number}</p>
        ${card(main)}
        ${main.ways ? ways(main.ways, opened(main.number, 'ways')) : ''}
        ${gone(main.number) ? '' : `<details class="where"${opened(main.number, 'where') ? ' open' : ''}><summary>${store.text('seeTrain')}</summary>
          <mt-train-status number="${main.number}"></mt-train-status></details>`}
        ${earlier.length ? `<details class="earlier"><summary>${store.text(earlier.length === 1 ? 'earlierOne' : 'earlierMany', { count: earlier.length })}</summary>
          <ol>${earlier.map(w => `<li class="${w.kind}">${card(w)}</li>`).join('')}</ol></details>` : ''}
      </li>`;
    }).join('');
  };
}

if (!customElements.get('mt-warnings'))
 customElements.define('mt-warnings', MtWarnings);
