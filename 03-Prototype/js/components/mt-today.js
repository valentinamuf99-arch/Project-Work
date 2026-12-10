import { store } from '../store.js';

// "I miei treni" on the home (author's decision, 2026-12-10): the commuter opens the app on the home, so the state of
// today's usual trains is there, without going to Infomobilità. Never "in orario" unless the operator gives a delay
// of 0 (spec 02, R4). Tapping a train sends "open-train"; with no train saved, "tab-selected" (info) opens the set-up.
class MtToday extends HTMLElement {
  connectedCallback() {
    this.addEventListener('click', this.onClick);
    store.addEventListener('change', this.render);
    this.render();
  }

  disconnectedCallback() { store.removeEventListener('change', this.render); }

  // The line under a train, and whether it is bad news (cancelled, or late by the limit or more).
  state(saved, stops) {
    const t = (key, values) => store.text(key, values);
    if (!saved.days.includes(store.now.day)) return { text: t('notTripDay') };
    const e = store.stateOf(saved.number);
    if (e?.cancelled) return { text: e.cancelledFrom ? t('cancelledPart', { from: e.cancelledFrom, to: e.cancelledTo ?? stops.at(-1).stop }) : t('cancelledWhole'), bad: true };
    if (e?.delay > 0) return { text: t('todayLate', { minutes: e.delay }), bad: e.delay >= saved.limit };
    if (e?.delay === 0) return { text: t('todayOnTime') };
    return { text: t('noNews') };
  }

  render = () => {
    const t = (key, values) => store.text(key, values);
    const rows = store.saved.map(saved => {
      const stops = store.data.trains.find(tr => tr.number === saved.number).stops;
      const at = name => stops.find(s => s.stop === name);
      const { text, bad } = this.state(saved, stops);
      return `<li><button type="button" data-number="${saved.number}">
        <span class="what"><b>${t('summaryTrain', saved)}</b>
          <span>${t('summaryStops', { from: saved.from, depart: at(saved.from).depart, to: saved.to, arrive: at(saved.to).arrive })}</span>
          <span class="state${bad ? ' bad' : ''}">${text}</span></span>
        <img src="assets/icons/chevron-right.svg" alt="" width="22" height="22"></button></li>`;
    }).join('');
    this.innerHTML = `
      <h2>${t('myTrainsTitle')}</h2>
      ${rows ? `<ul>${rows}</ul>` : `<button type="button" class="add"><b>${t('todayEmpty')}</b><span>${t('todayEmptyNote')}</span></button>`}`;
  };

  onClick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.number) this.dispatchEvent(new CustomEvent('open-train', { bubbles: true, detail: b.dataset.number }));
    else this.dispatchEvent(new CustomEvent('tab-selected', { bubbles: true, detail: 'info' }));
  };
}

if (!customElements.get('mt-today')) customElements.define('mt-today', MtToday);
