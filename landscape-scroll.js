// Use document scroll for the whole journey, including touch, keyboard, hashes
// and restored scroll positions. The content reaches the viewport after nightfall.
//
// Styles are written straight onto the few elements that use them, instead of
// as custom properties on :root (which every scroll frame would force the
// browser to re-check the whole document for). Height is read from the painted
// stage (100lvh, fixed regardless of the mobile address bar) instead of
// window.innerHeight, so the bar showing or hiding never makes the scene jump
// and night is complete before the content enters, even with the bar hidden.
(() => {
  const intro = document.getElementById('landscape-intro');
  const pin = intro.querySelector('.landscape-pin');
  const caption = intro.querySelector('.landscape-caption');
  const poster = document.querySelector('.landscape-day-poster');
  const sunset = document.querySelector('.sunset-light');
  const twilight = document.querySelector('.twilight-light');
  const shade = document.querySelector('.reading-shade');
  const veil = document.querySelector('.top-veil');
  const stage = document.getElementById('scene');
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const state = window.landscapeScroll = { progress: 0, night: 0, scrolling: false };
  const clamp = n => Math.max(0, Math.min(1, n));
  function smooth(a, b, value) {
    const t = clamp((value - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  let distance = 1, queued = false, wasInert = null, lastWidth = innerWidth, scrollIdle;
  function sync() {
    queued = false;
    const t = clamp(scrollY / distance);
    state.progress = t;
    state.night = smooth(.025, .96, t);
    if (poster) poster.style.opacity = (1 - state.night).toFixed(4);
    if (sunset) sunset.style.opacity = (.88 * smooth(.02, .38, t) * (1 - smooth(.40, .74, t))).toFixed(4);
    if (twilight) twilight.style.opacity = (.67 * smooth(.32, .63, t) * (1 - smooth(.69, .97, t))).toFixed(4);
    const reading = smooth(.81, 1, t);
    if (shade) shade.style.opacity = reading.toFixed(4);
    if (veil) veil.style.opacity = (.12 + .85 * reading).toFixed(4);
    // The signature drifts up gently under the scroll, instead of sitting
    // perfectly still for the whole pinned stretch, so the gesture always
    // reads as moving the page, not stuck in place.
    // The pin fades as a whole, so its shadow leaves together with the signature.
    pin.style.opacity = (1 - smooth(.48, .9, t)).toFixed(4);
    if (caption) {
      caption.style.transform = reduced.matches ? 'none' : `translateY(${(-26 * smooth(0, .6, t)).toFixed(2)}px)`;
    }
    const inert = t >= .91;
    if (inert !== wasInert) { pin.inert = inert; wasInert = inert; }
  }
  function measure() {
    distance = Math.max(1, intro.offsetHeight - stage.offsetHeight);
    sync();
  }
  function onScroll() {
    state.scrolling = true;
    clearTimeout(scrollIdle);
    scrollIdle = setTimeout(() => { state.scrolling = false; }, 160);
    if (!queued) { queued = true; requestAnimationFrame(sync); }
  }
  function onResize() {
    // The address bar showing or hiding also fires "resize" but never changes
    // the width, so only re-measure for a real layout change (rotation, split
    // screen, desktop window drag).
    if (innerWidth === lastWidth) return;
    lastWidth = innerWidth;
    measure();
  }
  root.classList.add('has-landscape');
  measure();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onResize);
  addEventListener('orientationchange', measure);
  addEventListener('pageshow', measure);
  new ResizeObserver(() => { lastWidth = innerWidth; measure(); }).observe(intro);
})();
