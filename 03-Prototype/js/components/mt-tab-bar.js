import { store } from '../store.js';

// The Trenitalia bottom bar. Items with a "view" in app.json are buttons (Home and Buy open the
// purchase flow, Treni salvati the saved trains); the others are not links.
// Attribute: current (the view shown). Sends "tab-selected" (detail: the item's view).
class MtTabBar extends HTMLElement {
  static observedAttributes = ['current'];

  connectedCallback() {
    this.innerHTML = `
      <nav aria-label="${store.text('tabBarLabel')}"><ul>${store.data.app.tabBar.map(item => {
        const inner = `<img src="${item.icon}" alt="" width="24" height="24">${item.label}`;
        return `<li>${item.view ? `<button type="button" data-view="${item.view}" data-icon="${item.icon}" data-icon-active="${item.iconActive ?? item.icon}">${inner}</button>` : `<span>${inner}</span>`}</li>`;
      }).join('')}
      </ul></nav>`;
    this.addEventListener('click', e => {
      const view = e.target.closest('button')?.dataset.view;
      if (view) this.dispatchEvent(new CustomEvent('tab-selected', { bubbles: true, detail: view }));
    });
    this.attributeChangedCallback();
  }

  attributeChangedCallback() {
    for (const b of this.querySelectorAll('button')) {
      const on = b.dataset.view === this.getAttribute('current');
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      b.querySelector('img').src = on ? b.dataset.iconActive : b.dataset.icon; // Trenitalia: the active icon is filled
    }
  }
}

if (!customElements.get('mt-tab-bar')) customElements.define('mt-tab-bar', MtTabBar);
