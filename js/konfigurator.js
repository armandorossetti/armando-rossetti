{
  var AR = window.AR, S = window.ARSuit;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // menu na mobilu
  var mb = $('menuBtn'), nav = $('nav');
  mb.addEventListener('click', function () { mb.setAttribute('aria-expanded', nav.classList.toggle('open')); });

  /* ---------- volby ---------- */
  var TIE = [['Modrá', '#24407a'], ['Bordó', '#8d1f2e'], ['Zlatá', '#c9973f'], ['Černá', '#111111'], ['Stříbrná', '#aeb3bd'], ['Lahvově zelená', '#24503a']];
  var SQUARE = [['Bílý', '#f4efe4'], ['Zlatý', '#d9b25f'], ['Bordó', '#8d1f2e'], ['Modrý', '#3a5fa5']];
  var SHIRT = [['Bílá', '#ffffff'], ['Světle modrá', '#d6e3f2'], ['Krémová', '#efe6d2'], ['Růžová', '#f1d9dc'], ['Černá', '#17171a']];
  var LINING = [['Bordó', '#7a1f2b'], ['Zlatá', '#c9973f'], ['Námořnická', '#1c2a4d'], ['Šedá', '#8a8d93'], ['Černá', '#111111'], ['Smaragdová', '#1f5a46']];
  var SIZES = [46, 48, 50, 52, 54, 56, 58, 60];

  var STEPS = [
    { id: 'model', name: 'Model', title: 'Střih a padnutí', sub: 'Vyberte typ obleku a jak má padnout.', groups: [
      { key: 'type', label: 'Střih', kind: 'thumbs', opts: [{ v: 'sb', n: 'Jednořadový' }, { v: 'db', n: 'Dvouřadový' }, { v: 'vest', n: 'Tříkusový (s vestou)' }, { v: 'tux', n: 'Smoking' }] },
      { key: 'fit', label: 'Padnutí', kind: 'thumbs', opts: [{ v: 'slim', n: 'Slim' }, { v: 'regular', n: 'Klasický' }, { v: 'classic', n: 'Volný' }] }
    ] },
    { id: 'fabric', name: 'Látka', title: 'Barva a vzor látky', sub: 'Lupa v náhledu ukazuje látku zblízka.', groups: [
      { key: 'fabric', label: 'Barva', kind: 'swatches', opts: AR.fabrics.map(function (f) { return { v: f.id, n: f.name, c: f.color }; }) },
      { key: 'pattern', label: 'Vzor', kind: 'swatches', opts: AR.patterns.map(function (p) { return { v: p.id, n: p.name }; }) }
    ] },
    { id: 'jacket', name: 'Sako', title: 'Detaily saka', sub: 'Klopy, zapínání, kapsy a rozparky. Rozparky uvidíte v pohledu zezadu.', groups: [
      { key: 'closure', label: 'Zapínání', kind: 'chips', opts: [{ v: '1', n: '1 knoflík' }, { v: '2', n: '2 knoflíky' }, { v: '3', n: '3 knoflíky' }], off: function (s) { return s.type === 'db' ? 'Dvouřadové sako má 6 knoflíků.' : ''; } },
      { key: 'lapel', label: 'Klopy', kind: 'thumbs', opts: [{ v: 'notch', n: 'Zářezové' }, { v: 'peak', n: 'Špičaté' }, { v: 'shawl', n: 'Šálové' }] },
      { key: 'lapelW', label: 'Šířka klop', kind: 'chips', opts: [{ v: 'narrow', n: 'Úzké' }, { v: 'std', n: 'Klasické' }, { v: 'wide', n: 'Široké' }] },
      { key: 'pockets', label: 'Kapsy', kind: 'thumbs', opts: [{ v: 'flap', n: 'S patkou' }, { v: 'jetted', n: 'Paspulované' }, { v: 'patch', n: 'Nášivné' }] },
      { key: 'vents', label: 'Rozparky', kind: 'thumbs', back: true, opts: [{ v: 'none', n: 'Bez rozparku' }, { v: 'one', n: 'Jeden' }, { v: 'two', n: 'Dva boční' }] },
      { key: 'buttons', label: 'Knoflíky', kind: 'tiles', opts: [{ v: 'horn', n: 'Tmavá rohovina', c: '#2a211c' }, { v: 'light', n: 'Světlá rohovina', c: '#cbb79a' }, { v: 'metal', n: 'Zlaté kovové', c: '#c9973f' }, { v: 'fabric', n: 'Potažené látkou' }] },
      { key: 'lining', label: 'Podšívka', kind: 'tiles', opts: LINING.map(function (l) { return { v: l[1], n: l[0], c: l[1] }; }) },
      { key: 'monogram', label: 'Monogram do podšívky', kind: 'text', ph: 'např. A. R.', max: 6, hint: 'Iniciály vyšijeme do vnitřní kapsy. Nechte prázdné, pokud monogram nechcete.' }
    ] },
    { id: 'trousers', name: 'Kalhoty', title: 'Kalhoty a vesta', sub: '', groups: [
      { key: 'pleats', label: 'Záševky', kind: 'chips', opts: [{ v: 'none', n: 'Bez záševků' }, { v: 'one', n: 'Se záševkem' }] },
      { key: 'cuffs', label: 'Manžety nohavic', kind: 'chips', opts: [{ v: false, n: 'Bez manžet' }, { v: true, n: 'S manžetou' }] },
      { key: 'vest', label: 'Vesta', kind: 'chips', opts: [{ v: false, n: 'Bez vesty' }, { v: true, n: 'S vestou' }], off: function (s) { return s.type === 'vest' ? 'Tříkusový oblek má vestu vždy.' : ''; } }
    ] },
    { id: 'acc', name: 'Doplňky', title: 'Košile a doplňky', sub: 'Doplňky celý outfit dotvoří. Všechny vám připravíme v showroomu.', groups: [
      { key: 'shirt', label: 'Košile', kind: 'tiles', opts: SHIRT.map(function (x) { return { v: x[1], n: x[0], c: x[1] }; }) },
      { key: 'neck', label: 'Ke krku', kind: 'chips', opts: [{ v: 'tie', n: 'Kravata' }, { v: 'bow', n: 'Motýlek' }, { v: 'none', n: 'Bez' }] },
      { key: 'tieColor', label: 'Barva kravaty / motýlku', kind: 'tiles', opts: TIE.map(function (x) { return { v: x[1], n: x[0], c: x[1] }; }), off: function (s) { return s.neck === 'none' ? 'Bez kravaty a motýlku.' : ''; } },
      { key: 'tiePattern', label: 'Vzor kravaty', kind: 'chips', opts: [{ v: 'plain', n: 'Jednobarevná' }, { v: 'dots', n: 'Puntík' }, { v: 'stripe', n: 'Proužek' }], off: function (s) { return s.neck !== 'tie' ? 'Jen u kravaty.' : ''; } },
      { key: 'squareC', label: 'Kapesníček', kind: 'tiles', opts: [{ v: 'none', n: 'Bez kapesníčku' }].concat(SQUARE.map(function (x) { return { v: x[1], n: x[0], c: x[1] }; })) },
      { key: 'belt', label: 'Pásek', kind: 'tiles', opts: [{ v: 'none', n: 'Bez pásku' }, { v: 'black', n: 'Černý', c: '#111111' }, { v: 'brown', n: 'Hnědý', c: '#5a3a22' }] },
      { key: 'shoes', label: 'Boty', kind: 'tiles', opts: [{ v: '#0d0d0f', n: 'Černé', c: '#0d0d0f' }, { v: '#5a3a22', n: 'Hnědé', c: '#5a3a22' }, { v: '#4a1a1f', n: 'Vínové', c: '#4a1a1f' }] },
      { key: 'watch', label: 'Hodinky', kind: 'tiles', opts: [{ v: 'none', n: 'Bez hodinek' }, { v: 'gold', n: 'Zlaté', c: '#d4a64a' }, { v: 'silver', n: 'Stříbrné', c: '#c4c8d0' }] }
    ] },
    { id: 'size', name: 'Velikost', title: 'Velikost', sub: 'Orientační velikost stačí. Přesné míry vezmeme při zkoušce.', groups: [
      { key: 'measure', label: 'Míry', kind: 'chips', opts: [{ v: false, n: 'Znám svou velikost' }, { v: true, n: 'Změřte mě v showroomu' }] },
      { key: 'size', label: 'Velikost saka', kind: 'chips', opts: SIZES.map(function (n) { return { v: n, n: String(n) }; }), off: function (s) { return s.measure ? 'Velikost určíme při měření.' : ''; } },
      { key: 'sizeT', label: 'Velikost kalhot', kind: 'chips', opts: SIZES.map(function (n) { return { v: n, n: String(n) }; }), off: function (s) { return s.measure ? 'Velikost určíme při měření.' : ''; } },
      { key: 'height', label: 'Výška postavy (cm)', kind: 'text', ph: 'např. 182', max: 3, num: true, hint: 'Nepovinné. Pomůže nám s délkou saka a nohavic.' }
    ] },
    { id: 'send', name: 'Poptávka', title: 'Shrnutí a poptávka', sub: 'Zkontrolujte návrh a pošlete nám ho. Ozveme se vám a domluvíme zkoušku.', groups: [] }
  ];

  var BASE = { brand: 0, type: 'sb', fit: 'regular', fabric: 'navy', pattern: 'plain', closure: '2', lapel: 'notch', lapelW: 'std', pockets: 'flap', vents: 'two', buttons: 'horn', lining: '#7a1f2b', monogram: '', pleats: 'none', cuffs: false, vest: false, shirt: '#ffffff', neck: 'tie', tieColor: '#24407a', tiePattern: 'plain', squareC: '#f4efe4', belt: 'none', shoes: '#0d0d0f', watch: 'none', measure: false, size: 50, sizeT: 50, height: '' };
  var KEY = 'ar-navrh-v1';
  var st, view = 'front', step = 0, hist = [], fut = [], contact = { name: '', email: '', phone: '', date: '', msg: '' };

  function load() {
    try { var j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j && j.st) { contact = Object.assign(contact, j.contact || {}); return Object.assign({}, BASE, j.st, { brand: 0 }); } } catch (e) {}
    return Object.assign({}, BASE);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ st: st, contact: contact })); } catch (e) {} }

  function fromPreset(p) {
    var c = p.cfg, o = Object.assign({}, BASE, {
      fabric: c.fabric, pattern: c.pattern, fit: c.cut, lapel: c.lapel, lapelW: c.lapelW, pockets: c.pockets, vents: c.vents,
      neck: c.neck, tieColor: c.tieColor || BASE.tieColor, tiePattern: c.tiePattern || 'plain', shirt: c.shirt, shoes: c.shoes,
      squareC: c.square ? (c.squareColor || '#f4efe4') : 'none', cuffs: !!c.cuffs, pleats: c.pleats || 'none'
    });
    o.type = c.closure === 'db' ? 'db' : (p.id === 'roma' ? 'tux' : 'sb');
    o.closure = c.closure === 'db' ? '2' : c.closure;
    o.size = st ? st.size : 50; o.sizeT = st ? st.sizeT : 50; o.measure = st ? st.measure : false; o.height = st ? st.height : '';
    return o;
  }

  function suitOf(s) {
    var o = Object.assign({}, s);
    o.color = AR.fabricColor(s.fabric);
    o.cut = s.fit;
    o.closure = s.type === 'db' ? 'db' : s.closure;
    o.vest = s.vest || s.type === 'vest';
    o.tux = s.type === 'tux';
    o.square = s.squareC !== 'none'; o.squareColor = s.squareC;
    o.watch = s.watch !== 'none'; o.watchColor = s.watch === 'silver' ? '#c4c8d0' : '#d4a64a';
    return o;
  }

  /* ---------- popisky ---------- */
  function optName(key, v) {
    for (var i = 0; i < STEPS.length; i++) for (var j = 0; j < STEPS[i].groups.length; j++) {
      var g = STEPS[i].groups[j]; if (g.key !== key || !g.opts) continue;
      for (var k = 0; k < g.opts.length; k++) if (g.opts[k].v === v) return g.opts[k].n;
    }
    return String(v);
  }
  function rows() {
    var s = st, sz = s.measure ? 'Změřit v showroomu' : 'sako ' + s.size + ', kalhoty ' + s.sizeT;
    var neck = s.neck === 'none' ? 'Bez kravaty' : optName('neck', s.neck) + ' (' + optName('tieColor', s.tieColor).toLowerCase() + (s.neck === 'tie' && s.tiePattern !== 'plain' ? ', ' + optName('tiePattern', s.tiePattern).toLowerCase() : '') + ')';
    return [
      ['Oblek', [
        ['Značka', AR.brands[s.brand]], ['Střih', optName('type', s.type)], ['Padnutí', optName('fit', s.fit)],
        ['Látka', optName('fabric', s.fabric)], ['Vzor', optName('pattern', s.pattern)]]],
      ['Sako', [
        ['Zapínání', s.type === 'db' ? 'Dvouřadové, 6 knoflíků' : optName('closure', s.closure)], ['Klopy', optName('lapel', s.lapel) + ', ' + optName('lapelW', s.lapelW).toLowerCase()],
        ['Kapsy', optName('pockets', s.pockets)], ['Rozparky', optName('vents', s.vents)], ['Knoflíky', optName('buttons', s.buttons)],
        ['Podšívka', optName('lining', s.lining)], ['Monogram', s.monogram ? s.monogram : 'Bez monogramu']]],
      ['Kalhoty a vesta', [
        ['Záševky', optName('pleats', s.pleats)], ['Manžety', optName('cuffs', s.cuffs)], ['Vesta', (s.vest || s.type === 'vest') ? 'S vestou' : 'Bez vesty']]],
      ['Košile a doplňky', [
        ['Košile', optName('shirt', s.shirt)], ['Ke krku', neck], ['Kapesníček', optName('squareC', s.squareC)],
        ['Pásek', optName('belt', s.belt)], ['Boty', optName('shoes', s.shoes)], ['Hodinky', optName('watch', s.watch)]]],
      ['Velikost', [['Velikost', sz], ['Výška', s.height ? s.height + ' cm' : 'Neuvedena']]]
    ];
  }
  function text() {
    var t = 'Dobrý den,\n\nzajímám se o oblek v tomto provedení:\n';
    rows().forEach(function (sec) { t += '\n' + sec[0].toUpperCase() + '\n'; sec[1].forEach(function (r) { t += r[0] + ': ' + r[1] + '\n'; }); });
    t += '\nKONTAKT\nJméno: ' + contact.name + '\nE-mail: ' + contact.email + '\nTelefon: ' + (contact.phone || '–') + '\nPreferovaný termín návštěvy: ' + (contact.date || 'kdykoli') + '\n';
    if (contact.msg) t += '\nPoznámka: ' + contact.msg + '\n';
    return t + '\nProsím o kontaktování.\n';
  }

  /* ---------- vykreslení ---------- */
  function drawStage() {
    var sx = suitOf(st);
    $('figure').innerHTML = S.render(sx, { view: view, label: 'Náhled vašeho obleku' });
    var f = optName('fabric', st.fabric), p = optName('pattern', st.pattern);
    $('loupe').innerHTML = S.swatch(sx.color, st.pattern);
    $('loupe').dataset.name = f;
    $('tTitle').textContent = AR.brands[st.brand] + ' – ' + optName('type', st.type).toLowerCase();
    $('tSub').textContent = f + (st.pattern !== 'plain' ? ', ' + p.toLowerCase() : '');
    var r = rows();
    var key = [r[0][1][2], r[1][1][1], r[1][1][0], r[3][1][1], r[4][1][0], r[3][1][4]];
    $('tList').innerHTML = key.map(function (x) { return '<li>' + esc(x[0]) + '<b>' + esc(x[1]) + '</b></li>'; }).join('');
    document.querySelectorAll('.seg button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.view === view); });
    $('undo').disabled = !hist.length; $('redo').disabled = !fut.length;
    var pid = '';
    AR.presets.forEach(function (p) { var o = fromPreset(p); if (['fabric', 'pattern', 'type', 'lapel', 'pockets', 'neck'].every(function (k) { return o[k] === st[k]; })) pid = p.id; });
    document.querySelectorAll('.preset').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.id === pid); });
  }

  function thumb(g, o) {
    var t = Object.assign({}, st); t[g.key] = o.v;
    if (g.key === 'type' && o.v === 'tux') { t.lapel = 'shawl'; t.neck = 'bow'; }
    var VB = { lapel: '100 70 200 190', pockets: '80 250 240 140', vents: '70 290 260 150' };
    return S.render(suitOf(t), { view: g.back ? 'back' : 'front', vb: VB[g.key], label: o.n });
  }

  function groupHTML(g) {
    var off = g.off ? g.off(st) : '';
    var cur = st[g.key];
    var head = '<div class="group-head"><h3>' + g.label + '</h3><span>' + (g.kind === 'text' ? '' : esc(off || optName(g.key, cur))) + '</span></div>';
    if (g.kind === 'text') {
      return '<div class="group">' + head + '<div class="field"><input id="f-' + g.key + '" data-key="' + g.key + '" ' + (g.num ? 'inputmode="numeric" ' : '') + 'maxlength="' + g.max + '" placeholder="' + esc(g.ph) + '" value="' + esc(cur) + '"></div>' + (g.hint ? '<p class="hint">' + g.hint + '</p>' : '') + '</div>';
    }
    var cls = g.kind === 'chips' ? 'chips' : g.kind === 'swatches' ? 'sws' : g.kind === 'thumbs' ? 'thumbs' : '';
    var color = AR.fabricColor(st.fabric);
    var items = g.opts.map(function (o, i) {
      var inner;
      if (g.kind === 'swatches') inner = S.swatch(o.c || color, g.key === 'pattern' ? o.v : st.pattern) + '<span>' + esc(o.n) + '</span>';
      else if (g.kind === 'thumbs') inner = '<div class="th">' + thumb(g, o) + '</div><span>' + esc(o.n) + '</span>';
      else inner = '<span>' + (o.c ? '<i class="dot" style="background:' + o.c + '"></i>' : '') + esc(o.n) + '</span>' + (o.d ? '<small>' + esc(o.d) + '</small>' : '');
      return '<button type="button" class="opt" data-key="' + g.key + '" data-i="' + i + '" aria-pressed="' + (o.v === cur && !off) + '"' + (off ? ' disabled' : '') + '>' + inner + '</button>';
    }).join('');
    return '<div class="group">' + head + '<div class="opts ' + cls + '" data-n="' + g.opts.length + '" role="group" aria-label="' + esc(g.label) + '">' + items + '</div></div>';
  }

  function sendHTML() {
    var tbl = rows().map(function (sec) {
      return '<tr class="sec"><th colspan="2">' + sec[0] + '</th></tr>' + sec[1].map(function (r) { return '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('');
    }).join('');
    var f = function (id, label, type, req, wide) {
      var v = contact[id];
      return '<div class="field' + (wide ? ' wide' : '') + '"><label for="c-' + id + '">' + label + (req ? ' *' : '') + '</label>' +
        (type === 'textarea' ? '<textarea id="c-' + id + '" data-c="' + id + '">' + esc(v) + '</textarea>' : '<input id="c-' + id + '" data-c="' + id + '" type="' + type + '" value="' + esc(v) + '"' + (req ? ' required' : '') + '>') +
        '<span class="err" id="e-' + id + '"></span></div>';
    };
    return '<div class="group"><table class="summary">' + tbl + '</table></div>' +
      '<form class="group" id="orderForm" novalidate><div class="group-head"><h3>Vaše kontaktní údaje</h3></div><div class="form-grid">' +
      f('name', 'Jméno a příjmení', 'text', true) + f('email', 'E-mail', 'email', true) + f('phone', 'Telefon', 'tel') + f('date', 'Kdy byste přišli do showroomu', 'date') + f('msg', 'Poznámka', 'textarea', false, true) +
      '</div><div class="actions"><button type="submit" class="btn">Odeslat poptávku e-mailem</button><button type="button" class="btn ghost" id="copy">Zkopírovat návrh</button><button type="button" class="btn ghost" id="print">Vytisknout návrh</button></div>' +
      '<div id="sentBox"></div><p class="note">Návrh je ilustrační. Konkrétní látky, velikosti a ceny upřesníme v showroomu. Poptávka se otevře ve vašem e-mailu, odkud ji odešlete na armandorossetti@seznam.cz.</p></form>';
  }

  function drawSteps() {
    $('stepnav').innerHTML = STEPS.map(function (s, i) {
      return '<button type="button" data-step="' + i + '"' + (i === step ? ' aria-current="step"' : '') + (i < step ? ' class="done"' : '') + '><i>' + (i < step ? '✓' : i + 1) + '</i>' + s.name + '</button>';
    }).join('');
    var s = STEPS[step];
    $('stepBody').innerHTML = '<div class="step-title"><h2>' + s.title + '</h2>' + (s.sub ? '<p class="muted">' + s.sub + '</p>' : '') + '</div>' + (s.id === 'send' ? sendHTML() : s.groups.map(groupHTML).join(''));
    $('prev').disabled = step === 0;
    $('next').style.visibility = step === STEPS.length - 1 ? 'hidden' : 'visible';
    $('next').textContent = step === STEPS.length - 2 ? 'Ke shrnutí' : 'Další';
    $('stepCount').textContent = 'Krok ' + (step + 1) + ' ze ' + STEPS.length;
    var cur = $('stepnav').querySelector('[aria-current]'); if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  function set(key, v, keepSteps) {
    if (st[key] === v) return;
    hist.push(JSON.stringify(st)); if (hist.length > 60) hist.shift(); fut = [];
    st[key] = v;
    if (key === 'type' && v === 'tux') { st.lapel = st.lapel === 'notch' ? 'shawl' : st.lapel; st.neck = 'bow'; st.tieColor = '#111111'; st.pockets = 'jetted'; }
    if (key === 'type' && v === 'vest') st.vest = true;
    if (key === 'vents' || key === 'lining') view = 'back';
    else if (key !== 'monogram' && key !== 'height') view = view === 'back' && ['pattern', 'fabric', 'fit', 'type', 'shoes', 'cuffs', 'watch', 'buttons'].indexOf(key) >= 0 ? 'back' : 'front';
    save(); drawStage(); if (!keepSteps) drawSteps();
  }

  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2600); }

  /* ---------- události ---------- */
  $('presets').innerHTML = AR.presets.map(function (p) {
    return '<button type="button" class="preset" data-id="' + p.id + '">' + S.swatch(AR.fabricColor(p.cfg.fabric), p.cfg.pattern) + p.name + '</button>';
  }).join('');
  $('presets').addEventListener('click', function (e) {
    var b = e.target.closest('.preset'); if (!b) return;
    var p = AR.presets.filter(function (x) { return x.id === b.dataset.id; })[0];
    hist.push(JSON.stringify(st)); fut = []; st = fromPreset(p); view = 'front'; save(); drawStage(); drawSteps();
    toast('Model ' + p.name + ' načten. Upravte si ho podle sebe.');
  });

  $('stepBody').addEventListener('click', function (e) {
    var b = e.target.closest('.opt');
    if (b && !b.disabled) {
      var g = null; STEPS[step].groups.forEach(function (x) { if (x.key === b.dataset.key) g = x; });
      set(g.key, g.opts[+b.dataset.i].v);
      return;
    }
    if (e.target.id === 'copy') {
      var t = text();
      (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('Návrh je zkopírovaný.'); }, function () { toast('Kopírování se nepodařilo. Označte text v tabulce ručně.'); });
    }
    if (e.target.id === 'print') { try { window.print(); } catch (err) { toast('Tisk zde není dostupný.'); } }
  });
  $('stepBody').addEventListener('input', function (e) {
    var k = e.target.dataset.key, c = e.target.dataset.c;
    if (k) { var v = e.target.value; if (k === 'height') v = v.replace(/\D/g, ''); st[k] = v; save(); drawStage(); }
    if (c) { contact[c] = e.target.value; save(); e.target.removeAttribute('aria-invalid'); var er = $('e-' + c); if (er) er.textContent = ''; }
  });
  $('stepBody').addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    if (!contact.name.trim()) { ok = false; $('c-name').setAttribute('aria-invalid', 'true'); $('e-name').textContent = 'Vyplňte prosím jméno.'; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact.email.trim())) { ok = false; $('c-email').setAttribute('aria-invalid', 'true'); $('e-email').textContent = 'Zadejte platný e-mail.'; }
    if (!ok) { (document.querySelector('[aria-invalid="true"]') || {}).focus && document.querySelector('[aria-invalid="true"]').focus(); return; }
    var href = 'mailto:armandorossetti@seznam.cz?subject=' + encodeURIComponent('Poptávka obleku – návrh z webu (' + contact.name.trim() + ')') + '&body=' + encodeURIComponent(text());
    window.location.href = href;
    $('sentBox').innerHTML = '<div class="sent"><b>Poptávka je připravená ve vašem e-mailu.</b><span>Pokud se e-mail neotevřel, použijte „Zkopírovat návrh“ a pošlete ho na armandorossetti@seznam.cz.</span></div>';
  });

  $('stepnav').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; step = +b.dataset.step; drawSteps(); scrollSteps(); });
  function scrollSteps() { var n = $('stepnav'); if (n.getBoundingClientRect().top < 0 || window.innerWidth > 1000) { var y = n.parentNode.getBoundingClientRect().top + window.scrollY - (window.innerWidth > 1000 ? 96 : 0); if (window.scrollY > y) window.scrollTo({ top: y, behavior: 'smooth' }); } }
  $('prev').addEventListener('click', function () { if (step > 0) { step--; drawSteps(); scrollSteps(); } });
  $('next').addEventListener('click', function () { if (step < STEPS.length - 1) { step++; drawSteps(); scrollSteps(); } });
  document.querySelectorAll('.seg button').forEach(function (b) { b.addEventListener('click', function () { view = b.dataset.view; drawStage(); }); });
  $('undo').addEventListener('click', function () { if (!hist.length) return; fut.push(JSON.stringify(st)); st = JSON.parse(hist.pop()); save(); drawStage(); drawSteps(); });
  $('redo').addEventListener('click', function () { if (!fut.length) return; hist.push(JSON.stringify(st)); st = JSON.parse(fut.pop()); save(); drawStage(); drawSteps(); });
  $('random').addEventListener('click', function () {
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    hist.push(JSON.stringify(st)); fut = [];
    st = Object.assign({}, st, {
      fabric: pick(AR.fabrics).id, pattern: pick(['plain', 'plain', 'pin', 'chalk', 'herring', 'glen', 'window', 'wide']), type: pick(['sb', 'sb', 'db', 'vest', 'tux']),
      fit: pick(['slim', 'regular', 'classic']), lapel: pick(['notch', 'peak', 'shawl']), pockets: pick(['flap', 'jetted', 'patch']), neck: pick(['tie', 'bow', 'none']),
      tieColor: pick(TIE)[1], shirt: pick(SHIRT.slice(0, 4))[1], squareC: pick(['none'].concat(SQUARE.map(function (x) { return x[1]; }))), closure: pick(['1', '2', '3'])
    });
    view = 'front'; save(); drawStage(); drawSteps();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $(e.shiftKey ? 'redo' : 'undo').click(); }
  });

  /* ---------- start ---------- */
  st = load();
  function fromHash() {
    var h = location.hash.replace('#', '');
    var p = AR.presets.filter(function (x) { return x.id === h; })[0];
    if (p) { st = fromPreset(p); view = 'front'; save(); toast('Model ' + p.name + ' načten. Upravte si ho podle sebe.'); }
  }
  fromHash();
  window.addEventListener('hashchange', function () { fromHash(); drawStage(); drawSteps(); });
  drawStage(); drawSteps();
}
