import { store } from '../store.js';

// Spec 01: list of saved usual trains, or the set-up when there is none or one is being added.
class MtMyTrains extends HTMLElement {
  adding = false;

  connectedCallback() {
    this.render();
    store.addEventListener('change', this.onStore);
    this.addEventListener('train-saved', this.onSaved);
    this.addEventListener('setup-cancelled', this.onCancelled);
    this.addEventListener('train-removed', this.onRemoved);
    this.addEventListener('train-edit', this.onEdit);
    this.addEventListener('click', this.onClick);
  }

  disconnectedCallback() { store.removeEventListener('change', this.onStore); }

  // Not on clock changes: a re-render would wipe what the commuter is typing.
  onStore = e => { if (e.detail === 'scenario' || e.detail === 'saved') { this.adding = false; this.render(); } };

  onSaved = e => {
    store.saveTrain(e.detail);
    const confirm = this.querySelector('.confirm');
    this.snack(store.text('limitMeaning', { number: e.detail.number, minutes: e.detail.limit }), store.text('trainSaved', e.detail));
    if (this.fromBuy) confirm.insertAdjacentHTML('afterend', `<button type="button" class="back-to-buy">${store.text('backToBuy')}</button>`);
    this.fromBuy = false;
  };

  // Snackbar (author's decision, 2026-12-18): shown over the page for a few seconds, then gone.
  // shortcut: focus goes to it and is lost when it hides; the work on accessibility will place it.
  // With a title it is a success (a train saved): green, with a tick.
  snack(text, title) {
    const confirm = this.querySelector('.confirm');
    confirm.classList.toggle('success', Boolean(title));
    confirm.innerHTML = title ? '<b></b><span></span>' : '<span></span>';
    if (title) confirm.querySelector('b').textContent = title;
    confirm.querySelector('span').textContent = text;
    confirm.focus({ preventScroll: true });
    clearTimeout(this.snackTimer);
    this.snackTimer = setTimeout(() => { confirm.replaceChildren(); confirm.classList.remove('success'); }, store.data.app.snackSeconds * 1000);
  }

  // Focus goes to the message, or to the set-up when no train is left, so it is not lost with the removed card.
  onRemoved = e => {
    store.removeTrain(e.detail);
    const confirm = this.querySelector('.confirm');
    if (!confirm) return this.querySelector('mt-train-setup input').focus();
    this.snack(store.text('trainRemoved', { number: e.detail }));
  };

  onCancelled = () => { this.fromBuy = false; this.adding = false; this.render(); this.querySelector('.add').focus(); };

  onClick = e => {
    if (e.target.closest('.back-to-buy')) {
      e.target.closest('.back-to-buy').remove();
      return this.dispatchEvent(new CustomEvent('back-to-buy', { bubbles: true }));
    }
    if (!e.target.closest('.add')) return;
    this.adding = true;
    this.render();
    this.querySelector('mt-train-setup input').focus();
  };

  onEdit = e => {
    this.adding = true;
    this.render();
    this.querySelector('mt-train-setup').edit(store.saved.find(t => t.number === e.detail));
  };

  // From the purchase flow: the set-up opens with the train and the two stops already chosen.
  follow(train) {
    this.fromBuy = true;
    this.adding = true;
    this.render();
    this.querySelector('mt-train-setup').preset = train;
  }

  render() {
    const saved = store.saved;
    const list = saved.length ? `
      <p class="subtitle">${store.text('myTrainsNote')}</p>
      <p class="confirm" role="status" tabindex="-1"></p>
      <ul>${saved.map(t => `<li><mt-train-summary number="${t.number}"></mt-train-summary></li>`).join('')}</ul>` : '';
    const action = this.adding || !saved.length
      ? '<mt-train-setup></mt-train-setup>'
      : `<button type="button" class="add">${store.text('addTrain')}</button>`;
    this.innerHTML = list + action;
  }
}

if (!customElements.get('mt-my-trains')) customElements.define('mt-my-trains', MtMyTrains);
