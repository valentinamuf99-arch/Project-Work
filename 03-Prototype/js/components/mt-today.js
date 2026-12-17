import { store } from '../store.js';

// "Treni salvati" on the home (author's decision, 2026-12-10): the commuter opens the app on the home, so the state of
// today's usual trains is there, without going to the Treni salvati page. Never "in orario" unless the operator gives a delay
// of 0 (spec 02, R4). Tapping a train sends "open-train"; "Aggiungi un treno" and "Vedi tutti" send "tab-selected" (info),
// which opens the set-up when no train is saved, the list of saved trains otherwise.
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
    // Only the first saved train, so the home stays short; the others are one tap away in Treni salvati (2026-12-10).
    const rows = store.saved.slice(0, 1).map(saved => {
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
      ${rows ? `<ul>${rows}</ul>` : `<div class="empty"><b>${t('todayEmpty')}</b><span>${t('todayEmptyNote')}</span>
        <button type="button" class="add">${t('todayAdd')}</button></div>`}
      ${store.saved.length > 1 ? `<button type="button" class="all">${t('todayAll', { count: store.saved.length })}</button>` : ''}`;
  };

  onClick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.number) this.dispatchEvent(new CustomEvent('open-train', { bubbles: true, detail: b.dataset.number }));
    else this.dispatchEvent(new CustomEvent('tab-selected', { bubbles: true, detail: 'info' }));
  };
}

if (!customElements.get('mt-today')) customElements.define('mt-today', MtToday);
