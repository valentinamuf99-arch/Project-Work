import { store, toMinutes } from '../store.js';

// Spec 01, step 6: one saved train, drawn as the card of "Treni seguiti" in the Trenitalia app (screenshot of 2026-12-17):
// train and remove button (R5), stops with times and duration, then "Modifica" and a chip with today's state.
// Our own addition is the line with the limit and the days. Tapping the stops opens the train; "Modifica" sends "train-edit";
// the chip sends "open-warnings" (detail: the train) when the train has a warning.
// The "open" attribute shows what the operator says about it now (spec 02, R4).
class MtTrainSummary extends HTMLElement {
  static observedAttributes = ['open'];

  connectedCallback() {
    const saved = store.saved.find(t => t.number === this.getAttribute('number'));
    const stops = store.data.trains.find(t => t.number === saved.number).stops;
    const at = name => stops.find(s => s.stop === name);
    const minutes = toMinutes(at(saved.to).arrive) - toMinutes(at(saved.from).depart);
    const duration = store.text(minutes >= 60 ? 'durationHours' : 'durationMinutes', { h: Math.floor(minutes / 60), m: minutes % 60 });
    this.innerHTML = `
      <p class="number"><span class="brand">${store.text('buyRegionale')}</span><span>${saved.number}</span>
        <button type="button" class="remove" aria-label="${store.text('removeTrainLabel', { number: saved.number })}"><img src="assets/icons/trash.svg" alt="" width="24" height="24"></button></p>
      <button type="button" class="toggle" aria-expanded="false">
        <span class="sr-only">${store.text('summaryStops', { from: saved.from, depart: at(saved.from).depart, to: saved.to, arrive: at(saved.to).arrive })}. <span class="action"></span></span>
        <span class="end" aria-hidden="true"><span class="stop">${saved.from}</span><span class="time">${at(saved.from).depart}</span></span>
        <span class="duration" aria-hidden="true">${duration}</span>
        <span class="end" aria-hidden="true"><span class="stop">${saved.to}</span><span class="time">${at(saved.to).arrive}</span></span>
      </button>
      <p class="alert"><span>${store.text('summaryLimit', { minutes: saved.limit })}</span> <span>${store.text('summaryDays', { days: saved.days.map(d => store.text(`dayShort.${d}`)).join(', ') })}</span></p>
      <div class="foot">
        <button type="button" class="edit" aria-label="${store.text('editTrainLabel', { number: saved.number })}"><img src="assets/icons/bell-ring.svg" alt="" width="20" height="20">${store.text('editTrain')}</button>
        <span class="slot"></span>
      </div>`;
    this.querySelector('.slot').addEventListener('click', e => {
      if (e.target.closest('button')) this.dispatchEvent(new CustomEvent('open-warnings', { bubbles: true, detail: saved.number }));
    });
    this.querySelector('.edit').addEventListener('click', () =>
      this.dispatchEvent(new CustomEvent('train-edit', { bubbles: true, detail: saved.number })));
    this.querySelector('.toggle').addEventListener('click', () => this.toggleAttribute('open'));
    // Spec 01, R5: removing asks first, since the limit and days are lost with it.
    this.querySelector('.remove').addEventListener('click', () => {
      if (confirm(store.text('removeConfirm', { number: saved.number })))
        this.dispatchEvent(new CustomEvent('train-removed', { bubbles: true, detail: saved.number }));
    });
    this.attributeChangedCallback();
    store.addEventListener('change', this.updateToday);
    this.updateToday();
  }

  disconnectedCallback() { store.removeEventListener('change', this.updateToday); }

  // The chip: today's cancellation or delay, red from the limit up; otherwise where things stand, never "in orario"
  // unless the operator gives a delay of 0 (spec 02, R4). Nothing on a day the commuter does not take the train.
  updateToday = () => {
    const saved = store.saved.find(t => t.number === this.getAttribute('number'));
    if (!saved) return; // just removed
    const slot = this.querySelector('.slot');
    if (!saved.days.includes(store.now.day)) return slot.replaceChildren();
    // A button only when there is a warning to open: a delay under the limit sends none.
    const warned = store.warnings().some(w => w.number === saved.number && w.kind !== 'notice');
    const show = (kind, key, values) => {
      const chip = document.createElement(warned && kind ? 'button' : 'span');
      if (chip.localName === 'button') chip.type = 'button';
      chip.className = `today ${kind}`;
      chip.textContent = store.text(key, values);
      if (!slot.firstChild?.isEqualNode(chip)) slot.replaceChildren(chip); // unchanged: keeps the focus
    };
    const { stops } = store.data.trains.find(t => t.number === saved.number);
    // Any event of today counts: later ones (the train moving on) do not repeat the cancellation.
    const cancel = store.runningOf(saved.number).findLast(e => e.cancelled);
    if (cancel?.cancelledFrom) return show('bad', 'summaryCancelledPart', { from: cancel.cancelledFrom, to: cancel.cancelledTo ?? stops.at(-1).stop });
    if (cancel) return show('bad', 'summaryCancelled');
    const delay = store.stateOf(saved.number)?.delay; // the latest, as on the home card
    if (delay > 0) return show(delay < saved.limit ? 'under' : 'bad', 'summaryLate', { minutes: delay });
    // No stop left yet: "non partito", also past the scheduled time when the operator still gives the train as running.
    const left = store.runningOf(saved.number).some(e => e.reached);
    if (!left && (store.now.time < stops[0].depart || delay === 0)) return show('', 'summaryNotLeft');
    show('', delay === 0 ? 'summaryOnTime' : 'summaryNoNews');
  };

  attributeChangedCallback() {
    const button = this.querySelector('.toggle');
    if (!button) return; // not rendered yet
    const open = this.hasAttribute('open');
    button.setAttribute('aria-expanded', open);
    this.querySelector('.action').textContent = store.text(open ? 'hideTrain' : 'showTrain');
    const status = this.querySelector('mt-train-status');
    if (open && !status) this.insertAdjacentHTML('beforeend', `<mt-train-status number="${this.getAttribute('number')}"></mt-train-status>`);
    if (!open) status?.remove();
  }
}

if (!customElements.get('mt-train-summary')) customElements.define('mt-train-summary', MtTrainSummary);
