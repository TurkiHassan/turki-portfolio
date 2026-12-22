// One day, driven by the document's own scroll: forenoon → sunset → night,
// the camera lifts into the sky for the web works, then dawn for the vision.
// Works the same for touch, keyboard, hashes and restored scroll positions.
(() => {
  const root = document.documentElement;
  const intro = document.getElementById('landscape-intro');
  const pin = intro.querySelector('.landscape-pin');
  const web = document.getElementById('websites');
  const dawn = document.getElementById('vision');
  const dawnPin = dawn.querySelector('.dawn-pin');
  const hourName = document.getElementById('hourName');
  const state = window.landscapeScroll = { progress: 0, night: 0, tilt: 0, dawn: 0, busy: true };

  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const bump = (a, b, c, d, v) => smooth(a, b, v) * (1 - smooth(c, d, v));
  const set = (name, value) => root.style.setProperty(name, value.toFixed(4));

  // The hours of the day and night as Arabic names them.
  const HOURS = {
    ar: ['الضُّحى', 'الأصيل', 'الغروب', 'الشَّفَق', 'الغَسَق', 'السَّحَر', 'الفجر', 'الصباح'],
    en: ['Forenoon', 'Late afternoon', 'Sunset', 'Twilight', 'Nightfall', 'Before dawn', 'Dawn', 'Morning'],
  };
  let vh = 1, dusk = 1, webTop = 0, webEnd = 0, dawnTop = 0, dawnRun = 1, queued = false, hour = -1;

  function sync() {
    queued = false;
    const y = scrollY;
    const t = clamp(y / dusk);
    const d = clamp((y - dawnTop) / dawnRun);
    const before = state.night + state.tilt;

    state.progress = t;
    state.dawn = d;
    state.night = smooth(.04, .94, t) * (1 - smooth(.06, .62, d));
    state.tilt = smooth(webTop - vh, webTop, y) * (1 - smooth(webEnd - vh, webEnd - vh * .1, y));
    state.busy = Math.abs(before - state.night - state.tilt) > 1e-5 || (t < 1 || d > 0);

    set('--day-poster', 1 - state.night);
    set('--sunset', .9 * bump(.02, .34, .42, .74, t));
    set('--twilight', .72 * bump(.32, .6, .72, 1, t) + .5 * bump(.02, .2, .26, .5, d));
    set('--dawn', .8 * bump(.14, .4, .5, .86, d));
    set('--set', smooth(.03, .7, t));
    set('--rise', smooth(.1, .6, d));
    set('--after', smooth(.6, .8, d));
    set('--caption', 1 - smooth(.5, .78, t));
    set('--reading', smooth(.62, 1, t) * (1 - .55 * state.tilt) * (1 - smooth(0, .3, d)));
    pin.inert = t >= .7;
    dawnPin.inert = d < .55;

    const next = d > .8 ? 7 : d > .3 ? 6 : d > 0 || y > webEnd ? 5
      : t < .1 ? 0 : t < .26 ? 1 : t < .52 ? 2 : t < .92 ? 3 : 4;
    // Sun and moon take turns over the same small arc in the header.
    const arc = d > .3 ? .5 * smooth(.3, 1, d) : t < .52 ? .5 + .5 * t / .52
      : clamp((y - dusk * .52) / Math.max(1, dawnTop + dawnRun * .3 - dusk * .52));
    set('--arc', arc);
    root.classList.toggle('is-night', next > 2 && next < 6);
    if (next !== hour) { hour = next; nameHour(); }
  }
  function nameHour() {
    if (hourName) hourName.textContent = HOURS[root.lang === 'en' ? 'en' : 'ar'][Math.max(0, hour)];
  }
  function measure() {
    const top = el => el.getBoundingClientRect().top + scrollY;
    vh = innerHeight;
    dusk = Math.max(1, intro.offsetHeight);
    webTop = top(web); webEnd = webTop + web.offsetHeight;
    dawnTop = top(dawn); dawnRun = Math.max(1, dawn.offsetHeight - dawnPin.offsetHeight);
    sync();
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(sync); } };

  root.classList.add('has-landscape');
  measure();
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', measure);
  addEventListener('pageshow', measure);
  addEventListener('languagechange-ui', nameHour);
  new ResizeObserver(measure).observe(document.body);
})();
