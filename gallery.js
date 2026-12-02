// Sole Shots — gallery (Photo Gallery + Backdrop pages)
// To add new media: drop the file in the folder and add its path to the list below.

// Event albums. Files live in galleryimages/events/<slug>/<slug>-001.jpg ...
// and galleryvideos/events/<slug>/<slug>-clip-01.mp4 ...
// To add an event: upload its folders, then add one line here (newest first).
var SOLE_EVENTS = [
  {"slug": "dsm-flea-curate", "name": "DSM Flea: Curate", "date": "2026-11", "type": "market", "photos": 29, "videos": 20},
  {"slug": "first-birthday-party-oct-2026", "name": "1st Birthday Party", "date": "2026-10", "type": "birthday", "photos": 147, "videos": 21},
  {"slug": "wedding-reception-sep-2026", "name": "Wedding Reception", "date": "2026-09", "type": "wedding", "photos": 117, "videos": 19},
  {"slug": "dsm-flea-val-air-aug-2026", "name": "DSM Flea at Val Air Ballroom", "date": "2026-08", "type": "market", "photos": 97, "videos": 13},
  {"slug": "dsm-flea-val-air-jun-2026", "name": "DSM Flea at Val Air Ballroom", "date": "2026-06", "type": "market", "photos": 72, "videos": 27},
  {"slug": "graduation-party-jun-2026", "name": "Graduation Party (Class of 2026)", "date": "2026-06", "type": "graduation", "photos": 88, "videos": 18},
  {"slug": "dsm-flea-val-air-may-2026", "name": "DSM Flea at Val Air Ballroom", "date": "2026-05", "type": "market", "photos": 64, "videos": 9},
  {"slug": "vintage-at-val-air", "name": "Vintage at Val Air (DSM Flea)", "date": "2026-02", "type": "market", "photos": 134, "videos": 5}
];

// Older event photos and videos (shown as "More Sole Shots events")
var SOLE_PHOTOS = [
  "galleryimages/photoset1.jpeg",
  "galleryimages/photoset2.jpeg",
  "galleryimages/photoset3.jpeg",
  "galleryimages/photoset4.jpeg",
  "galleryimages/photoset5.jpeg",
  "galleryimages/photoset6.jpeg",
  "galleryimages/photoset7.jpeg",
  "galleryimages/photoset8.jpeg",
  "galleryimages/photoset9.jpeg",
  "galleryimages/photoset10.jpeg",
  "galleryimages/photoset11.jpeg",
  "galleryimages/photoset12.jpeg",
  "galleryimages/photoset13.jpeg",
  "galleryimages/photoset14.jpeg",
  "galleryimages/photoset15.jpeg",
  "galleryimages/photoset16.jpeg",
  "galleryimages/photoset17.jpeg",
  "galleryimages/photoset18.jpeg",
  "galleryimages/photoset19.jpeg",
  "galleryimages/photoset20.jpeg",
  "galleryimages/photoset21.jpeg",
  "galleryimages/photoset22.jpeg",
  "galleryimages/photoset23.jpeg",
  "galleryimages/photoset24.jpeg",
  "galleryimages/photoset25.jpeg",
  "galleryimages/photoset26.jpeg",
  "galleryimages/photoset27.jpeg",
  "galleryimages/photoset28.jpeg",
  "galleryimages/photoset29.jpeg",
  "galleryimages/photoset30.jpeg",
  "galleryimages/photoset31.jpeg",
  "galleryimages/photoset32.jpeg",
  "galleryimages/photoset33.jpeg",
  "galleryimages/photoset34.jpeg",
  "galleryimages/photoset35.jpeg",
  "galleryimages/photoset36.jpeg",
  "galleryimages/photoset37.jpeg",
  "galleryimages/photoset38.jpeg",
  "galleryimages/photoset39.jpeg",
  "galleryimages/photoset40.jpeg",
  "galleryimages/photoset41.jpeg",
  "galleryimages/photoset42.jpeg",
  "galleryimages/photoset43.jpeg",
  "galleryimages/photoset44.jpeg",
  "galleryimages/photoset45.jpeg",
  "galleryimages/photoset46.jpeg",
  "galleryimages/photoset47.jpeg",
  "galleryimages/photoset48.jpeg",
  "galleryimages/photoset49.jpeg",
  "galleryimages/photoset50.jpeg",
  "galleryimages/photoset51.jpeg",
  "galleryimages/photoset52.jpeg",
  "galleryimages/photoset53.jpeg",
  "galleryimages/photoset54.jpeg",
  "galleryimages/photoset55.jpeg",
  "galleryimages/photoset56.jpeg",
  "galleryimages/photoset57.jpeg",
  "galleryimages/photoset58.jpeg",
  "galleryimages/photoset59.jpeg",
  "galleryimages/photoset60.jpeg",
  "galleryimages/photoset61.jpeg",
  "galleryimages/photoset62.jpeg",
  "galleryimages/photoset63.jpeg",
  "galleryimages/photoset64.jpeg",
  "galleryimages/photoset65.jpeg",
  "galleryimages/photoset66.jpeg",
  "galleryimages/photoset67.jpeg",
  "galleryimages/photoset68.jpeg",
  "galleryimages/photoset69.jpeg",
  "galleryimages/photoset70.jpeg",
  "galleryimages/photoset71.jpeg",
  "galleryimages/photoset72.jpeg",
  "galleryimages/photoset73.jpeg",
  "galleryimages/photoset74.jpeg",
  "galleryimages/photoset75.jpeg",
  "galleryimages/photoset76.jpeg",
  "galleryimages/photoset77.jpeg",
  "galleryimages/photoset78.jpeg",
  "galleryimages/photoset79.jpeg",
  "galleryimages/photoset80.jpeg",
  "galleryimages/photoset81.jpeg",
  "galleryimages/photoset82.jpeg",
  "galleryimages/photoset83.jpeg",
  "galleryimages/photoset84.jpeg",
  "galleryimages/photoset85.jpeg",
  "galleryimages/photoset86.jpeg",
  "galleryimages/photoset87.jpeg",
  "galleryimages/photoset88.jpeg",
  "galleryimages/photoset89.jpeg",
  "galleryimages/photoset90.jpeg",
  "galleryimages/photoset91.jpeg",
  "galleryimages/photoset92.jpeg",
  "galleryimages/photoset93.jpeg",
  "galleryimages/photoset94.jpeg",
  "galleryimages/photoset95.jpeg",
  "galleryimages/photoset96.jpeg",
  "galleryimages/photoset97.jpeg",
  "galleryimages/photoset98.jpeg",
  "galleryimages/photoset99.jpeg",
  "galleryimages/photoset100.jpeg",
  "galleryimages/photoset101.jpeg",
  "galleryimages/photoset102.jpeg",
  "galleryimages/photoset103.jpeg",
  "galleryimages/photoset104.jpeg",
  "galleryimages/photoset105.jpeg",
  "galleryimages/photoset106.jpeg",
  "galleryimages/photoset107.jpeg",
  "galleryimages/photoset108.jpeg",
  "galleryimages/photoset109.jpeg",
  "galleryimages/photoset110.jpeg",
  "galleryimages/photoset111.jpeg",
  "galleryimages/photoset112.jpeg",
  "galleryimages/photoset113.jpeg",
  "galleryimages/photoset114.jpeg",
  "galleryimages/photoset115.jpeg",
  "galleryimages/photoset116.jpeg",
  "galleryimages/photoset117.jpeg",
  "galleryimages/photoset118.jpeg",
  "galleryimages/photoset119.jpeg",
  "galleryimages/photoset120.jpeg",
  "galleryimages/photoset121.jpeg",
  "galleryimages/photoset122.jpeg",
  "galleryimages/photoset123.jpeg",
  "galleryimages/photoset124.jpeg",
  "galleryimages/photoset125.jpeg",
  "galleryimages/photoset126.jpeg",
  "galleryimages/photoset127.jpeg",
  "galleryimages/photoset128.jpeg",
  "galleryimages/photoset129.jpeg",
  "galleryimages/photoset130.jpeg",
  "galleryimages/photoset131.jpeg",
  "galleryimages/photoset132.jpeg",
  "galleryimages/photoset133.jpeg",
  "galleryimages/photoset134.jpeg",
  "galleryimages/photoset135.jpeg",
  "galleryimages/photoset136.jpeg",
  "galleryimages/photoset137.jpeg",
  "galleryimages/image94.jpeg",
  "galleryimages/image95.jpeg",
  "galleryimages/image96.jpeg",
  "galleryimages/image97.jpeg",
  "galleryimages/image98.jpeg",
  "galleryimages/image99.jpeg",
  "galleryimages/image100.jpeg",
  "galleryimages/image101.jpeg",
  "galleryimages/image102.jpeg",
  "galleryimages/image103.jpeg",
  "galleryimages/image104.jpeg",
  "galleryimages/image105.jpeg",
  "galleryimages/image106.jpeg",
  "galleryimages/image107.jpeg",
  "galleryimages/image108.jpeg",
  "galleryimages/image109.jpeg",
  "galleryimages/image110.jpeg",
  "galleryimages/image111.jpeg",
  "galleryimages/image112.jpeg",
  "galleryimages/image113.jpeg",
  "galleryimages/image114.jpeg",
  "galleryimages/image115.jpeg",
  "galleryimages/image116.jpeg",
  "galleryimages/image117.jpeg",
  "galleryimages/image118.jpeg",
  "galleryimages/image119.jpeg",
  "galleryimages/image120.jpeg",
  "galleryimages/image121.jpeg",
  "galleryimages/image122.jpeg",
  "galleryimages/image123.jpeg",
  "galleryimages/image124.jpeg",
  "galleryimages/image125.jpeg",
  "galleryimages/image126.jpeg",
  "galleryimages/image127.jpeg",
  "galleryimages/image128.jpeg",
  "galleryimages/image129.jpeg",
  "galleryimages/image130.jpeg",
  "galleryimages/image131.jpeg",
  "galleryimages/image132.jpeg",
  "galleryimages/image133.jpeg",
  "galleryimages/image134.jpeg",
  "galleryimages/image135.jpeg",
  "galleryimages/image136.jpeg",
  "galleryimages/image137.jpeg",
  "galleryimages/image138.jpeg",
  "galleryimages/image139.jpeg",
  "galleryimages/image140.jpeg",
  "galleryimages/image141.jpeg",
  "galleryimages/image142.jpeg",
  "galleryimages/image143.jpeg",
  "galleryimages/image144.jpeg",
  "galleryimages/image145.jpeg",
  "galleryimages/image146.jpeg",
  "galleryimages/image147.jpeg",
  "galleryimages/image148.jpeg",
  "galleryimages/image149.jpeg",
  "galleryimages/image150.jpeg",
  "galleryimages/image151.jpeg",
  "galleryimages/image152.jpeg",
  "galleryimages/image153.jpeg",
  "galleryimages/image154.jpeg",
  "galleryimages/image155.jpeg",
  "galleryimages/image51.jpeg",
  "galleryimages/image52.jpeg",
  "galleryimages/image53.jpeg",
  "galleryimages/image54.jpeg",
  "galleryimages/image55.jpeg",
  "galleryimages/image56.jpeg",
  "galleryimages/image57.jpeg",
  "galleryimages/image58.jpeg",
  "galleryimages/image59.jpeg",
  "galleryimages/image60.jpeg",
  "galleryimages/image61.jpeg",
  "galleryimages/image62.jpeg",
  "galleryimages/image63.jpeg",
  "galleryimages/image64.jpeg",
  "galleryimages/image65.jpeg",
  "galleryimages/image66.jpeg",
  "galleryimages/image67.jpeg",
  "galleryimages/image68.jpeg",
  "galleryimages/image69.jpeg",
  "galleryimages/image70.jpeg",
  "galleryimages/image71.jpeg",
  "galleryimages/image72.jpeg",
  "galleryimages/image73.jpeg",
  "galleryimages/image74.jpeg",
  "galleryimages/image75.jpeg",
  "galleryimages/image76.jpeg",
  "galleryimages/image77.jpeg",
  "galleryimages/image78.jpeg",
  "galleryimages/image79.jpeg",
  "galleryimages/image80.jpeg",
  "galleryimages/image81.jpeg",
  "galleryimages/image82.jpeg",
  "galleryimages/image83.jpeg",
  "galleryimages/image84.jpeg",
  "galleryimages/image85.jpeg",
  "galleryimages/image86.jpeg",
  "galleryimages/image87.jpeg",
  "galleryimages/image88.jpeg",
  "galleryimages/image89.jpeg",
  "galleryimages/image90.jpeg",
  "galleryimages/image91.jpeg",
  "galleryimages/image92.jpeg",
  "galleryimages/image93.jpeg",
  "galleryimages/image.jpeg",
  "galleryimages/image2.jpeg",
  "galleryimages/image3.jpeg",
  "galleryimages/image4.jpeg",
  "galleryimages/image5.jpeg",
  "galleryimages/image6.jpeg",
  "galleryimages/image7.jpeg",
  "galleryimages/image8.jpeg",
  "galleryimages/image9.jpeg",
  "galleryimages/image10.jpeg",
  "galleryimages/image11.jpeg",
  "galleryimages/image12.jpeg",
  "galleryimages/image13.jpeg",
  "galleryimages/image14.jpeg",
  "galleryimages/image15.jpeg",
  "galleryimages/image16.jpeg",
  "galleryimages/image17.jpeg",
  "galleryimages/image18.jpeg",
  "galleryimages/image19.jpeg",
  "galleryimages/image20.jpeg",
  "galleryimages/image21.jpeg",
  "galleryimages/image22.jpeg",
  "galleryimages/image23.jpeg",
  "galleryimages/image24.jpeg",
  "galleryimages/image25.jpeg",
  "galleryimages/image26.jpeg",
  "galleryimages/image27.jpeg",
  "galleryimages/image28.jpeg",
  "galleryimages/image29.jpeg",
  "galleryimages/image30.jpeg",
  "galleryimages/image31.jpeg",
  "galleryimages/image32.jpeg",
  "galleryimages/image33.jpeg",
  "galleryimages/image34.jpeg",
  "galleryimages/image35.jpeg",
  "galleryimages/image36.jpeg",
  "galleryimages/image37.jpeg",
  "galleryimages/image38.jpeg",
  "galleryimages/image39.jpeg",
  "galleryimages/image40.jpeg",
  "galleryimages/image41.jpeg",
  "galleryimages/image42.jpeg",
  "galleryimages/image43.jpeg",
  "galleryimages/image44.jpeg",
  "galleryimages/image45.jpeg",
  "galleryimages/image46.jpeg",
  "galleryimages/image47.jpeg",
  "galleryimages/image48.jpeg",
  "galleryimages/image49.jpeg",
  "galleryimages/image50.jpeg",
  "galleryvideos/vide0.mp4",
  "galleryvideos/vide02.mp4",
  "galleryvideos/vide03.mp4",
  "galleryvideos/vide04.mp4",
  "galleryvideos/vide05.mp4",
  "galleryvideos/vide06.mp4",
  "galleryvideos/video06.mp4",
  "galleryvideos/video07.mp4",
  "galleryvideos/video08.mp4",
  "galleryvideos/videoset1.mp4",
  "galleryvideos/videoset2.mp4",
  "galleryvideos/videoset3.mp4",
  "galleryvideos/videoset4.mp4",
  "galleryvideos/videoset5.mp4",
  "galleryvideos/videoset6.mp4",
  "galleryvideos/videoset7.mp4",
  "galleryvideos/videoset8.mp4",
  "galleryvideos/videoset9.mp4",
  "galleryvideos/videoset10.mp4",
  "galleryvideos/videoset11.mp4",
  "galleryvideos/videoset12.mp4",
  "galleryvideos/videoset13.mp4",
  "galleryvideos/videoset14.mp4",
  "galleryvideos/videoset15.mp4",
  "galleryvideos/videoset16.mp4",
  "galleryvideos/videoset17.mp4",
  "galleryvideos/videoset18.mp4",
  "galleryvideos/videoset19.mp4",
  "galleryvideos/videoset20.mp4",
  "galleryvideos/videoset21.mp4",
  "galleryvideos/videoset22.mp4",
  "galleryvideos/videoset23.mp4",
  "galleryvideos/videoset24.mp4",
  "galleryvideos/videoset25.mp4",
  "galleryvideos/videoset26.mp4",
  "galleryvideos/videoset27.mp4",
  "galleryvideos/videoset28.mp4",
  "galleryvideos/videoset29.mp4",
  "galleryvideos/videoset30.mp4",
  "galleryvideos/videoset31.mp4",
  "galleryvideos/videoset32.mp4",
  "galleryvideos/videoset33.mp4",
  "galleryvideos/videoset34.mp4",
  "galleryvideos/videoset35.mp4",
  "galleryvideos/videoset36.mp4",
  "galleryvideos/videoset37.mp4",
  "galleryvideos/videoset38.mp4",
  "galleryvideos/videoset39.mp4",
  "galleryvideos/videoset40.mp4",
  "galleryvideos/videoset41.mp4",
  "galleryvideos/videoset42.mp4",
  "galleryvideos/videoset43.mp4",
  "galleryvideos/videoset44.mp4",
  "galleryvideos/videoset45.mp4",
  "galleryvideos/videoset46.mp4",
  "galleryvideos/videoset47.mp4",
  "galleryvideos/videoset48.mp4",
  "galleryvideos/videoset49.mp4",
  "galleryvideos/videoset50.mp4",
  "galleryvideos/videoset51.mp4"
];

// [file, name, category]  categories: glam | fun | classic | holiday
var SOLE_BACKDROPS = [
  ["backgrounds/bg1.jpg", "Autumn Wood Planks", "holiday"],
  ["backgrounds/bg2.jpg", "Blue Bokeh Flakes", "glam"],
  ["backgrounds/bg3.jpg", "Brushed White to Black", "classic"],
  ["backgrounds/bg4.jpg", "Center Stage", "fun"],
  ["backgrounds/bg5.jpg", "Champagne Sparkle", "glam"],
  ["backgrounds/bg6.jpg", "Chocolate & Cream Bokeh", "glam"],
  ["backgrounds/bg7.jpg", "Classic 3D", "classic"],
  ["backgrounds/bg8.jpg", "Dark Glimmer", "glam"],
  ["backgrounds/bg9.jpg", "Diamond Bokeh", "glam"],
  ["backgrounds/bg10.jpg", "Disco", "fun"],
  ["backgrounds/bg11.jpg", "Disco Wall", "fun"],
  ["backgrounds/bg12.jpg", "Fractured Mirror", "glam"],
  ["backgrounds/bg13.jpg", "Glowing Hearts", "holiday"],
  ["backgrounds/bg14.jpg", "Glow Up", "glam"],
  ["backgrounds/bg15.jpg", "Gold & White Marble", "classic"],
  ["backgrounds/bg16.jpg", "Grunge N' Roses", "classic"],
  ["backgrounds/bg17.jpg", "Holiday Bokeh Lights", "holiday"],
  ["backgrounds/bg18.jpg", "Black & White Marble (Two-Sided)", "classic"],
  ["backgrounds/bg19.jpg", "Mardi Gras Bokeh", "fun"],
  ["backgrounds/bg20.jpg", "Midnight Sparkle", "glam"],
  ["backgrounds/bg21.jpg", "Open Mic Night", "fun"],
  ["backgrounds/bg22.jpg", "Rudolph's Christmas Tree", "holiday"],
  ["backgrounds/bg23.jpg", "Skeetles", "fun"],
  ["backgrounds/bg24.jpg", "Slava Ukraini", "fun"],
  ["backgrounds/bg25.jpg", "The Amanda", "glam"],
  ["backgrounds/bg26.jpg", "Tropical Resort", "fun"],
  ["backgrounds/bg27.jpg", "Welcome to 2000 (Blue)", "holiday"],
  ["backgrounds/bg28.jpg", "Welcome to 2000 (Red)", "holiday"],
  ["backgrounds/bg29.jpg", "Woodland Christmas", "holiday"],
  ["backgrounds/bg30.jpg", "Own the Red Carpet", "fun"],
  ["backgrounds/bg31.jpg", "Totally Rockin' 80's", "fun"],
  ["backgrounds/bg32.jpg", "Cinnamon Stick", "classic"],
  ["backgrounds/bg33.jpg", "Earth Tone Portrait", "classic"],
  ["backgrounds/bg34.jpg", "Royal Bokeh", "glam"],
  ["backgrounds/bg35.jpg", "Pink & Purple Vibes", "fun"],
  ["backgrounds/bg36.jpg", "Hedge", "fun"],
  ["backgrounds/bg37.jpg", "Black Sparkle", "glam"],
  ["backgrounds/bg38.jpg", "Bokeh Bliss", "glam"],
  ["backgrounds/bg40.jpg", "Gold Silk", "glam"],
  ["backgrounds/bg41.jpg", "Hot Fiery Marble", "classic"],
  ["backgrounds/bg42.jpg", "Iridescent Silk", "glam"],
  ["backgrounds/bg43.jpg", "Luxury Rose Gold Glitter", "glam"],
  ["backgrounds/bg44.jpg", "Pixie Dust", "glam"],
  ["backgrounds/bg45.jpg", "Retro Pattern", "fun"],
  ["backgrounds/bg46.jpg", "Rose Gold Glitter Drip", "glam"],
  ["backgrounds/bg47.jpg", "Silver Bokeh", "glam"]
];

(function () {
  var grid = document.getElementById('galleryGrid');
  if (!grid) return;

  var mode = grid.getAttribute('data-gallery'); // "photos" or "backdrops"
  var BATCH = mode === 'backdrops' ? 60 : 36;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function monthLabel(d) { var p = d.split('-'); return MONTHS[+p[1] - 1] + ' ' + p[0]; }

  var all = [];
  var events = [];
  if (mode === 'backdrops') {
    all = SOLE_BACKDROPS.map(function (b) { return { src: b[0], name: b[1], cat: b[2], video: false }; });
  } else {
    SOLE_EVENTS.forEach(function (e) {
      var label = e.name + ' · ' + monthLabel(e.date);
      events.push({ slug: e.slug, label: label, count: e.photos + e.videos });
      var i;
      for (i = 1; i <= e.photos; i++) all.push({ src: 'galleryimages/events/' + e.slug + '/' + e.slug + '-' + pad(i, 3) + '.jpg', video: false, cat: 'photos', event: e.slug, eventName: e.name, eventLabel: label, n: i });
      for (i = 1; i <= e.videos; i++) all.push({ src: 'galleryvideos/events/' + e.slug + '/' + e.slug + '-clip-' + pad(i, 2) + '.mp4', video: true, cat: 'videos', event: e.slug, eventName: e.name, eventLabel: label, n: i });
    });
    events.push({ slug: 'more', label: 'More Sole Shots events', count: SOLE_PHOTOS.length });
    SOLE_PHOTOS.forEach(function (src, i) {
      var v = /\.mp4$/i.test(src);
      all.push({ src: src, video: v, cat: v ? 'videos' : 'photos', event: 'more', eventName: 'a Sole Shots event', eventLabel: 'More Sole Shots events', n: i + 1 });
    });
  }

  var state = { type: 'all', event: 'all' };
  var filtered = all.slice();
  var shown = 0;
  var countEl = document.getElementById('galleryCount');
  var moreBtn = document.getElementById('loadMore');
  var eventSel = document.getElementById('eventFilter');

  function altFor(item) {
    if (mode === 'backdrops') return item.name + ' photo booth backdrop by Sole Shots';
    return (item.video ? 'Photo booth video clip from ' : 'Guests at the Sole Shots photo booth, ') + item.eventName + (item.video ? '' : ', photo ' + item.n);
  }

  // Lazy-load video previews only when they scroll into view
  var vio = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        var v = en.target;
        v.src = v.getAttribute('data-src') + '#t=0.5';
        v.preload = 'metadata';
        vio.unobserve(v);
      }
    });
  }, { rootMargin: '200px' }) : null;

  function makeItem(item, i) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-item';
    btn.setAttribute('aria-label', 'Open ' + altFor(item));
    if (item.video) {
      var v = document.createElement('video');
      v.muted = true; v.playsInline = true; v.preload = 'none';
      v.setAttribute('data-src', item.src);
      v.setAttribute('aria-hidden', 'true');
      if (vio) vio.observe(v); else v.src = item.src + '#t=0.5';
      btn.appendChild(v);
      var p = document.createElement('span'); p.className = 'play'; btn.appendChild(p);
    } else {
      var img = document.createElement('img');
      img.src = item.src; img.alt = altFor(item);
      img.loading = 'lazy'; img.decoding = 'async';
      img.width = 600; img.height = 600;
      btn.appendChild(img);
    }
    if (mode !== 'backdrops' && state.event === 'all') {
      var tag = document.createElement('span');
      tag.className = 'event-tag';
      tag.textContent = item.eventLabel;
      btn.appendChild(tag);
    }
    btn.addEventListener('click', function () { openLB(i); });
    return btn;
  }

  function renderMore() {
    var frag = document.createDocumentFragment();
    var end = Math.min(shown + BATCH, filtered.length);
    for (var i = shown; i < end; i++) frag.appendChild(makeItem(filtered[i], i));
    grid.appendChild(frag);
    shown = end;
    if (moreBtn) moreBtn.hidden = shown >= filtered.length;
    if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + filtered.length;
  }

  function apply() {
    filtered = all.filter(function (x) {
      if (mode === 'backdrops') return state.type === 'all' || x.cat === state.type;
      return (state.type === 'all' || x.cat === state.type) && (state.event === 'all' || x.event === state.event);
    });
    grid.innerHTML = ''; shown = 0; renderMore();
    var t = document.getElementById('albumTitle');
    if (t) {
      var ev = events.filter(function (e) { return e.slug === state.event; })[0];
      t.textContent = ev ? ev.label : 'All events';
    }
  }

  document.querySelectorAll('.filter-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      state.type = b.getAttribute('data-filter');
      apply();
    });
  });

  function setEvent(slug, scroll) {
    if (slug !== 'all' && !events.some(function (e) { return e.slug === slug; })) slug = 'all';
    state.event = slug;
    if (eventSel) eventSel.value = slug;
    document.querySelectorAll('.album-link').forEach(function (a) {
      a.setAttribute('aria-current', a.getAttribute('data-event') === slug ? 'true' : 'false');
    });
    apply();
    if (scroll) document.getElementById('gallery').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (eventSel && mode !== 'backdrops') {
    eventSel.innerHTML = '<option value="all">All events (' + all.length + ')</option>' + events.map(function (e) {
      return '<option value="' + e.slug + '">' + e.label.replace(/&/g, '&amp;').replace(/</g, '&lt;') + ' (' + e.count + ')</option>';
    }).join('');
    eventSel.addEventListener('change', function () {
      setEvent(eventSel.value, false);
      try { history.replaceState(null, '', eventSel.value === 'all' ? location.pathname : '#' + eventSel.value); } catch (e) {}
    });
  }
  document.querySelectorAll('.album-link').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var slug = a.getAttribute('data-event');
      setEvent(slug, true);
      try { history.replaceState(null, '', '#' + slug); } catch (er) {}
    });
  });
  if (moreBtn) moreBtn.addEventListener('click', renderMore);

  // ---------- Lightbox ----------
  var lb = document.getElementById('lightbox');
  var media = lb.querySelector('.lightbox-media');
  var counter = lb.querySelector('.lb-counter');
  var cur = 0, lastFocus = null;

  function show(i) {
    cur = (i + filtered.length) % filtered.length;
    var item = filtered[cur];
    media.innerHTML = '';
    if (item.video) {
      var v = document.createElement('video');
      v.src = item.src; v.controls = true; v.autoplay = true; v.playsInline = true; v.loop = true; v.muted = true;
      media.appendChild(v);
    } else {
      var img = document.createElement('img');
      img.src = item.src; img.alt = altFor(item);
      media.appendChild(img);
    }
    var label = mode === 'backdrops' ? item.name : item.eventLabel;
    counter.textContent = (label ? label + ' · ' : '') + (cur + 1) + ' / ' + filtered.length;
  }
  function openLB(i) {
    lastFocus = document.activeElement;
    lb.classList.add('open'); document.body.style.overflow = 'hidden';
    show(i); lb.querySelector('.lb-close').focus();
  }
  function closeLB() {
    lb.classList.remove('open'); document.body.style.overflow = '';
    media.innerHTML = '';
    if (lastFocus) lastFocus.focus();
  }
  lb.querySelector('.lb-close').addEventListener('click', closeLB);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  var tx = null;
  lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (tx === null) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });

  var start = (location.hash || '').replace('#', '');
  if (mode !== 'backdrops' && start) setEvent(start, false); else apply();
})();
