/* ------------------------------------------------------------------
   Hero video: pick the cut that fits the screen, play it once, muted.

   Deliberately NOT scroll-scrubbed. Scrubbing holds the whole video
   decoded and seeks on every scroll event, which stutters badly on
   mobile Safari. Autoplay once gets the same effect for far less risk.
   ------------------------------------------------------------------ */
(function () {
  var vid = document.getElementById('heroVideo');
  if (!vid) return;

  // Wide cut on landscape desktops, vertical everywhere else.
  var wide = window.matchMedia('(min-width: 900px) and (orientation: landscape)').matches;
  var src = wide ? 'video/hero-wide.mp4?v=12' : 'video/hero-vertical.mp4?v=12';

  // If the wide cut isn't there yet, fall back rather than showing a black box.
  function load(url, onFail) {
    vid.src = url;
    vid.addEventListener('error', onFail, { once: true });
    vid.load();
  }
  load(src, function () {
    if (wide) load('video/hero-vertical.mp4?v=12', function () {});
  });

  vid.muted = true;                 // required for autoplay
  vid.setAttribute('muted', '');
  vid.playsInline = true;

  // Hold the last frame instead of snapping back to the first.
  vid.addEventListener('ended', function () {
    try { vid.pause(); } catch (e) {}
  });

  function play() {
    var p = vid.play();
    if (p && p.catch) p.catch(function () { /* blocked: poster stands in */ });
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  if (document.readyState === 'complete') play();
  else window.addEventListener('load', play);

  // Don't burn battery playing to an empty room.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { try { vid.pause(); } catch (e) {} }
    else if (vid.currentTime > 0 && !vid.ended) play();
  });

  // Measure the sticky nav so the video can start underneath it.
  function navHeight() {
    var nav = document.querySelector('.nav');
    if (nav) {
      document.documentElement.style.setProperty('--nav-h', nav.offsetHeight + 'px');
    }
  }
  navHeight();
  window.addEventListener('resize', navHeight);
})();

/* Nav floats over the hero until the video has scrolled past. */
(function () {
  var nav = document.querySelector('.nav');
  var hero = document.querySelector('.vhero');
  if (!nav || !hero) return;

  function sync() {
    var past = window.scrollY > (hero.offsetHeight - nav.offsetHeight - 8);
    nav.classList.toggle('over-hero', !past);
  }
  sync();
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
})();
