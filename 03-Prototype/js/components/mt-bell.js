import { store } from '../store.js';

// The bell of the app header, top right as in Trenitalia: counts the unread warnings, opens the Avvisi page (author's decision, 2026-12-17).
// Used in the Treni salvati header and on the purchase home. Sends "open-warnings".
class MtBell extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<button type="button"><img src="assets/icons/bell-white.svg" alt="" width="28" height="28"><span class="badge" aria-hidden="true" hidden></span></button>`;
    this.querySelector('button').addEventListener('click', () =>
      this.dispatchEvent(new CustomEvent('open-warnings', { bubbles: true })));
    store.addEventListener('change', this.count);
    store.addEventListener('read', this.count);
    this.count();
  }

  disconnectedCallback() {
    store.removeEventListener('change', this.count);
    store.removeEventListener('read', this.count);
  }

  count = () => {
    const n = store.unread();
    const badge = this.querySelector('.badge');
    badge.hidden = !n;
    badge.textContent = n > 9 ? '9+' : n;
    this.querySelector('button').setAttribute('aria-label', store.text(n ? 'bellUnread' : 'bellLabel', { count: n }));
  };
}

if (!customElements.get('mt-bell')) customElements.define('mt-bell', MtBell);
