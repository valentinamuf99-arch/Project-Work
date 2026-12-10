import { store } from '../store.js';
import { card, ways } from './mt-warnings.js';

// The Trenitalia notifications screen (screenshots of 2026-12-09): "Smart caring" lists every warning, newest first,
// with date, time, a three-line preview and a dot while unread; "Promotions" is empty in the prototype.
// Tapping a row opens it in a bottom sheet and marks it read. Attribute: open. Property: openNewest().
// Sends "notifications-closed", and from the sheet "open-train" and "buy-ticket".
class MtNotifications extends HTMLElement {
  static observedAttributes = ['open'];
  tab = 'caring';

  connectedCallback() {
    this.addEventListener('click', this.onClick);
    this.addEventListener('keydown', e => { if (e.key === 'Escape') this.sheet() ? this.closeSheet() : this.close(); });
    store.addEventListener('change', this.render);
  }

  disconnectedCallback() { store.removeEventListener('change', this.render); }

  attributeChangedCallback() {
    this.hidden = !this.hasAttribute('open');
    if (this.hidden) return void (this.innerHTML = '');
    this.tab = 'caring';
    this.render();
    this.querySelector('h2').focus();
  }

  // Newest first; the index points back into store.warnings().
  get list() { return store.warnings().map((w, i) => ({ w, i })).reverse(); }

  render = () => {
    if (this.hidden) return;
    const t = (key, values) => store.text(key, values);
    // As Trenitalia: "07 Dicembre 2026", month capitalised.
    const date = store.date.toLocaleDateString('it-IT', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/\p{Ll}/u, c => c.toUpperCase());
    const rows = this.list.map(({ w, i }) => {
      const unread = !store.read.has(store.key(w));
      const { first, rest } = store.warningLines(w);
      const preview = w.kind === 'notice' ? w.text : [first, ...rest].join(' ');
      return `<li class="${unread ? 'unread' : ''}"><button type="button" data-i="${i}">
        <span class="icon"><img src="assets/icons/broadcast.svg" alt="" width="24" height="24"></span>
        <span class="text"><b>${t('notifDate', { date, time: w.at })}${unread ? `<span class="dot" role="img" aria-label="${t('notifUnread')}"></span>` : ''}</b>
          <span class="preview">${preview}</span></span>
        <img src="assets/icons/chevron-right.svg" alt="" width="22" height="22"></button></li>`;
    }).join('');
    const caring = this.tab === 'caring';
    this.innerHTML = `
      <section role="dialog" aria-modal="true" aria-labelledby="mt-notif-title">
        <header>
          <div class="top">
            <h2 id="mt-notif-title" tabindex="-1">${t('notifTitle')}</h2>
            <button type="button" class="close" aria-label="${t('notifCloseLabel')}"><img src="assets/icons/close-white.svg" alt="" width="32" height="32"></button>
          </div>
          <div class="chips">
            <button type="button" data-tab="caring" aria-pressed="${caring}">${t('notifCaring')}</button>
            <button type="button" data-tab="promo" aria-pressed="${!caring}">${t('notifPromo')}</button>
          </div>
        </header>
        ${caring && rows ? `<ol>${rows}</ol>` : `<p class="empty">${t(caring ? 'notifNone' : 'notifNoPromo')}</p>`}
      </section>`;
  };

  // From the push: the newest warning, opened.
  openNewest() {
    const newest = this.list[0];
    if (newest) this.openSheet(newest.i);
  }

  openSheet(i) {
    const w = store.warnings()[i];
    if (!w) return;
    store.markRead(w);
    this.render();
    const t = key => store.text(key);
    const notice = w.kind === 'notice';
    const body = notice ? `<p class="first">${t('notifAttention')}</p><p>${w.text}</p>` : card(w) + (w.ways ? ways(w.ways) : '');
    this.insertAdjacentHTML('beforeend', `
      <div class="scrim">
        <section class="sheet ${w.kind}" role="dialog" aria-modal="true" aria-label="${t('notifDetail')}">
          <button type="button" class="sheet-close" aria-label="${t('notifCloseLabel')}"><img src="assets/icons/close.svg" alt="" width="32" height="32"></button>
          <span class="icon"><img src="assets/icons/broadcast.svg" alt="" width="36" height="36"></span>
          <div class="body">${body}</div>
          ${notice ? '' : `<button type="button" class="see" data-train="${w.number}">${t('seeTrain')}</button>`}
          <button type="button" class="done">${t('notifClose')}</button>
        </section>
      </div>`);
    this.querySelector('section').inert = true;
    this.querySelector('.sheet .done').focus();
  }

  sheet() { return this.querySelector('.scrim'); }

  closeSheet() {
    this.sheet()?.remove();
    this.querySelector('section').inert = false;
    this.querySelector('h2').focus();
  }

  close() { this.dispatchEvent(new CustomEvent('notifications-closed', { bubbles: true })); }

  onClick = e => {
    const el = e.target.closest('button');
    if (!el) return;
    if (el.dataset.i) return this.openSheet(Number(el.dataset.i));
    if (el.dataset.tab) { this.tab = el.dataset.tab; this.render(); return this.querySelector(`[data-tab="${this.tab}"]`).focus(); }
    if (el.classList.contains('close')) return this.close();
    if (el.matches('.sheet-close, .done')) return this.closeSheet();
    if (el.dataset.train) return this.dispatchEvent(new CustomEvent('open-train', { bubbles: true, detail: el.dataset.train }));
    if (el.classList.contains('buy')) this.dispatchEvent(new CustomEvent('buy-ticket', { bubbles: true, detail: { ...el.dataset } }));
  };
}

if (!customElements.get('mt-notifications')) customElements.define('mt-notifications', MtNotifications);
