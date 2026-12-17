import { store } from '../store.js';

// The header of "Treni salvati" (author's decision, 2026-12-17, replacing Infomobilità and its chips): page title and bell.
class MtHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="top">
        <h1>${store.text('headerTitle')}</h1>
        <mt-bell></mt-bell>
      </header>`;
  }
}

if (!customElements.get('mt-header')) customElements.define('mt-header', MtHeader);
