(function () {
  var data = window.ALT_SHOTS || { shots: [] };
  var root = document.getElementById('shots');
  var jump = document.getElementById('jump');
  var PALETTE = ['#ffe600', '#4dd9ff', '#c58bff', '#ff9a5c', '#7dffa8', '#ff7aa8', '#9db4ff', '#e8c07a', '#5fe0c4', '#ff6b6b', '#b8e05a', '#d0d0d8'];
  var STATUS = { pick: 'Pick', alt: 'Alternative', rejected: 'Rejected', refused: 'Refused by the model' };
  var view = { model: 'all', level: 'alt' };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function fmtSize(bytes) {
    return bytes ? (bytes / 1048576).toFixed(1) + ' MB' : '';
  }

  // models in first-seen order, each with a colour
  var models = [];
  data.shots.forEach(function (s) {
    (s.takes || []).forEach(function (t) { if (models.indexOf(t.model) < 0) models.push(t.model); });
  });
  function colour(model) { return PALETTE[models.indexOf(model) % PALETTE.length]; }

  function link(href, text, cls, download) {
    var a = el('a', cls, text);
    a.href = href;
    if (download) a.setAttribute('download', href.split('/').pop());
    else { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }

  function renderAssets(take) {
    var d = document.createElement('details');
    d.appendChild(el('summary', null, 'Reference assets (' + take.assets.length + ')'));
    var grid = el('div', 'assets');
    take.assets.forEach(function (a) {
      var fig = el('figure');
      var imgLink = link(a.file, null, null, false);
      var img = document.createElement('img');
      img.src = a.file;
      img.alt = a.role;
      img.loading = 'lazy';
      imgLink.appendChild(img);
      fig.appendChild(imgLink);
      var cap = el('figcaption');
      cap.appendChild(el('strong', null, a.role));
      if (a.note) cap.appendChild(el('span', null, a.note));
      var row = el('span', 'asset-links');
      row.appendChild(link(a.file, 'Download image', null, true));
      if (a.platePromptFile) row.appendChild(link(a.platePromptFile, 'Image prompt', null, false));
      cap.appendChild(row);
      fig.appendChild(cap);
      grid.appendChild(fig);
    });
    d.appendChild(grid);
    return d;
  }

  function renderTake(take) {
    var box = el('article', 'take ' + take.status);
    box.dataset.model = take.model;
    box.dataset.status = take.status;
    box.style.setProperty('--model', colour(take.model));

    if (take.file) {
      var v = document.createElement('video');
      v.controls = true;
      v.preload = 'none';
      v.playsInline = true;
      v.poster = take.poster;
      v.src = take.file;
      box.appendChild(v);
    } else {
      box.appendChild(el('div', 'no-video', 'No clip from this model'));
    }

    var head = el('div', 'take-head');
    head.appendChild(el('span', 'model', take.model));
    head.appendChild(el('span', 'take-name', 'take ' + take.take));
    head.appendChild(el('span', 'status ' + take.status, STATUS[take.status]));
    box.appendChild(head);

    if (take.file) {
      box.appendChild(el('div', 'meta', [take.seconds + ' s', take.res, take.fps + ' fps', fmtSize(take.bytes)].join(' · ')));
      box.appendChild(el('div', 'meta', take.route));
    }
    if (take.cost) box.appendChild(el('div', 'meta', 'Cost: ' + take.cost));
    if (take.settings) box.appendChild(el('div', 'meta', take.settings));
    box.appendChild(el('p', 'review', take.review));

    if (take.file) {
      var row = el('div', 'take-row');
      row.appendChild(link(take.file, 'Download MP4', 'dl', true));
      if (take.original) row.appendChild(link(take.original.file, take.original.label + ' (' + fmtSize(take.original.bytes) + ')', 'dl2', true));
      box.appendChild(row);
    }

    if (take.prompt) {
      var d = document.createElement('details');
      d.appendChild(el('summary', null, 'Prompt'));
      d.appendChild(el('pre', null, take.prompt));
      d.appendChild(link(take.promptFile, 'Open as a text file', 'small-link', false));
      box.appendChild(d);
    }
    if (take.assets && take.assets.length) box.appendChild(renderAssets(take));
    return box;
  }

  function renderGroup(name, takes) {
    var wrap = el('div', 'group');
    var bar = el('div', 'group-bar');
    bar.appendChild(el('h3', null, name || 'Takes'));
    var count = el('span', 'count');
    bar.appendChild(count);
    var play = el('button', 'play-all', 'Play these together');
    play.type = 'button';
    play.addEventListener('click', function () {
      var vids = [].slice.call(wrap.querySelectorAll('.take:not([hidden]) video'));
      document.querySelectorAll('video').forEach(function (o) { if (vids.indexOf(o) < 0) o.pause(); });
      vids.forEach(function (o) { o.muted = true; o.currentTime = 0; var p = o.play(); if (p && p.catch) p.catch(function () {}); });
    });
    bar.appendChild(play);
    wrap.appendChild(bar);
    var grid = el('div', 'takes');
    takes.forEach(function (t) { grid.appendChild(renderTake(t)); });
    wrap.appendChild(grid);
    wrap.appendChild(el('p', 'empty', 'No takes match the filter here.'));
    return wrap;
  }

  function renderShot(shot) {
    var card = el('section', 'shot');
    card.id = shot.id;
    var head = el('div', 'shot-head');
    head.appendChild(el('span', 'id', shot.id));
    head.appendChild(el('h2', null, shot.title));
    head.appendChild(el('span', 'tc', shot.comment ? (shot.timecode + '  ·  note #' + shot.comment) : (shot.origin || '')));
    card.appendChild(head);

    var info = el('div', 'shot-info');
    var left = el('div');
    var q = el('blockquote', 'note', shot.note);
    q.appendChild(el('cite', null, shot.comment ? ('Frame.io note #' + shot.comment + ' at ' + shot.timecode) : (shot.cite || '')));
    left.appendChild(q);
    left.appendChild(el('p', 'label', 'On the timeline now'));
    left.appendChild(el('p', null, shot.timeline));
    left.appendChild(el('p', 'label', 'What the insert shows'));
    left.appendChild(el('p', null, shot.plan));
    (shot.flags || []).forEach(function (f) { left.appendChild(el('p', 'flag', f)); });
    info.appendChild(left);

    var right = el('div');
    if (shot.refs && shot.refs.length) {
      right.appendChild(el('p', 'label', 'From the real footage'));
      var grid = el('div', 'refs');
      shot.refs.forEach(function (r) {
        var fig = el('figure');
        var a = link(r.src, null, null, false);
        var img = document.createElement('img');
        img.src = r.src;
        img.alt = r.cap || '';
        img.loading = 'lazy';
        a.appendChild(img);
        fig.appendChild(a);
        if (r.cap) fig.appendChild(el('figcaption', null, r.cap));
        grid.appendChild(fig);
      });
      right.appendChild(grid);
    }
    info.appendChild(right);
    card.appendChild(info);

    if (shot.splice) {
      var sp = el('div', 'splice');
      sp.appendChild(el('p', 'label', 'Example splice: how the inserts cut in'));
      var sv = document.createElement('video');
      sv.controls = true;
      sv.preload = 'none';
      sv.playsInline = true;
      sv.poster = shot.splice.poster;
      sv.src = shot.splice.file;
      sp.appendChild(sv);
      if (shot.splice.cap) sp.appendChild(el('p', 'splice-cap', shot.splice.cap));
      var bits = [];
      if (shot.splice.range) bits.push('Cut ' + shot.splice.range);
      bits.push(shot.splice.seconds + ' s', shot.splice.res, fmtSize(shot.splice.bytes));
      sp.appendChild(el('div', 'meta', bits.join(' \u00b7 ')));
      var srow = el('div', 'splice-row');
      srow.appendChild(link(shot.splice.file, 'Download MP4', 'dl', true));
      sp.appendChild(srow);
      card.appendChild(sp);
    }

    var takes = shot.takes || [];
    if (!takes.length) {
      card.appendChild(el('div', 'no-clip', 'No clip yet for this shot.'));
      return card;
    }
    var names = [];
    takes.forEach(function (t) { if (names.indexOf(t.variant) < 0) names.push(t.variant); });
    names.forEach(function (n) {
      card.appendChild(renderGroup(n, takes.filter(function (t) { return t.variant === n; })));
    });
    return card;
  }

  function apply() {
    var shown = 0;
    document.querySelectorAll('.take').forEach(function (t) {
      var okModel = view.model === 'all' || t.dataset.model === view.model;
      var s = t.dataset.status;
      var okLevel = view.level === 'all' || s === 'pick' || (view.level === 'alt' && (s === 'alt' || s === 'refused'));
      t.hidden = !(okModel && okLevel);
      if (!t.hidden) shown += 1; else { var v = t.querySelector('video'); if (v) v.pause(); }
    });
    document.querySelectorAll('.group').forEach(function (g) {
      var n = g.querySelectorAll('.take:not([hidden])').length;
      var all = g.querySelectorAll('.take').length;
      g.querySelector('.count').textContent = n === all ? n + (n === 1 ? ' take' : ' takes') : n + ' of ' + all + ' takes shown';
      g.classList.toggle('none', n === 0);
    });
    document.getElementById('shown').textContent = shown + ' shown';
    document.querySelectorAll('#filters button').forEach(function (b) {
      var on = (b.dataset.model !== undefined && b.dataset.model === view.model) || (b.dataset.level !== undefined && b.dataset.level === view.level);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function chip(text, key, value, swatch) {
    var b = el('button', 'chip');
    b.type = 'button';
    if (swatch) { var s = el('span', 'swatch'); s.style.background = swatch; b.appendChild(s); }
    b.appendChild(document.createTextNode(text));
    b.dataset[key] = value;
    b.addEventListener('click', function () { view[key] = value; apply(); });
    return b;
  }

  var picks = 0;
  var total = 0;
  data.shots.forEach(function (shot) {
    root.appendChild(renderShot(shot));
    var takes = shot.takes || [];
    total += takes.length;
    picks += takes.filter(function (t) { return t.status === 'pick'; }).length;
    var a = el('a');
    a.href = '#' + shot.id;
    a.appendChild(el('span', 'dot ' + (takes.length ? 'ready' : '')));
    a.appendChild(document.createTextNode(shot.id + ' ' + shot.title));
    jump.appendChild(a);
  });

  var filters = document.getElementById('filters');
  var g1 = el('div', 'filter-set');
  g1.appendChild(el('span', 'filter-label', 'Model'));
  g1.appendChild(chip('All models', 'model', 'all'));
  models.forEach(function (m) { g1.appendChild(chip(m, 'model', m, colour(m))); });
  filters.appendChild(g1);
  var g2 = el('div', 'filter-set');
  g2.appendChild(el('span', 'filter-label', 'Show'));
  g2.appendChild(chip('Picks only', 'level', 'pick'));
  g2.appendChild(chip('Picks and alternatives', 'level', 'alt'));
  g2.appendChild(chip('Everything, with rejected takes', 'level', 'all'));
  var shown = el('span', 'count');
  shown.id = 'shown';
  g2.appendChild(shown);
  filters.appendChild(g2);

  // which generators the picks come from, most picks first
  var pickCount = {};
  data.shots.forEach(function (s) {
    (s.takes || []).forEach(function (t) { if (t.status === 'pick') pickCount[t.model] = (pickCount[t.model] || 0) + 1; });
  });
  var pickModels = Object.keys(pickCount).sort(function (a, b) { return pickCount[b] - pickCount[a]; })
    .map(function (m) { return m + ' ' + pickCount[m]; }).join(', ');

  var stats = document.getElementById('stats');
  [['Alt shots', data.shots.length], ['Takes', total], ['Picks', picks], ['Picks by generator', pickModels || 'none yet'], ['Generators tried', models.join(', ') || 'none yet']].forEach(function (pair) {
    var d = el('div');
    d.appendChild(el('dt', null, pair[0]));
    d.appendChild(el('dd', null, String(pair[1])));
    stats.appendChild(d);
  });
  // call out the shot that was run through the most generators
  var best = null;
  data.shots.forEach(function (shot) {
    var ms = [];
    (shot.takes || []).forEach(function (t) { if (ms.indexOf(t.model) < 0) ms.push(t.model); });
    if (!best || ms.length > best.n) best = { shot: shot, n: ms.length };
  });
  var test = document.getElementById('model-test');
  if (best && best.n > 1 && test) {
    test.hidden = false;
    test.appendChild(el('strong', null, 'Generator test: '));
    test.appendChild(document.createTextNode('one shot run through ' + best.n + ' video generators with the same start frame and prompt. '));
    var jumpTo = el('a', null, 'See ' + best.shot.id + ' ' + best.shot.title);
    jumpTo.href = '#' + best.shot.id;
    test.appendChild(jumpTo);
  }
  document.getElementById('updated').textContent = 'Updated ' + (data.updated || '');
  apply();
})();
