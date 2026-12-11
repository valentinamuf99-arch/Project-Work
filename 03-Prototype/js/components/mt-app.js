import { store } from '../store.js';

// One app on the fake home screen shown when the phone is in another app (decorative mock, data/app.json).
const homeIcon = a => {
  const { app } = store.data, w = app.homeWeather;
  if (a.widget) return `<li class="widget"><span class="tile"><b>${w.place}</b><span class="temp">${w.temp}</span>${w.note}</span>${a.label}</li>`;
  const tile = a.trenitalia ? `<img class="tile" src="${app.icon}" alt="">` : `<span class="tile" style="background:${a.color}">${a.glyph}</span>`;
  return `<li>${tile}${a.label}</li>`;
};

// The whole page: facilitator controls (only with #facilitator) beside a phone that holds the app.
// On a wide screen the phone is drawn as an iPhone 16; its status bar shows the simulated clock.
class MtApp extends HTMLElement {
  connectedCallback() {
    const missing = this.getAttribute('missing');
    if (missing) {
      this.innerHTML = '<p role="alert"></p>';
      this.querySelector('p').textContent = store.data.texts ? store.text('dataMissing', { files: missing }) : missing;
      return;
    }
    const { app } = store.data;
    document.title = app.title;
    this.innerHTML = `
      <div class="phone">
        <div class="status-bar" aria-hidden="true"><span class="time"></span></div>
        <mt-push></mt-push>
        <div class="screen">
          <mt-buy></mt-buy>
          <mt-header hidden></mt-header>
          <main hidden><mt-warnings></mt-warnings><mt-my-trains></mt-my-trains></main>
        </div>
        <mt-tab-bar></mt-tab-bar>
        <mt-notifications hidden></mt-notifications>
        <mt-ticket hidden></mt-ticket>
        <div class="other-app" role="img" aria-label="${store.text('otherApp')}" hidden>
          <ul class="home">${app.homeApps.map(homeIcon).join('')}</ul>
          <span class="search">${store.text('homeSearch')}</span>
          <ul class="dock">${app.homeDock.map(homeIcon).join('')}</ul>
        </div>
      </div>`;
    this.toggleFacilitator();
    addEventListener('hashchange', this.toggleFacilitator);
    this.addEventListener('open-train', this.openTrain);
    this.addEventListener('push-opened', this.openWarning);
    this.addEventListener('buy-ticket', this.openTicket);
    this.addEventListener('ticket-closed', this.closeTicket);
    this.addEventListener('open-notifications', () => this.openNotifications());
    this.addEventListener('notifications-closed', this.closeNotifications);
    this.addEventListener('tab-selected', e => this.show(e.detail));
    this.addEventListener('buy-step-changed', this.syncView);
    this.addEventListener('follow-train', this.followTrain);
    store.addEventListener('change', this.sync);
    this.sync();
    this.view = 'home'; // the app opens on the Trenitalia home (author's decision, 2026-12-02)
    this.syncView();
  }

  sync = () => {
    this.querySelector('.status-bar .time').textContent = store.now.time;
    // Another app covers the whole phone; only the push stays above it.
    const on = store.elsewhere;
    this.querySelector('.phone').classList.toggle('elsewhere', on);
    this.querySelector('.other-app').hidden = !on;
    for (const part of this.querySelectorAll('mt-tab-bar, mt-ticket, mt-notifications')) part.inert = on;
    this.querySelector('.screen').inert = on || this.querySelector('mt-ticket').hasAttribute('open');
  };

  // Bottom bar: Home and Buy open the purchase flow, Infomobility the followed trains.
  show(view) {
    this.view = view;
    if (view !== 'info') this.querySelector('mt-buy').setAttribute('step', view === 'home' ? 'home' : 'search');
    this.syncView();
  }

  // Which part of the screen shows, the bottom bar (hidden inside the purchase flow) and the status bar colour.
  syncView = () => {
    const info = this.view === 'info', step = this.querySelector('mt-buy').getAttribute('step');
    this.querySelector('mt-buy').hidden = info;
    for (const part of this.querySelectorAll('mt-header, .screen > main')) part.hidden = !info;
    const bar = this.querySelector('mt-tab-bar');
    bar.hidden = !info && step !== 'home';
    bar.setAttribute('current', info ? 'info' : 'home');
    this.querySelector('.phone').dataset.view = info ? 'info' : step;
    this.querySelector('.screen').scrollTop = 0;
  };

  // From the offer screen to the set-up, already filled with the train and the two stops.
  followTrain = e => {
    this.show('info');
    this.querySelector('mt-my-trains').follow(e.detail);
  };

  // From a warning to the same train (spec 02, R3).
  openTrain = e => {
    if (this.querySelector('mt-notifications').hasAttribute('open')) this.closeNotifications(false);
    if (this.view !== 'info') this.show('info');
    const summary = this.querySelector(`mt-train-summary[number="${e.detail}"]`);
    summary?.setAttribute('open', '');
    summary?.querySelector('mt-train-status')?.focus();
  };

  // Spec 03, R4: the ticket screen covers the app until closed; focus goes back to the button.
  openTicket = e => {
    this.opener = document.activeElement;
    const ticket = this.querySelector('mt-ticket');
    for (const [name, value] of Object.entries(e.detail)) ticket.setAttribute(name, value);
    this.querySelector('.screen').inert = true;
    ticket.setAttribute('open', '');
  };

  closeTicket = () => {
    this.querySelector('mt-ticket').removeAttribute('open');
    this.querySelector('.screen').inert = this.querySelector('mt-notifications').hasAttribute('open');
    this.opener?.focus();
  };

  // From the push banner (in the app or from another app) to Infomobilità, where the warning cards sit at the top:
  // the card has more than the notification sheet (author's decision, 2026-12-11, replacing the notifications).
  openWarning = () => {
    if (store.elsewhere) store.setElsewhere(false);
    this.closeNotifications(false);
    if (this.view !== 'info') this.show('info');
    this.querySelector('.screen').scrollTop = 0;
    this.querySelector('mt-warnings h2')?.focus({ preventScroll: true });
    const newest = store.warnings().at(-1); // warnings() is oldest first
    if (newest) store.markRead(newest);
  };

  // The notifications cover the app until closed; focus goes back to what opened them.
  openNotifications() {
    const panel = this.querySelector('mt-notifications');
    if (!panel.hasAttribute('open')) {
      this.notifOpener = document.activeElement;
      panel.setAttribute('open', '');
      this.querySelector('.screen').inert = true;
    }
    return panel;
  }

  closeNotifications = (refocus = true) => {
    this.querySelector('mt-notifications').removeAttribute('open');
    this.querySelector('.screen').inert = false;
    if (refocus !== false) this.notifOpener?.focus(); // false: something else takes the focus
  };

  disconnectedCallback() {
    removeEventListener('hashchange', this.toggleFacilitator);
    store.removeEventListener('change', this.sync);
  }

  toggleFacilitator = () => {
    const shown = this.querySelector('mt-facilitator');
    if (location.hash === '#facilitator' && !shown) this.prepend(document.createElement('mt-facilitator'));
    if (location.hash !== '#facilitator') shown?.remove();
  };
}

if (!customElements.get('mt-app')) customElements.define('mt-app', MtApp);
