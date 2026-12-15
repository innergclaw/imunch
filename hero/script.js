/* iMunch Café — site behaviour */
(function () {
  'use strict';

  /* ---------- MENU DATA ---------- */
  var MENU = {
    breakfast: {
      label: 'Breakfast',
      more: 'See the full breakfast menu',
      items: [
        { name: 'Breakfast Tacos', price: '$13.00', desc: 'Scrambled eggs, cheddar cheese, beef bacon, onions, tomatoes, avocado and chipotle mayo on flour tortillas.', img: '../assets/menu-breakfast-tacos.jpg' },
        { name: 'Chicken and Waffles', price: '$12.00', desc: 'Belgian waffle, fried chicken breast and an egg.', img: '../assets/menu-chicken-waffles.jpg' },
        { name: 'iMunch Griddle Sandwich', price: '$9.50', desc: 'Eggs, American cheese and beef bacon between two waffles.', img: '../assets/menu-griddle-sandwich.jpg' }
      ]
    },
    lunch: {
      label: 'Lunch',
      more: 'See the full lunch menu',
      items: [
        { name: 'Salmon Patty Sandwich', price: '$15.00', desc: 'The famous one. Lettuce, tomato, avocado and chipotle mayo on brioche.', img: '../assets/salmon-patty.jpg' },
        { name: 'Crispy Fried Chicken Sandwich', price: '$13.00', desc: 'Lettuce, pickles and special sauce on brioche.', img: '../assets/menu-crispy-chicken.jpg' },
        { name: 'Chicken Pesto Panini', price: '$12.00', desc: 'Roasted tomato, pesto and provolone on ciabatta.', img: '../assets/menu-pesto-panini.jpg' }
      ]
    },
    smoothies: {
      label: 'Smoothies',
      more: 'See all nine smoothies',
      items: [
        { name: 'Green Lantern', price: 'from $5.00', desc: 'Grapes, apples, spinach and pineapple.', img: '../assets/menu-green-lantern.jpg' },
        { name: 'Caribbean Dream', price: 'from $5.00', desc: 'Mango, banana, coconut and pineapple.', img: '../assets/menu-caribbean-dream.jpg' },
        { name: 'Banana Split', price: 'from $5.00', desc: 'Banana, strawberry, chocolate, peanut butter and oat milk.', img: '../assets/menu-banana-split.jpg' }
      ]
    },
    pastry: {
      label: 'Pastry',
      more: 'See the full menu',
      items: [
        { name: 'Croissants & Bagels', price: '[$]', desc: 'On the top shelf of the pastry case.', img: '../assets/menu-croissants-bagels.jpg' },
        { name: 'Muffins of the Week', price: '[$]', desc: 'The flavors rotate, be sure to check the pastry case.', img: '../assets/menu-muffins.jpg' },
        { name: 'Brownies', price: '[$]', desc: 'On the bottom shelf of the case.', img: '../assets/menu-brownies.jpg' }
      ]
    }
  };
  var KEYS = ['breakfast', 'lunch', 'smoothies', 'pastry'];
  var ORDER_URL = 'https://order.imunchcafe.com/menu/37282023';

  /* Preload every menu photo so switching tabs is instant. */
  KEYS.forEach(function (k) {
    MENU[k].items.forEach(function (it) { var im = new Image(); im.src = it.img; });
  });

  var tab = 'breakfast';
  var tabsEl = document.getElementById('tabs');
  var rowEl = document.getElementById('mrow');

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderTabs() {
    tabsEl.innerHTML = KEYS.map(function (k) {
      return '<button class="tab' + (k === tab ? ' on' : '') + '" role="tab" data-k="' + k +
        '" aria-selected="' + (k === tab ? 'true' : 'false') + '">' + esc(MENU[k].label) + '</button>';
    }).join('');
  }

  function renderItems() {
    var m = MENU[tab];
    var cards = m.items.map(function (it) {
      return '<article class="mcard">' +
        '<img src="' + it.img + '" alt="' + esc(it.name) + '" loading="eager" decoding="sync" fetchpriority="high" style="display:block;width:100%;height:180px;object-fit:cover;border-radius:16px">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">' +
        '<h3 class="serif" style="margin:0;font-size:24px;font-weight:600;line-height:1.15">' + esc(it.name) + '</h3>' +
        '<span style="font-weight:700;white-space:nowrap;color:#5C5440">' + esc(it.price) + '</span></div>' +
        '<p style="margin:0;font-size:16px;line-height:1.5;color:#4A3428">' + esc(it.desc) + '</p>' +
        '</article>';
    }).join('');
    var cta = '<a class="mcard" style="background:#566238;color:#FBECD2;text-decoration:none;justify-content:space-between;min-height:300px" href="' + ORDER_URL + '">' +
      '<span class="serif" style="font-size:30px;font-weight:600;line-height:1.1;color:#FBECD2">' + esc(m.more) + '</span>' +
      '<span style="display:flex;align-items:center;justify-content:space-between;color:#FBECD2;font-weight:700">Order online' +
      '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FBECD2" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg></span></a>';
    rowEl.innerHTML = cards + cta;
    rowEl.scrollLeft = 0;
  }

  tabsEl.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]');
    if (!b) return;
    tab = b.getAttribute('data-k');
    renderTabs();
    renderItems();
  });

  renderTabs();
  renderItems();

  /* ---------- TICKER ---------- */
  var tick = ['Salmon Patty Sandwich', 'Breakfast Tacos', 'Chicken and Waffles', 'Crab Omelet', 'Green Lantern Smoothie', 'iMunch Griddle Sandwich'];
  var tickEl = document.getElementById('ticker');
  tickEl.innerHTML = tick.concat(tick).map(function (t) {
    return '<span class="serif" style="padding:22px 28px;font-size:30px;font-weight:600;white-space:nowrap;display:flex;align-items:center;gap:56px">' +
      esc(t) + '<span style="width:12px;height:12px;border-radius:50%;background:#FBECD2"></span></span>';
  }).join('');

  /* ---------- REVIEWS ---------- */
  var REVIEWS = [
    { title: 'Perfect spot', name: 'Mehreen Ryder', text: 'The iMunch Café serves as the perfect spot for breakfast or lunch, however also offers a unique private meeting facility on the upper level for those “on the road” business or personal meetings where free WiFi and AV is available for your presentation needs. The ideal area to hold a breakfast meeting, or luncheon, convenient to almost everything in Philadelphia.' },
    { title: 'A hidden gem', name: 'Shaneeta Bagley', text: 'Very impressed with this little breakfast boutique! It’s a hidden gem located in Brewerytown right across from Aldi’s. They have fresh ingredients and thee best breakfast potatoes w/ chipotle dip in town! They also offer delicious baked goods, in which I am a fan of their Cinnabon and crumble cake. They are on Uber Eats and GrubHub. It’s a breakfast fave.' },
    { title: 'Spectacular', name: 'Money Heff', text: 'This place was a sweet little gem! The chicken and waffles were spectacular! Service was pretty fast and the upstairs seating was very nice. Will be coming again soon!' },
    { title: 'Job well done', name: 'David Brown', text: 'Very clean. Staff was pleasant and cheerful. Had egg platter with beef bacon and potatoes, grits and french toast with blueberries and strawberries. And of course a large coffee. I was impressed with the amount of food. What was ordered I couldn’t finish, it was enough for 3 people. Back again: another egg platter and blueberry pancakes, and convinced a co-worker to try it — he had a Caesar chicken salad. In conclusion, add 2 more 5 star tags. Job well done!!!!!' }
  ];
  var rev = 0, revN = 0;
  var revCard = document.getElementById('revcard');
  function paintReview() {
    document.getElementById('revTitle').textContent = REVIEWS[rev].title;
    document.getElementById('revText').textContent = REVIEWS[rev].text;
    document.getElementById('revName').textContent = '— ' + REVIEWS[rev].name;
    document.getElementById('revCount').textContent = (rev + 1) + ' / ' + REVIEWS.length;
    revCard.className = 'revcard ' + (revN % 2 ? 'revB' : 'revA');
  }
  function stepRev(d) {
    rev = (rev + d + REVIEWS.length) % REVIEWS.length;
    revN++;
    paintReview();
  }
  document.getElementById('revPrev').addEventListener('click', function () { stepRev(-1); });
  document.getElementById('revNext').addEventListener('click', function () { stepRev(1); });
  paintReview();

  /* ---------- SPLASH ---------- */
  var splash = document.getElementById('splash');
  var splashTimer;
  function closeSplash() {
    clearTimeout(splashTimer);
    if (splash) splash.style.display = 'none';
    startHero();
  }
  function startHero() {
    [].forEach.call(document.querySelectorAll('.hero-line'), function (el) {
      el.classList.add('go');
    });
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    closeSplash();
  } else {
    var skipBtn = document.getElementById('skip');
    if (skipBtn) skipBtn.addEventListener('click', closeSplash);
    splashTimer = setTimeout(closeSplash, 4100);
  }
  var replayBtn = document.getElementById('replay');
  if (replayBtn) replayBtn.addEventListener('click', function () {
    window.scrollTo(0, 0);
    if (!splash) return;
    splash.style.display = '';
    var m = splash.querySelector('.munch');
    m.classList.remove('on');
    void m.offsetWidth;
    m.classList.add('on');
    splash.style.animation = 'none';
    void splash.offsetWidth;
    splash.style.animation = '';
    clearTimeout(splashTimer);
    splashTimer = setTimeout(closeSplash, 4100);
  });

  /* ---------- SALMON PATTY COUNTER ---------- */
  var counter = document.getElementById('counter');
  var counted = false;
  function countUp() {
    var start = performance.now();
    function step(now) {
      var p = Math.min(1, (now - start) / 1800);
      var e = 1 - Math.pow(1 - p, 3);
      counter.innerHTML = Math.round(12000 * e).toLocaleString('en-US') + '<span style="color:#DC5C0F">+</span>';
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      if (es[0] && es[0].isIntersecting && !counted) { counted = true; io.disconnect(); countUp(); }
    }, { threshold: 0.4 });
    io.observe(counter);
  } else {
    counter.innerHTML = '12,000<span style="color:#DC5C0F">+</span>';
  }

  /* ---------- CONTACT FORM ---------- */
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    if (form.getAttribute('action').indexOf('REPLACE_WITH_YOUR_FORM_ID') !== -1) {
      e.preventDefault();
      document.getElementById('formNote').textContent =
        'This form is not connected yet. Until it is, call 215-236-8624 or email info@imunchcafe.com.';
    }
  });
})();
