import { store, toMinutes } from '../store.js';

// The Trenitalia ticket purchase flow (reference-trenitalia 13 to 18): home, search form, date and time,
// results, offer. On the offer the commuter can follow the train: the set-up opens already filled.
// Layout, sizes and colours measured on the screenshots (04-Moodboard/2026-11-23-design-moodboard.md).
// Attribute: step (home | search | date | results | offer).
// Sends "buy-step-changed" (detail: step), "follow-train" (detail: number, from, to) and "buy-ticket".
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DAY_MS = 86400000;
const pad = n => String(n).padStart(2, '0');

class MtBuy extends HTMLElement {
  static observedAttributes = ['step'];
  from = '';
  to = '';
  offset = 0;     // chosen day, in days from today
  time = null;    // chosen "HH:MM"; null means "now"
  pick = null;    // offset, hour and month shown while choosing on the date step
  train = null;   // train chosen in the results

  connectedCallback() {
    this.addEventListener('click', this.onClick);
    this.addEventListener('change', this.onChange);
    store.addEventListener('change', this.onStore);
    if (!this.hasAttribute('step')) this.setAttribute('step', 'home'); // with a step already set, it rendered on upgrade
    this.screen = this.closest('.screen');
    this.screen?.addEventListener('scroll', this.onScroll, { passive: true });
  }

  disconnectedCallback() {
    store.removeEventListener('change', this.onStore);
    this.screen?.removeEventListener('scroll', this.onScroll);
  }

  // Home scroll (Trenitalia screenshots of 2026-12-10): --home-scroll goes from 0 at the top to 1 when the sheet
  // reaches the header; the header band and the status bar turn white along it, the photo scrolling under the band.
  // --home-icons fades the header icons in while the ones painted in the photo scroll out (one header height). 0 elsewhere.
  // shortcut: reads the phone's own scroll box only; on a narrow screen the page scrolls and the header stays dark.
  onScroll = () => {
    const sheet = this.step === 'home' && this.querySelector('.sheet');
    let p = 0, icons = 0;
    if (sheet && this.screen) {
      const box = this.screen.getBoundingClientRect();
      const top = sheet.getBoundingClientRect().top - box.top + this.screen.scrollTop; // the sheet's place with no scroll
      const header = this.querySelector('.home-bar').offsetHeight;
      const end = this.screen.scrollHeight - this.screen.clientHeight; // the prototype's home is shorter than Trenitalia's
      p = Math.min(1, Math.max(0, this.screen.scrollTop / Math.max(1, Math.min(top - header, end))));
      icons = Math.min(1, this.screen.scrollTop / header);
    }
    this.closest('.phone')?.style.setProperty('--home-scroll', p);
    this.closest('.phone')?.style.setProperty('--home-icons', icons);
  };

  // A new scenario starts from an empty search on the home.
  onStore = e => {
    if (e.detail !== 'scenario') return;
    Object.assign(this, { from: '', to: '', offset: 0, time: null, pick: null, train: null });
    this.setAttribute('step', 'home'); // re-renders even when already on the home
  };

  attributeChangedCallback() {
    if (!this.isConnected) return;
    this.render();
    this.onScroll();
    this.dispatchEvent(new CustomEvent('buy-step-changed', { bubbles: true, detail: this.step }));
  }

  get step() { return this.getAttribute('step'); }
  go(step) { this.setAttribute('step', step); }

  // Day 0 of the calendar is the Monday in app.json; today is the scenario's weekday in that week.
  get today() { return DAYS.indexOf(store.now.day); }
  dateOf(offset) { return new Date(Date.parse(store.data.app.buy.calendarStart) + (this.today + offset) * DAY_MS); }
  dayOf(offset) { return DAYS[((this.today + offset) % 7 + 7) % 7]; }
  get chosenTime() { return this.time ?? store.now.time; }
  shortDate(offset) { return this.dateOf(offset).toLocaleDateString('it-IT', { day: '2-digit', month: 'short', timeZone: 'UTC' }); }

  get stations() {
    return [...new Set(store.data.trains.flatMap(t => t.stops.map(s => s.stop)))].sort((a, b) => a.localeCompare(b));
  }

  // Trains running on the chosen day from the chosen stop to the other, leaving at or after the chosen time.
  get results() {
    const day = this.dayOf(this.offset), after = toMinutes(this.chosenTime);
    const list = store.data.trains.filter(t => !t.madeUp).flatMap(t => {
      const a = t.stops.findIndex(s => s.stop === this.from), b = t.stops.findIndex(s => s.stop === this.to);
      if (a < 0 || b <= a || !t.days.includes(day) || toMinutes(t.stops[a].depart) < after) return [];
      const depart = t.stops[a].depart, arrive = t.stops[b].arrive;
      return [{ number: t.number, depart, arrive, minutes: toMinutes(arrive) - toMinutes(depart) }];
    }).sort((x, y) => toMinutes(x.depart) - toMinutes(y.depart));
    if (!list.length) list.push(...this.madeUp(after));
    // "Fastest" marks one result only: the first of the shortest.
    const fastest = list.length > 1 && list.reduce((best, r) => (r.minutes < best.minutes ? r : best));
    return list.map(r => ({ ...r, fastest: r === fastest }));
  }

  // No train in trains.json for this route: made-up trains (app.json buy.madeUp), every so many minutes
  // from the chosen time, with a duration and numbers that stay the same for the same two stations.
  madeUp(after) {
    const { count, every, minutes: [min, max] } = store.data.app.buy.madeUp;
    const seed = [...`${this.from}>${this.to}`].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
    const minutes = min + seed % (max - min + 1);
    const toTime = m => `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`;
    const first = Math.ceil((after + 5) / every) * every + seed % 10;
    return Array.from({ length: count }, (_, i) => {
      const leave = first + i * every;
      if (leave + minutes >= 24 * 60) return null; // no trip past midnight
      return { number: String(30000 + seed * 2 + i * 2), depart: toTime(leave), arrive: toTime(leave + minutes), minutes, madeUp: true };
    }).filter(Boolean);
  }

  duration(minutes) {
    return store.text(minutes >= 60 ? 'durationHours' : 'durationMinutes', { h: Math.floor(minutes / 60), m: minutes % 60 });
  }

  render() {
    const t = (key, values) => store.text(key, values);
    const { app } = store.data;
    const { fare, icons } = app.buy;
    const icon = (name, size = 24) => `<img src="${icons[name]}" alt="" width="${size}" height="${size}">`;
    // Petrol header (results, offer): back arrow, title, home and cart (not links).
    const green = (to, cartDot) => `
      <header class="green">
        <button type="button" class="icon" data-go="${to}" aria-label="${t('buyBack')}">${icon('back')}</button>
        <h2 tabindex="-1">${t('buyOutbound')}</h2>
        <span class="icon" role="img" aria-label="${t('buyHome')}">${icon('home', 28)}</span>
        <span class="icon${cartDot ? ' dot' : ''}" role="img" aria-label="${t('buyCart')}">${icon('cart', 28)}</span>
      </header>`;
    // White header (search, date): large title and an X.
    const white = (title, to) => `
      <header class="white"><h2 tabindex="-1">${title}</h2>
        <button type="button" class="icon" data-go="${to}" aria-label="${t('buyClose')}">${icon('close', 28)}</button></header>`;
    const stationRow = (key, value, empty) => `<span class="label">${t(key)}</span><span class="${value ? 'value' : 'empty'}">${value || t(empty)}</span>`;
    const screens = {
      home: () => `
        <div class="home-bar"><span class="band"></span><img class="icons" src="${app.buy.heroHeaderIcons}" alt=""><mt-bell></mt-bell></div>
        <div class="hero">
          <img src="${app.buy.hero}" alt="${t('buyHeroAlt')}">
          <p class="promo" aria-hidden="true"><b>${t('buyPromoTitle')}</b><span>${t('buyPromoText')}</span><span class="more">${t('buyPromoLink')}</span><small>${t('buyPromoNote')}</small></p>
        </div>
        <section class="sheet" aria-labelledby="mt-buy-title">
          <span class="handle">${icon('handle', 28)}</span>
          <h2 id="mt-buy-title" tabindex="-1">${t('buyTitle')}</h2>
          <div class="stations">
            <button type="button" data-go="search">${stationRow('buyFrom', this.from, 'buyFromEmpty')}</button>
            <button type="button" data-go="search">${stationRow('buyTo', this.to, 'buyToEmpty')}</button>
            <button type="button" class="round" data-go="search" aria-label="${t('buySearch')}">${icon('search', 30)}</button>
          </div>
          <section class="quick" aria-labelledby="mt-buy-quick">
            <h3 id="mt-buy-quick">${t('buyQuickTitle')}</h3>
            <div class="cards">
              <button type="button" class="card quick-search">
                <span class="chip">${t('buyQuickChip')}</span>
                <b>${app.buy.quickSearch.from} - ${app.buy.quickSearch.to}</b>
                <span class="muted">${t('buyQuickNote')}</span>
              </button>
              <p class="card"><span class="chip grey">${t('buySaveChip')}</span><b>${t('buySaveTitle')}</b></p>
            </div>
          </section>
          <mt-today></mt-today>
        </section>
        <section class="banners"><img src="${app.buy.banners}" alt="${t('buyBannersAlt')}" width="1170" height="470"></section>`,
      search: () => `
        ${white(t('buySearchTitle'), 'home')}
        <form class="body" novalidate>
          <div class="stations">
            <label><span class="label">${t('buyFrom')}</span><select name="from">${this.options(this.from, 'buyFromEmpty')}</select></label>
            <label><span class="label">${t('buyTo')}</span><select name="to">${this.options(this.to, 'buyToEmpty')}</select></label>
            <button type="button" class="round swap" aria-label="${t('buySwap')}">${icon('swapVertical', 22)}</button>
          </div>
          <div class="boxes">
            <button type="button" class="box" data-go="date"><span>${t('buyOutbound')}</span>${this.shortDate(this.offset)} - ${this.chosenTime}</button>
            <p class="box add">${icon('plusCircle', 22)}${t('buyReturnAdd')}</p>
            <p class="box"><span>${t('buyPassengers')}</span>${t('buyPassengersValue')}</p>
            <p class="box"><span>${t('buyTripType')}</span>${t('buyTripTypeValue')}</p>
          </div>
          <p class="pills"><span>${t('buyNoChanges')}</span><span>${t('buyBike')}</span></p>
          <p class="discount">${t('buyDiscount')}${icon('plus', 26)}</p>
          <p class="error" role="alert"></p>
          <p class="notice">${icon('info', 18)}<span>${t('buyNotice')} <u>${t('buyNoticeLink')}</u></span></p>
          <button type="submit" class="primary">${t('buySearchTrip')}</button>
        </form>`,
      date: () => this.dateScreen(white, icon),
      results: () => {
        const list = this.results;
        const days = [-2, -1, 0, 1, 2].map(d => this.offset + d);
        return `
          ${green('search')}
          <div class="summary">
            <p class="route"><span>${this.from}</span><button type="button" class="swap-round" aria-label="${t('buySwap')}">${icon('swapHorizontal', 22)}</button><span>${this.to}</span></p>
            <p><span>${t('buyOutbound')}</span>${this.shortDate(this.offset).toLowerCase()} - ${this.chosenTime}</p>
            <p><span>${t('buyPassengers')}</span>${t('buyPassengersValue')}</p>
          </div>
          <nav class="days" aria-label="${t('buyDaysLabel')}"><ul>${days.map(d => `
            <li><button type="button" data-day="${d}"${d < 0 ? ' disabled' : ''}${d === this.offset ? ' aria-current="date"' : ''}>${t(`dayShort.${this.dayOf(d)}`)} ${this.dateOf(d).getUTCDate()}</button></li>`).join('')}
          </ul></nav>
          ${list.length ? `<ol class="results">${list.map(r => `
            <li${r.fastest ? ' class="fastest"' : ''}>${r.fastest ? `<p class="band">${t('buyFastest')}</p>` : ''}
              <button type="button" class="card" data-train="${r.number}">
                <span class="top"><span class="brand">${t('buyRegionale')}</span><span class="number">${r.number}</span><span class="price">${t('buyFromPrice', { price: `<b>${fare.price}</b>` })}</span></span>
                <span class="mid"><b class="times">${r.depart} - ${r.arrive}</b><span class="muted">${fare.class} ${fare.offer} ${icon('info', 18)}</span></span>
                <span class="route">${this.from} - ${this.to}</span>
                <span class="muted dur">${this.duration(r.minutes)} · <u>${t('buyDirect')}</u> ${icon('info', 16)} ${icon('co2', 22)}</span>
              </button>
            </li>`).join('')}</ol>`
          : `<p class="body empty">${t('buyNoTrains', { from: this.from, to: this.to, time: this.chosenTime })}</p>`}
          <span class="filters" aria-hidden="true">${icon('filter', 22)}${t('buyFilters')}</span>`;
      },
      offer: () => {
        const r = this.train;
        return `
          ${green('results', true)}
          <div class="train">
            <p class="top"><span class="brand">${t('buyRegionale')}</span><span class="number">${r.number}</span>${icon('infoBlack', 18)}<span class="fold">${icon('fold', 22)}</span></p>
            <b>${this.from} - ${this.to}</b>
            <p class="when">${icon('calendar', 20)}${this.shortDate(this.offset)}, ${r.depart} · ${icon('person', 20)}${t('buyPassengersValue')}</p>
          </div>
          <div class="body">
            <h3>${t('buyClassTitle')}</h3>
            <div class="cards">
              <p class="card chosen"><b>${fare.class}</b><span class="muted">${t('buyFromPrice', { price: fare.price })}</span></p>
              <p class="card"><b>${fare.smartClass}</b><span class="muted">${t('buyFromPrice', { price: fare.price })}</span></p>
            </div>
            <h3>${t('buyOfferTitle')}</h3>
            <p class="card chosen offer"><b>${fare.offer}</b><b class="big">${fare.price}</b>${icon('infoBlack', 22)}</p>
            <p class="row">${icon('ticket', 26)}<span>${t('buyOtherOffers')}</span>${icon('next', 22)}</p>
            <button type="button" class="row follow">${icon('bell', 26)}<span><b>${t('buyFollowTitle')}</b><span class="muted">${t('buyFollowNote')}</span></span>${icon('next', 22)}</button>
          </div>
          <div class="pay">
            <p><b class="big">${fare.price}</b><u>${t('buySeeCart')}</u></p>
            <button type="button" class="primary continue">${t('buyContinue')}</button>
          </div>`;
      },
    };
    this.innerHTML = `<div class="step-${this.step}">${screens[this.step]()}</div>`;
    this.querySelector('form')?.addEventListener('submit', this.onSearch);
    const hour = this.querySelector('.hours [aria-pressed="true"]'); // keep the chosen hour in view
    if (hour) hour.parentElement.scrollLeft = hour.offsetLeft - hour.parentElement.offsetLeft - hour.offsetWidth * 2;
    if (this.moved) this.querySelector('h2')?.focus(); // not on the first screen at start-up
    this.moved = true;
  }

  options(value, empty) {
    return `<option value="">${store.text(empty)}</option>` +
      this.stations.map(s => `<option${s === value ? ' selected' : ''}>${s}</option>`).join('');
  }

  // Reference 15: the month of the chosen day, Monday first, past days disabled, a dot under today;
  // hour pills; Cancel and Confirm at the bottom.
  dateScreen(white, icon) {
    const t = (key, values) => store.text(key, values);
    this.pick ??= { offset: this.offset, hour: Number(this.chosenTime.slice(0, 2)), month: 0 };
    const first = this.dateOf(0);
    const y = first.getUTCFullYear(), m = first.getUTCMonth() + this.pick.month;
    const start = Date.UTC(y, m, 1), length = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const lead = (new Date(start).getUTCDay() + 6) % 7;
    const offsetOf = d => Math.round((Date.UTC(y, m, d) - first.getTime()) / DAY_MS);
    const month = new Date(start).toLocaleDateString('it-IT', { month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^\p{Ll}/u, c => c.toUpperCase());
    return `
      <div class="dim" aria-hidden="true"></div>
      <section class="sheet" role="dialog" aria-modal="true" aria-labelledby="mt-buy-when">
        ${white(t('buyWhenTitle'), 'search').replace('<h2', '<h2 id="mt-buy-when"')}
        <div class="tabs">
          <p class="on"><span>${t('buyOutbound')}</span>${this.shortDate(this.pick.offset)} - ${pad(this.pick.hour)}:00</p>
          <p><span>${t('buyReturn')}</span>${t('buyReturnAdd')}${icon('closeCircle', 26)}</p>
        </div>
        <div class="month">
          ${this.pick.month > 0 ? `<button type="button" class="icon prev" data-month="-1" aria-label="${t('buyPrevMonth')}">${icon('next', 26)}</button>` : ''}
          <p>${month}</p>
          ${this.pick.month < 2 ? `<button type="button" class="icon next" data-month="1" aria-label="${t('buyNextMonth')}">${icon('next', 26)}</button>` : ''}
        </div>
        <div class="calendar" role="group" aria-label="${t('buyCalendarLabel')}">
          ${DAYS.map(d => `<span class="weekday" aria-hidden="true">${t(`dayShort.${d}`)}</span>`).join('')}
          ${'<span></span>'.repeat(lead)}
          ${Array.from({ length }, (_, i) => {
            const o = offsetOf(i + 1);
            return `<button type="button" data-pick-day="${o}"${o < 0 ? ' disabled' : ''}${o === 0 ? ' class="today"' : ''}
              aria-pressed="${o === this.pick.offset}" aria-label="${t(`day.${this.dayOf(o)}`)} ${this.shortDate(o)}">${i + 1}</button>`;
          }).join('')}
        </div>
        <div class="time">
          <h3>${t('buyChooseHour')}</h3>
          <div class="hours" role="group" aria-label="${t('buyChooseHour')}">${Array.from({ length: 24 }, (_, h) =>
            `<button type="button" data-pick-hour="${h}" aria-pressed="${h === this.pick.hour}">${pad(h)}:00</button>`).join('')}</div>
        </div>
        <div class="pair">
          <button type="button" class="secondary" data-go="search">${t('cancel')}</button>
          <button type="button" class="primary confirm">${t('buyConfirm')}</button>
        </div>
      </section>`;
  }

  onChange = e => {
    if (e.target.name === 'from') this.from = e.target.value;
    if (e.target.name === 'to') this.to = e.target.value;
  };

  onSearch = e => {
    e.preventDefault();
    const error = !this.from || !this.to ? 'buyStationsMissing' : this.from === this.to ? 'buyStationsSame' : null;
    if (!error) return this.go('results');
    this.querySelector('.error').textContent = store.text(error);
    this.querySelector(`select[name=${this.from ? 'to' : 'from'}]`).focus();
  };

  onClick = e => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const { app } = store.data;
    if (b.dataset.go) {
      if (b.dataset.go === 'search' && this.step === 'date') this.pick = null; // cancelled: keep the old date
      return this.go(b.dataset.go);
    }
    if (b.classList.contains('quick-search')) {
      ({ from: this.from, to: this.to } = app.buy.quickSearch);
      return this.go('search');
    }
    if (b.classList.contains('swap') || b.classList.contains('swap-round')) {
      [this.from, this.to] = [this.to, this.from];
      return this.render();
    }
    if (b.dataset.month) { this.pick.month += Number(b.dataset.month); return this.render(); }
    if (b.dataset.pickDay) { this.pick.offset = Number(b.dataset.pickDay); return this.render(); }
    if (b.dataset.pickHour) { this.pick.hour = Number(b.dataset.pickHour); return this.render(); }
    if (b.classList.contains('confirm')) {
      this.offset = this.pick.offset;
      this.time = `${pad(this.pick.hour)}:00`;
      this.pick = null;
      return this.go('search');
    }
    if (b.dataset.day) { this.offset = Number(b.dataset.day); return this.render(); }
    if (b.dataset.train) {
      this.train = this.results.find(r => r.number === b.dataset.train);
      if (this.train.madeUp) store.addTrain({ number: this.train.number, days: DAYS, madeUp: true,
        stops: [{ stop: this.from, depart: this.train.depart }, { stop: this.to, arrive: this.train.arrive }] });
      return this.go('offer');
    }
    if (b.classList.contains('follow')) {
      this.dispatchEvent(new CustomEvent('follow-train', { bubbles: true, detail: { number: this.train.number, from: this.from, to: this.to } }));
    }
    if (b.classList.contains('continue')) {
      this.dispatchEvent(new CustomEvent('buy-ticket', { bubbles: true, detail: {
        means: store.text('ticketMeansTrain', { number: this.train.number }), from: this.from, to: this.to,
        depart: `${this.shortDate(this.offset)}, ${this.train.depart}`,
      } }));
    }
  };
}

if (!customElements.get('mt-buy')) customElements.define('mt-buy', MtBuy);
