import { store, toMinutes } from '../store.js';

// Spec 01, R1 to R4: find a train by route, by the commuter's pass or by number, pick the two stops, the limit and the days.
// Sends "train-saved" (detail: the saved train) or "setup-cancelled".
// Direct runs from one stop to another: number, stops and scheduled times, by departure time.
const legs = (from, to) => store.data.trains.flatMap(t => {
  const a = t.stops.findIndex(s => s.stop === from), b = t.stops.findIndex(s => s.stop === to);
  return a >= 0 && b > a ? [{ number: t.number, from, to, depart: t.stops[a].depart, arrive: t.stops[b].arrive }] : [];
}).sort((x, y) => toMinutes(x.depart) - toMinutes(y.depart));

// Trips with one change: a first train to a stop, then a second leaving it at least CHANGE minutes later.
// shortcut: one change at most and the same day only; a journey planner would replace this.
const CHANGE = 5;
const changes = (from, to) => store.data.trains.flatMap(t => {
  const a = t.stops.findIndex(s => s.stop === from);
  if (a < 0) return [];
  return t.stops.slice(a + 1).flatMap(x => {
    const first = { number: t.number, from, to: x.stop, depart: t.stops[a].depart, arrive: x.arrive };
    return legs(x.stop, to)
      .filter(second => second.number !== t.number && toMinutes(second.depart) >= toMinutes(first.arrive) + CHANGE)
      .map(second => [first, second]);
  });
}).sort(([x], [y]) => toMinutes(x.depart) - toMinutes(y.depart));

class MtTrainSetup extends HTMLElement {
  train = null; // the train found, not yet saved
  editing = false; // true while changing a saved train

  connectedCallback() {
    const t = key => store.text(key);
    const opts = store.data.app.limitOptions; // slider from first to last option, steps of the gap between them
    const pass = store.data.app.pass;
    const stations = `<option value="">${t('chooseStop')}</option>` +
      [...new Set(store.data.trains.flatMap(tr => tr.stops.map(s => s.stop)))].sort((a, b) => a.localeCompare(b))
        .map(s => `<option>${s}</option>`).join('');
    this.innerHTML = `
      <form novalidate>
        <h2>${t(store.saved.length ? 'setupTitleAnother' : 'setupTitle')}</h2>
        <fieldset class="way"><legend>${t('findBy')}</legend>
          ${['route', 'pass', 'number'].map((w, i) => `<label><input type="radio" name="way" value="${w}"${i ? '' : ' checked'}><span>${t(`findBy${w[0].toUpperCase()}${w.slice(1)}`)}</span></label>`).join('')}
        </fieldset>
        <div class="by by-route">
          <label for="mt-setup-route-from">${t('routeFromLabel')}</label>
          <select id="mt-setup-route-from" name="routeFrom">${stations}</select>
          <label for="mt-setup-route-to">${t('routeToLabel')}</label>
          <select id="mt-setup-route-to" name="routeTo">${stations}</select>
          <button type="button" class="list-button">${t('showTrains')}</button>
        </div>
        <div class="by by-pass" hidden><p class="pass">${t('passValue', pass)}</p></div>
        <div class="by by-number" hidden>
          <label for="mt-setup-number">${t('numberLabel')}</label>
          <div class="find">
            <input id="mt-setup-number" name="number" inputmode="numeric" autocomplete="off">
            <button type="button" class="find-button">${t('find')}</button>
          </div>
        </div>
        <div class="choices" role="status"></div>
        <button type="button" class="back-to-list" hidden><img src="assets/icons/chevron-right.svg" alt="" width="20" height="20">${t('changeTrain')}</button>
        <div class="number-message" role="status"></div>
        <div class="details" hidden>
          <h3>${t('routeTitle')}</h3>
          <ol class="route"></ol>
          <label for="mt-setup-from">${t('getOnLabel')}</label>
          <select id="mt-setup-from" name="from"></select>
          <label for="mt-setup-to">${t('getOffLabel')}</label>
          <select id="mt-setup-to" name="to"></select>
          <p class="stops-message" role="status"></p>
          <div class="limit">
            <label for="mt-setup-limit">${t('limitLabel')}</label>
            <output for="mt-setup-limit" aria-hidden="true"></output>
            <input id="mt-setup-limit" name="limit" type="range" min="${opts[0]}" max="${opts.at(-1)}" step="${opts[1] - opts[0]}">
            <div class="ticks" aria-hidden="true">${opts.map(m => `<span>${m}</span>`).join('')}</div>
          </div>
          <fieldset><legend>${t('daysLabel')}</legend><div class="days"></div></fieldset>
          <p class="note">${t('whenWarned')}</p>
          <p class="save-message" role="alert"></p>
          <button type="submit" name="save">${t('save')}</button>
        </div>
        ${store.saved.length ? `<button type="button" class="cancel">${t('cancel')}</button>` : ''}
      </form>`;
    this.form = this.querySelector('form');
    this.form.addEventListener('submit', this.onSubmit);
    this.querySelector('.find-button').addEventListener('click', () => this.find());
    this.querySelector('.list-button').addEventListener('click', () => this.list(this.form.routeFrom.value, this.form.routeTo.value));
    this.querySelector('.choices').addEventListener('click', e => {
      const b = e.target.closest('button[data-number]');
      if (b) this.choose(store.data.trains.find(tr => tr.number === b.dataset.number), b.dataset.from, b.dataset.to);
    });
    this.form.limit.addEventListener('input', this.showLimit);
    this.form.addEventListener('change', e => {
      if (e.target.name === 'way') return this.switchWay();
      if (e.target.name === 'from' || e.target.name === 'to') this.checkStops();
    });
    this.querySelector('.back-to-list').addEventListener('click', this.backToList);
    this.querySelector('.cancel')?.addEventListener('click', () =>
      this.dispatchEvent(new CustomEvent('setup-cancelled', { bubbles: true })));
  }

  // From the purchase flow (number, from, to): the train found and both stops chosen; the commuter
  // still sets the limit and the days. Focus goes to the limit, or to the message when already saved.
  set preset({ number, from, to }) {
    this.form.routeFrom.value = from;
    this.form.routeTo.value = to;
    this.choose(store.data.trains.find(t => t.number === number), from, to);
  }

  // A saved train to change: the same form without the search, with its stops, limit and days filled in.
  edit(saved) {
    this.editing = true;
    this.form.classList.add('editing');
    this.querySelector('h2').textContent = store.text('editTrainLabel', saved);
    this.preset = saved;
    this.form.limit.value = saved.limit;
    this.showLimit();
    for (const box of this.form.querySelectorAll('[name=days]')) box.checked = saved.days.includes(box.value);
  }

  // A train picked with its two stops (purchase, route or pass): the commuter still sets the limit and the days.
  choose(train, from, to) {
    if (!this.show(train)) { // already saved
      const message = this.querySelector('.number-message');
      message.tabIndex = -1;
      return message.focus();
    }
    const index = name => String(this.train.stops.findIndex(s => s.stop === name));
    this.form.from.value = index(from);
    this.form.to.value = index(to);
    this.checkStops();
    // The chosen train on a page of its own (author's decision, 2026-12-18): the search and a long list would hide it.
    this.form.classList.add('picked');
    this.querySelector('.back-to-list').hidden = this.editing;
    this.closest('.screen')?.scrollTo(0, 0);
    scrollTo(0, 0); // on a narrow screen the page scrolls, not the phone's box
    this.form.limit.focus({ preventScroll: true });
  }

  // Back from the chosen train to the list it came from (route or pass), with that train in focus.
  backToList = () => {
    const number = this.train.number, f = this.form;
    if (f.way.value === 'pass') this.list(store.data.app.pass.from, store.data.app.pass.to);
    else if (f.way.value === 'route') this.list(f.routeFrom.value, f.routeTo.value);
    else this.reset();
    (this.querySelector(`.choices [data-number="${number}"]`) ?? f.querySelector('h2')).focus();
  };

  // Route, pass or number: show only the chosen way and start again from no train.
  switchWay() {
    const way = this.form.way.value;
    this.querySelectorAll('.by').forEach(el => { el.hidden = !el.classList.contains(`by-${way}`); });
    this.reset();
    this.querySelector('.choices').innerHTML = '';
    if (way === 'pass') this.list(store.data.app.pass.from, store.data.app.pass.to);
  }

  reset() {
    this.train = null;
    this.form.classList.remove('picked');
    this.querySelector('.back-to-list').hidden = true;
    this.querySelector('.details').hidden = true;
    const message = this.querySelector('.number-message');
    message.classList.remove('found');
    message.textContent = '';
  }

  // Direct trains from one stop to the other, by departure time; with none, trips with one change.
  // Tapping a train chooses it with its two stops; on a trip with a change each train is set up on its own.
  list(from, to) {
    this.reset();
    const box = this.querySelector('.choices');
    const t = (key, values) => store.text(key, values);
    const error = !from || !to ? 'buyStationsMissing' : from === to ? 'buyStationsSame' : null;
    if (error) return void (box.innerHTML = `<p>${t(error)}</p>`);
    const direct = legs(from, to);
    const choice = r => `<li><button type="button" data-number="${r.number}" data-from="${r.from}" data-to="${r.to}">
      <span>${t('trainChoice', r)}</span><img src="assets/icons/chevron-right.svg" alt="" width="20" height="20"></button></li>`;
    if (direct.length) {
      box.innerHTML = `<h3>${t('trainsOnRoute', { from, to })}</h3><p class="hint">${t('chooseTrainHint')}</p>
        <ul>${direct.map(choice).join('')}</ul>`;
      return;
    }
    const trips = changes(from, to);
    box.innerHTML = trips.length
      ? `<h3>${t('trainsOnRoute', { from, to })}</h3><p>${t('noDirectTrain', { from, to })}</p><p class="hint">${t('chooseLegHint')}</p>
        <ul>${trips.map(([a, b]) => `<li class="trip"><p>${t('tripVia', { stop: a.to, depart: a.depart, arrive: b.arrive })}</p>
          <ul>${choice(a)}${choice(b)}</ul></li>`).join('')}</ul>`
      : `<p>${t('noTrainsOnRoute', { from, to })}</p>`;
  }

  // The chosen limit, shown large above the slider and read out by screen readers.
  showLimit = () => {
    const minutes = this.form.limit.value;
    this.querySelector('.limit output').textContent = store.text('limitShort', { minutes });
    this.form.limit.setAttribute('aria-valuetext', store.text('limitValue', { minutes }));
  };

  onSubmit = e => {
    e.preventDefault();
    // Enter with a new number typed means "find"; otherwise "save".
    if (this.form.way.value === 'number' && this.form.number.value.trim() !== this.train?.number) this.find();
    else if (this.train) this.save();
  };

  // R1: exact number only, never a near match.
  find() {
    const number = this.form.number.value.trim();
    const found = store.data.trains.find(t => t.number === number);
    if (!found) {
      this.reset();
      return void (this.querySelector('.number-message').textContent = store.text('notFound'));
    }
    this.show(found);
  }

  // Shows the train's card, route, stops, limit and days; false (nothing shown) when it is already saved.
  show(found) {
    const message = this.querySelector('.number-message');
    const number = found.number;
    this.reset();
    if (!this.editing && store.saved.some(t => t.number === number)) {
      message.textContent = store.text('alreadySaved', { number });
      return false;
    }

    this.train = found;
    // A card, not a line: which train and its whole run.
    const first = found.stops[0], last = found.stops.at(-1);
    message.classList.add('found');
    message.innerHTML = `
      <span class="title">${store.text('found', { number })}</span>
      <span>${store.text('foundRoute', { from: first.stop, depart: first.depart, to: last.stop, arrive: last.arrive })}</span>
`;
    // Trenitalia trip details (reference-trenitalia 11-12): the stops in between fold right after the first,
    // under "N stops · duration" with a chevron; the last stop always shows.
    const lines = found.stops.map(s => `<li>${this.stopLine(s)}</li>`);
    const hidden = lines.slice(1, -1);
    const minutes = toMinutes(found.stops.at(-1).arrive) - toMinutes(found.stops[0].depart);
    const duration = store.text(minutes >= 60 ? 'durationHours' : 'durationMinutes', { h: Math.floor(minutes / 60), m: minutes % 60 });
    const summary = store.text(hidden.length === 1 ? 'stopBetween' : 'stopsBetween', { count: hidden.length, duration });
    this.querySelector('.route').innerHTML = hidden.length
      ? `${lines[0]}<li class="more"><details><summary>${summary}</summary><ol>${hidden.join('')}</ol></details></li>${lines.at(-1)}`
      : lines.join('');
    const options = `<option value="">${store.text('chooseStop')}</option>` +
      found.stops.map((s, i) => `<option value="${i}">${s.stop}</option>`).join('');
    this.form.from.innerHTML = options;
    this.form.to.innerHTML = options;
    // R4 [open], decided here: the days the train runs, none ticked; the commuter picks them.
    this.querySelector('.days').innerHTML = found.days.map(d =>
      `<label><input type="checkbox" name="days" value="${d}"><span class="initial" aria-hidden="true">${store.text(`dayInitial.${d}`)}</span><span class="sr-only">${store.text(`day.${d}`)}</span></label>`).join('');
    this.form.limit.value = store.data.app.defaultLimit; // user choice 2026-11-25, departs from R3 "no default"
    this.showLimit();
    this.querySelector('.stops-message').textContent = '';
    this.querySelector('.save-message').textContent = '';
    this.querySelector('.details').hidden = false;
    return true;
  }

  stopLine(s) {
    const key = s.arrive && s.depart ? 'stopBoth' : s.depart ? 'stopDepart' : 'stopArrive';
    return store.text(key, { stop: s.stop, arrive: s.arrive, depart: s.depart });
  }

  // R2: returns an error key, or null when both stops are valid; shows the scheduled times.
  checkStops() {
    const from = this.form.from.value, to = this.form.to.value;
    const message = this.querySelector('.stops-message');
    let error = null;
    if (from === '' || to === '') error = 'stopsMissing';
    else if (Number(to) <= Number(from)) error = 'stopsOrder';
    const a = this.train.stops[from], b = this.train.stops[to];
    message.textContent = error
      ? (from === '' || to === '' ? '' : store.text(error))
      : store.text('stopsChosen', { from: a.stop, depart: a.depart, to: b.stop, arrive: b.arrive });
    return error;
  }

  save() {
    const f = this.form;
    const limit = Number(f.limit.value);
    const days = [...f.querySelectorAll('[name=days]:checked')].map(c => c.value);
    const fail = (key, field) => {
      this.querySelector('.save-message').textContent = store.text(key);
      field.focus();
    };
    const stopsError = this.checkStops();
    if (stopsError) return fail(stopsError, f.from.value === '' ? f.from : f.to);
    // R3: limit required, whole minutes; the slider offers app.json limitOptions (author's decision 2026-11-30: 5 to 30, by 5).
    if (f.limit.value === '' || !Number.isInteger(limit) || limit < 1) return fail('limitMissing', f.limit);
    if (!days.length) return fail('daysMissing', f.querySelector('[name=days]'));

    this.dispatchEvent(new CustomEvent('train-saved', { bubbles: true, detail: {
      number: this.train.number,
      from: this.train.stops[f.from.value].stop,
      to: this.train.stops[f.to.value].stop,
      limit,
      days,
    } }));
  }
}

if (!customElements.get('mt-train-setup')) customElements.define('mt-train-setup', MtTrainSetup);
