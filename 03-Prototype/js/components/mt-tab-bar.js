import { store } from '../store.js';

// The Trenitalia bottom bar. Items with a "view" in app.json are buttons (Home and Buy open the
// purchase flow, Infomobility the followed trains); the others are not links.
// Attribute: current (the view shown). Sends "tab-selected" (detail: the item's view).
class MtTabBar extends HTMLElement {
  static observedAttributes = ['current'];

  connectedCallback() {
    this.innerHTML = `
      <nav aria-label="${store.text('tabBarLabel')}"><ul>${store.data.app.tabBar.map(item => {
        const inner = `<img src="${item.icon}" alt="" width="24" height="24">${item.label}`;
        return `<li>${item.view ? `<button type="button" data-view="${item.view}">${inner}</button>` : `<span>${inner}</span>`}</li>`;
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
      if (b.dataset.view === this.getAttribute('current')) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    }
  }
}

if (!customElements.get('mt-tab-bar')) customElements.define('mt-tab-bar', MtTabBar);
