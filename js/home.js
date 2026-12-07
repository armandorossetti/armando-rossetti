{
  var AR = window.AR, S = window.ARSuit;

  // menu na mobilu
  var mb = document.getElementById('menuBtn'), nav = document.getElementById('nav');
  mb.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    mb.setAttribute('aria-expanded', o);
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });

  var P = {};
  AR.presets.forEach(function (p) { P[p.id] = p; });

  // výloha v hero
  document.getElementById('window').innerHTML = ['torino', 'milano', 'venezia'].map(function (id) {
    return '<div class="fig">' + S.render(AR.toSuit(P[id].cfg), { label: P[id].name }) + '</div>';
  }).join('');

  // karty obleků
  document.getElementById('suits').innerHTML = AR.presets.map(function (p) {
    var f = AR.fabrics.filter(function (x) { return x.id === p.cfg.fabric; })[0];
    return '<a class="suit" href="konfigurator.html#' + p.id + '">' +
      '<div class="stage">' + S.render(AR.toSuit(p.cfg), { label: p.name }) + '</div>' +
      '<div class="info"><h3>' + p.name + '<span>' + f.name + '</span></h3><p class="muted">' + p.desc + '</p><span class="go">Upravit v konfigurátoru →</span></div></a>';
  }).join('');

  // ukázka konfigurátoru
  var demoFig = document.getElementById('demoFig'), sw = document.getElementById('demoSw');
  var demo = Object.assign({}, P.milano.cfg);
  var pick = ['midnight', 'anthracite', 'sand', 'bordeaux', 'black', 'bottle'];
  function drawDemo() { demoFig.innerHTML = S.render(AR.toSuit(demo), { label: 'Ukázka návrhu' }); }
  sw.innerHTML = pick.map(function (id) {
    var f = AR.fabrics.filter(function (x) { return x.id === id; })[0];
    return '<button type="button" data-id="' + id + '" style="background:' + f.color + '" aria-label="' + f.name + '" aria-pressed="' + (id === demo.fabric) + '"></button>';
  }).join('');
  sw.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    demo.fabric = b.dataset.id;
    sw.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
    drawDemo();
  });
  drawDemo();

  // stylizovaná mapa
  var m = document.getElementById('mapArt'), s = 7, out = '';
  function rnd() { s = s * 16807 % 2147483647; return s / 2147483647; }
  out += '<rect width="600" height="420" fill="none"/>';
  for (var i = 0; i < 26; i++) {
    var x = rnd() * 600, y = rnd() * 420, w = 40 + rnd() * 90, h = 30 + rnd() * 70;
    out += '<rect x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + h.toFixed(0) + '" fill="currentColor" opacity=".05"/>';
  }
  out += '<path d="M-10 300 Q180 250 300 210 T620 120" stroke="currentColor" stroke-opacity=".18" stroke-width="14" fill="none"/>';
  out += '<path d="M120 -10 Q160 160 250 230 T330 440" stroke="currentColor" stroke-opacity=".12" stroke-width="9" fill="none"/>';
  out += '<path d="M-10 120 L620 190" stroke="currentColor" stroke-opacity=".1" stroke-width="6"/>';
  out += '<path d="M440 -10 L380 440" stroke="currentColor" stroke-opacity=".1" stroke-width="6"/>';
  out += '<circle cx="300" cy="200" r="46" fill="var(--gold)" opacity=".14"/><circle cx="300" cy="200" r="22" fill="var(--gold)" opacity=".25"/>';
  out += '<path d="M300 210 C288 194 282 186 282 176 a18 18 0 0 1 36 0 c0 10 -6 18 -18 34 Z" fill="var(--gold)"/><circle cx="300" cy="176" r="6" fill="var(--bg)"/>';
  m.style.color = 'var(--ivory)';
  m.innerHTML = out;
}
