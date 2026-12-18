import { store } from '../store.js';

// One app on the fake home screen shown when the phone is in another app (decorative mock, data/app.json).
const homeIcon = a => {
  const { app } = store.data, w = app.homeWeather;
  if (a.widget) return `<li class="widget"><span class="tile"><b>${w.place} <svg class="loc" viewBox="0 0 10 10"><path d="M9.5.5 .5 4.3l4 1.2 1.2 4z" fill="currentColor"/></svg></b><span class="temp">${w.temp}</span><span class="cloud">☁️</span>${w.note}</span>${a.label}</li>`;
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
        <div class="status-bar" aria-hidden="true"><span class="time"></span>
          <span class="sys"><svg viewBox="0 0 18 12" width="18"><g fill="currentColor"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></g></svg>4G<svg viewBox="0 0 27 13" width="27"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor"/><path d="M25 4.5v4a2 2 0 0 0 0-4z" fill="currentColor" opacity=".4"/></svg></span></div>
        <mt-push></mt-push>
        <div class="screen">
          <mt-buy></mt-buy>
          <mt-header hidden></mt-header>
          <main hidden><mt-my-trains></mt-my-trains></main>
        </div>
        <mt-tab-bar></mt-tab-bar>
        <mt-warnings></mt-warnings>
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
    this.addEventListener('push-opened', this.openWarnings);
    this.addEventListener('buy-ticket', this.openTicket);
    this.addEventListener('ticket-closed', this.closeTicket);
    this.addEventListener('open-warnings', this.openWarnings);
    this.addEventListener('warnings-closed', () => this.closeWarnings());
    this.addEventListener('tab-selected', e => this.show(e.detail));
    this.addEventListener('buy-step-changed', this.syncView);
    this.addEventListener('follow-train', this.followTrain);
    this.addEventListener('back-to-buy', this.backToBuy);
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
    this.querySelector('mt-ticket').inert = on;
    this.cover();
    this.readShown();
  };

  // What lies under the Avvisi page, the ticket or another app cannot be reached.
  cover() {
    const on = store.elsewhere, ticket = this.querySelector('mt-ticket').hasAttribute('open');
    const page = this.querySelector('mt-warnings');
    const panel = page.querySelector('.page'); // missing at start, before mt-warnings is registered
    if (panel) panel.inert = on || ticket; // not the whole element: its announcements must be heard
    for (const part of this.querySelectorAll('.screen, mt-tab-bar')) part.inert = on || ticket || page.hasAttribute('open');
  }

  // Warnings on screen are read, also one that arrives while the Avvisi page is open.
  readShown() {
    if (this.querySelector('mt-warnings').hasAttribute('open') && !store.elsewhere && store.unread()) store.readAll();
  }

  // Bottom bar: Home and Buy open the purchase flow, Treni salvati the saved trains.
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

  // After saving a train followed from the offer: back to that same offer, search kept.
  backToBuy = () => {
    this.view = 'home';
    this.querySelector('mt-buy').setAttribute('step', 'offer');
    this.syncView();
  };

  // From the home card to the same train (spec 02, R9).
  openTrain = e => {
    this.show('info');
    const summary = this.querySelector(`mt-train-summary[number="${e.detail}"]`);
    summary?.setAttribute('open', '');
    summary?.querySelector('mt-train-status')?.focus();
  };

  // Spec 03, R4: the ticket screen covers the app until closed; focus goes back to the button.
  openTicket = e => {
    this.opener = document.activeElement;
    const ticket = this.querySelector('mt-ticket');
    for (const [name, value] of Object.entries(e.detail)) ticket.setAttribute(name, value);
    ticket.setAttribute('open', '');
    this.cover();
  };

  closeTicket = () => {
    this.querySelector('mt-ticket').removeAttribute('open');
    this.cover();
    this.opener?.focus();
  };

  // From the push banner (in the app or from another app), the bell or a train's chip: the Avvisi page covers the app
  // until closed (author's decision, 2026-12-17). With a train, to its card.
  openWarnings = e => {
    const page = this.querySelector('mt-warnings');
    if (!page.hasAttribute('open')) this.warningsOpener = document.activeElement;
    page.setAttribute('open', '');
    if (store.elsewhere) store.setElsewhere(false);
    this.cover();
    this.readShown();
    page.querySelector('.page').scrollTop = 0;
    const card = e.detail && page.querySelector(`li[data-number="${e.detail}"]`);
    (card || page.querySelector('h2')).focus();
  };

  closeWarnings() {
    this.querySelector('mt-warnings').removeAttribute('open');
    this.cover();
    this.warningsOpener?.focus();
  }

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
