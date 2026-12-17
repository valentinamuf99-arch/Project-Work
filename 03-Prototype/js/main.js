import { loadData } from './data.js';
import { store } from './store.js';

const FILES = ['app', 'texts', 'trains', 'running', 'alternatives', 'scenarios'];
const COMPONENTS = ['mt-app', 'mt-header', 'mt-bell', 'mt-today', 'mt-tab-bar', 'mt-facilitator', 'mt-buy', 'mt-my-trains', 'mt-train-setup', 'mt-train-summary', 'mt-warnings', 'mt-train-status', 'mt-push', 'mt-ticket'];

const results = await Promise.allSettled(FILES.map(loadData));
const data = Object.fromEntries(FILES.map((name, i) => [name, results[i].value]));
const missing = FILES.filter((_, i) => results[i].status === 'rejected');

if (missing.length) {
  store.data = data; // so the error can still use texts.json if that one was read
  document.querySelector('mt-app').setAttribute('missing', missing.map(f => `data/${f}.json`).join(', '));
} else {
  store.init(data);
}
// Components are registered only now, so they always start from a loaded store.
await Promise.all(COMPONENTS.map(name => import(`./components/${name}.js`)));

// Remote usability test: each link (?task=1, 2 or 3) starts its task from a clean state, so the facilitator only sends a link.
// The push comes a few seconds after the page opens, so the participant sees it arrive.
// With &ticket the participant has a single ticket for their train, otherwise the pass.
const params = new URLSearchParams(location.search);
const task = params.get('task');
if (task && !missing.length) {
  history.replaceState(null, '', location.pathname); // a reload keeps what the participant did
  store.setHolds(params.has('ticket') ? 'ticket' : 'pass');
  const daily = { number: '20701', from: 'Bassano', to: 'Mestre', limit: 30, days: ['mon', 'tue', 'wed', 'thu', 'fri'] };
  store.data.app.pushSeconds = 86400; // the push stays until the participant taps it, however long they think aloud
  const arrive = minutes => setTimeout(() => store.advance(minutes), 3000);
  if (task === '1') { store.startScenario('s15'); store.setElsewhere(false); }
  if (task === '2') { store.startScenario('s15'); store.saveTrain(daily); store.setElsewhere(true); arrive(20); } // 05:30 → 05:50, 35 min late
  if (task === '3') { store.startScenario('s3'); store.setElsewhere(true); arrive(10); } // 05:40 → 05:50, cancelled
}
