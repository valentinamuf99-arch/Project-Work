import { store, toMinutes, toTime } from '../store.js';

// The lines of one warning: the "Updated" mark, the first line, the rest, and when it was sent.
function card(w) {
  const { mark, first, rest } = store.warningLines(w);
  return `${mark ? `<p class="mark">${mark}</p>` : ''}<p class="first">${first}</p>
    ${rest.map(l => `<p>${l}</p>`).join('')}<p class="sent">${store.text('warnSentAt', { time: w.at })}</p>`;
}

// Scheduled departure of a saved train from the get-on stop, and whether a ticket for it can still be changed.
const departure = number => store.data.trains.find(t => t.number === number).stops
  .find(s => s.stop === store.saved.find(x => x.number === number).from).depart;
const ticketChangeable = number => store.minutes < toMinutes(departure(number));
// The app sells a train's ticket until five minutes before its scheduled departure, however late the train is (R7).
const saleEnds = w => toMinutes(w.depart) - 5;
const onSale = w => store.minutes <= saleEnds(w);

// Spec 03: trains first, then other means of transport, each with whether the commuter's pass or ticket is valid on it (R6)
// and one action at most: nothing where it is valid, "Cambia orario" for a ticket on another train, "Acquista il
// biglietto" where one must be bought; a taxi, which has no departure time, has "Chiama un taxi" (R5).
// The ways stay folded under "Vedi alternative", so the card keeps only the main facts (2026-12-10).
// A single ticket (Trenitalia rules read on 2026-12-17): its time can be changed until the scheduled departure of its
// train; after that it is valid as it is on the first train that leaves, and stays invalid on the later ones once that has gone.
// The ways are the ones that can still be taken now, not those found when the warning was sent (R1, 2026-12-17).
// number: the saved train the ways replace.
function ways(open, number) {
  const t = (key, values) => store.text(key, values);
  const saved = store.saved.find(s => s.number === number);
  const { trains, others } = store.ways(saved, store.minutes);
  const ticket = store.holds === 'ticket';
  const pass = !ticket && store.passCovers(saved.from, saved.to); // a pass for another route is never mentioned
  const depart = departure(number);
  const changeable = ticketChangeable(number);
  const first = Math.min(...store.trainsFrom(saved, toMinutes(depart), store.minutes).filter(w => !w.own).map(w => w.leaves));
  // kind: "yes" (tick), "no" (triangle: something must be bought) or none.
  const note = (key, kind = '', values) => `<span class="valid ${kind}">${kind === 'no' ? '<img src="assets/icons/warning.svg" alt="" width="16" height="16">' : ''}${t(key, values)}</span>`;
  const action = (key, o, current = '') => `<button type="button" class="buy" data-from="${o.from}" data-to="${o.to}"
    data-depart="${o.depart ?? ''}" data-means="${o.means}" data-current="${current}" aria-label="${t(`${key}Label`, o)}">${t(key)}</button>`;
  // No vehicle picture, since a bus or a taxi has none.
  const row = (text, rest = '', train) => `<li class="${train ? 'train' : ''}"><span>${text}</span>${rest}</li>`;
  // why: the note that says why a ticket must be bought, if any. Once the app stops selling it, the card readers in the
  // station still do (R7).
  const buy = (w, o, why = '') => onSale(w)
    ? `${why}${action('buyTicket', o)}<span class="until">${t('buyUntil', { time: toTime(saleEnds(w)) })}</span>`
    : `${note('saleClosed', 'no')}<span class="pay">${t('payAtStation')}</span>`;
  const onTrain = w => {
    const o = { ...w, means: t('ticketMeansTrain', w) };
    if (pass) return note('validPass', 'yes');
    if (ticket && changeable && !w.own) return note('changeBy', '', { depart }) + action('changeTicket', o, t('ticketCurrentValue', { number, depart }));
    if (ticket) return w.own || w.leaves === first ? note('validTicket', 'yes') : buy(w, o, note('firstTrainOnly', 'no'));
    return w.own ? '' : buy(w, o);
  };
  const onOther = o => !o.depart ? action('callTaxi', { ...o, means: o.name })
    : (ticket ? note('invalidTicket', 'no') : pass ? note('invalidPass', 'no') : '') + (o.ticket ? action('buyTicket', { ...o, means: o.name }) : '');
  // A fault on a stretch of the line ("between", spec 03, R8): which of these trains run on it too. Facts only, no forecast.
  const [a, b] = store.runningOf(number).findLast(e => e.reason)?.between ?? [];
  const same = trains.filter(w => {
    const stops = store.data.trains.find(x => x.number === w.number).stops.map(s => s.stop);
    return a && !w.own && stops.includes(a) && stops.indexOf(a) < stops.indexOf(b);
  });
  const key = same.length > 1 ? 'sameLineMany' : 'sameLineOne';
  const line = !same.length ? '' : `<p class="same-line">${t(key, { a, b, depart: same[0].depart })}${
    same.some(w => w.delay) ? '' : ` ${t(`${key}Ok`)}`}</p>`;
  const items = trains.map(w => row(
    `${t(`wayRole.${w.role}`)} ${t(w.own ? 'wayOwn' : 'wayTrain', w)}${w.delay ? ' ' + t('wayDelay', { minutes: w.delay }) : ''}`, onTrain(w), true));
  if (!trains.length && others.length) items.push(row(t('wayNoTrain')));
  items.push(...others.map(o => row(t(o.depart ? 'wayOther' : 'wayTaxi', o), onOther(o))));
  if (!items.length) items.push(row(t('wayNothing')));
  return `<details class="ways"${open ? ' open' : ''}><summary>${t('waysShow')}</summary>${line}<ul>${items.join('')}</ul></details>`;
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
    const fresh = !moved || warnings.length !== this.shown;
    // The ways and what they say about tickets also change with the time alone.
    const now = JSON.stringify(store.saved.map(s => {
      const w = store.ways(s, store.minutes);
      return [ticketChangeable(s.number), w, w.trains.map(onSale)];
    }));
    if (!fresh && now === this.now) return; // nothing new
    this.now = now;
    if (fresh) this.querySelector('.announce').textContent = moved ? warnings.slice(this.shown).map(w => { const { mark, first, rest } = store.warningLines(w); return [mark, first, ...rest].filter(Boolean).join(' '); }).join(' ') : '';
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
        ${main.ways ? ways(opened(main.number, 'ways'), main.number) : ''}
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
