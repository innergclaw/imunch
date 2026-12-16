/* ------------------------------------------------------------------
   Hero video: pick the cut that fits the screen, play it once, muted.

   Deliberately NOT scroll-scrubbed. Scrubbing holds the whole video
   decoded and seeks on every scroll event, which stutters badly on
   mobile Safari. Autoplay once gets the same effect for far less risk.
   ------------------------------------------------------------------ */
(function () {
  var vid = document.getElementById('heroVideo');
  if (!vid) return;

  // One cut everywhere. On phones the hero is a 16:9 band rather than a
  // full-height panel, so the whole frame shows instead of cover-cropping
  // a widescreen film down to a narrow centre column.
  vid.src = 'video/hero-wide.mp4?v=15';
  vid.load();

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

  // Only on screens where the hero actually sits beneath the nav. On phones
  // the hero is a band below a solid nav, so there is nothing to float over.
  var overlaps = window.matchMedia('(min-width: 761px)');

  function sync() {
    var past = window.scrollY > (hero.offsetHeight - nav.offsetHeight - 8);
    nav.classList.toggle('over-hero', overlaps.matches && !past);
  }
  sync();
  window.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
})();
