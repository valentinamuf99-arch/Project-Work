import { store } from '../store.js';

// Every CSS variable declared on :root in css/base.css, read live from the loaded stylesheets, grouped and shown.
// Each sample gets its value through a constructed stylesheet (no style attribute, spec 00 R4).
const GROUPS = [
  ['shadow', n => n.includes('shadow')],
  ['radius', n => n.includes('radius')],
  ['space', n => n.startsWith('--space-')],
  ['color', n => n.includes('color') || n.includes('wallpaper')],
  ['other', () => true],
];

class MtTokens extends HTMLElement {
  connectedCallback() {
    const t = key => store.text(key);
    const tokens = [];
    for (const sheet of document.styleSheets) {
      for (const rule of sheet.cssRules) {
        if (rule.selectorText !== ':root') continue;
        for (const name of rule.style) if (name.startsWith('--')) tokens.push([name, rule.style.getPropertyValue(name).trim()]);
      }
    }
    const groupOf = name => GROUPS.find(([, test]) => test(name))[0];

    const samples = new CSSStyleSheet();
    samples.replaceSync(tokens.map(([name]) => `mt-tokens [data-token="${name}"] { --sample: var(${name}); }`).join('\n'));
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, samples];

    this.innerHTML = `
      <h1>${t('tokensTitle')}</h1>
      <p>${t('tokensIntro')}</p>
      ${['color', 'space', 'radius', 'shadow', 'other'].map(group => { // display order; GROUPS order is for matching
        const rows = tokens.filter(([name]) => groupOf(name) === group);
        return rows.length ? `
          <section class="${group}">
            <h2>${t(`tokensGroup.${group}`)}</h2>
            <ul>${rows.map(([name, value]) => `
              <li data-token="${name}"><span class="sample" aria-hidden="true"></span><code>${name}</code><span class="value"></span></li>`).join('')}
            </ul>
          </section>` : '';
      }).join('')}`;
    // Values go in as text: some hold quotes or commas.
    for (const [name, value] of tokens) this.querySelector(`[data-token="${name}"] .value`).textContent = value;
  }
}

if (!customElements.get('mt-tokens')) customElements.define('mt-tokens', MtTokens);
