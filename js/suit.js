/* Armando Rossetti – kreslený model obleku (SVG). Sdílí ho hlavní stránka i konfigurátor. */
(function (root) {
  var uid = 0;

  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function lum(h) { var c = hex2rgb(h); return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }
  function shade(h, k) {
    var c = hex2rgb(h).map(function (v) { return Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))); });
    return '#' + c.map(function (v) { return v.toString(16).padStart(2, '0'); }).join('');
  }

  var DEFAULT = {
    color: '#1f2a44', pattern: 'plain', cut: 'regular', closure: '2', lapel: 'notch', lapelW: 'std',
    pockets: 'flap', vents: 'two', pleats: 'none', cuffs: false, vest: false,
    buttons: 'horn', shirt: '#ffffff', neck: 'tie', tieColor: '#7a1f2b', tiePattern: 'plain',
    square: false, squareColor: '#ffffff', shoes: '#1a1716', watch: false, watchColor: '#d4a64a', tux: false, lining: '#7a1f2b'
  };

  var BTN = { horn: '#2a211c', light: '#cbb79a', metal: '#c9973f', fabric: null };

  function patternDef(id, kind, base) {
    var light = lum(base) < 0.45;
    var ln = light ? 'rgba(255,255,255,' : 'rgba(20,16,12,';
    if (kind === 'pin') return '<pattern id="' + id + '" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M4.5 0V9" stroke="' + ln + '.32)" stroke-width=".7"/></pattern>';
    if (kind === 'chalk') return '<pattern id="' + id + '" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 0V14" stroke="' + ln + '.30)" stroke-width="1.4" stroke-dasharray="3 1.2"/></pattern>';
    if (kind === 'wide') return '<pattern id="' + id + '" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M5 0V18" stroke="' + ln + '.24)" stroke-width="3"/></pattern>';
    if (kind === 'glen') return '<pattern id="' + id + '" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M0 6H26M0 8H26M0 19H26M6 0V26M8 0V26M19 0V26" stroke="' + ln + '.16)" stroke-width="1"/><path d="M0 13H26M13 0V26" stroke="' + ln + '.26)" stroke-width=".8"/></pattern>';
    if (kind === 'herring') return '<pattern id="' + id + '" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 0L5 4L0 8M5 0L10 4L5 8" fill="none" stroke="' + ln + '.13)" stroke-width="1"/></pattern>';
    if (kind === 'window') return '<pattern id="' + id + '" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M0 17H34M17 0V34" stroke="' + ln + '.28)" stroke-width="1"/></pattern>';
    return '';
  }

  function render(input, opt) {
    var c = Object.assign({}, DEFAULT, input || {});
    opt = opt || {};
    var back = opt.view === 'back';
    var p = 'ar' + (++uid);
    var col = c.color, dark = shade(col, -0.35), edge = shade(col, -0.5);
    var hasPat = c.pattern && c.pattern !== 'plain';

    var cut = { slim: [78, 86, 20], regular: [86, 92, 23], classic: [94, 98, 27] }[c.cut] || [86, 92, 23];
    var wa = cut[0], hm = cut[1], hw = cut[2], sh = c.cut === 'classic' ? 104 : 100;
    var db = c.closure === 'db';
    var bY = { '1': 286, '2': 262, '3': 236, db: 246 }[c.closure] || 262;
    var lw = { narrow: 20, std: 28, wide: 38 }[c.lapelW] || 28;
    if (db && c.lapelW === 'std') lw = 32;

    var defs = '<linearGradient id="' + p + 'sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>' +
      '<linearGradient id="' + p + 'vs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>' +
      '<linearGradient id="' + p + 'sk" x1="0" x2="1"><stop offset="0" stop-color="#e2b58f"/><stop offset="1" stop-color="#b88560"/></linearGradient>' +
      '<linearGradient id="' + p + 'nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8a983" stop-opacity="0"/><stop offset=".4" stop-color="#d8a983"/><stop offset="1" stop-color="#b98863"/></linearGradient>' +
      '<radialGradient id="' + p + 'fl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
      (hasPat ? patternDef(p + 'pt', c.pattern, col) : '');

    function fab(d, fill, extra) {
      fill = fill || col;
      return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>' +
        (hasPat ? '<path d="' + d + '" fill="url(#' + p + 'pt)"/>' : '') +
        '<path d="' + d + '" fill="url(#' + p + 'sh)" stroke="#fff3df" stroke-opacity=".13" stroke-width="1"/>';
    }
    function mirror(s) { return '<g transform="translate(400 0) scale(-1 1)">' + s + '</g>'; }

    var s = '';
    // podlaha + stín
    s += '<ellipse cx="200" cy="772" rx="150" ry="14" fill="url(#' + p + 'fl)"/>';

    // boty
    var shoe = function (x) {
      var w = hw + 9;
      var d = 'M' + (x - hw + 1) + ' 730 C' + (x - w) + ' 738 ' + (x - w - 2) + ' 756 ' + (x - w + 2) + ' 764 Q' + x + ' 770 ' + (x + w - 2) + ' 764 C' + (x + w + 2) + ' 756 ' + (x + w) + ' 738 ' + (x + hw - 1) + ' 730 Z';
      var o = '<path d="' + d + '" fill="' + c.shoes + '"/><path d="' + d + '" fill="url(#' + p + 'sh)"/>' +
        '<path d="M' + (x - w + 1) + ' 763 Q' + x + ' 770 ' + (x + w - 1) + ' 763 L' + (x + w - 3) + ' 769 Q' + x + ' 774 ' + (x - w + 3) + ' 769 Z" fill="#0b0907"/>';
      if (back) return o + '<path d="M' + (x - hw + 3) + ' 756 Q' + x + ' 760 ' + (x + hw - 3) + ' 756 L' + (x + hw - 3) + ' 768 L' + (x - hw + 3) + ' 768 Z" fill="#000" opacity=".35"/>';
      return o + '<path d="M' + (x - 6) + ' 734 L' + (x - 8) + ' 748 Q' + x + ' 752 ' + (x + 8) + ' 748 L' + (x + 6) + ' 734" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="1.1"/>' +
        '<path d="M' + (x - 6) + ' 739 H' + (x + 6) + ' M' + (x - 7) + ' 743 H' + (x + 7) + '" stroke="#fff" stroke-opacity=".35" stroke-width=".8"/>' +
        '<path d="M' + (x - w + 3) + ' 754 Q' + x + ' 750 ' + (x + w - 3) + ' 754" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="1.1"/>' +
        '<path d="M' + (x - w * 0.55) + ' 760 Q' + (x - 2) + ' 755 ' + (x + w * 0.35) + ' 759" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/>';
    };
    s += shoe(164) + mirror(shoe(164));

    // kalhoty
    var legL = 'M' + (200 - wa + 2) + ' 396 L199 396 L199 470 L' + (164 + hw) + ' 736 L' + (164 - hw) + ' 736 Z';
    s += fab(legL) + mirror(fab(legL));
    s += '<path d="M' + (200 - wa / 2 - 4) + ' 412 L164 738" stroke="' + edge + '" stroke-opacity=".45" stroke-width="1.2"/>';
    s += mirror('<path d="M' + (200 - wa / 2 - 4) + ' 412 L164 738" stroke="' + edge + '" stroke-opacity=".45" stroke-width="1.2"/>');
    if (c.tux) s += ['<path d="M' + (200 - wa + 3) + ' 400 L' + (164 - hw + 2) + ' 740" stroke="' + shade(col, -0.5) + '" stroke-width="4"/><path d="M' + (200 - wa + 3) + ' 400 L' + (164 - hw + 2) + ' 740" stroke="#fff" stroke-opacity=".12" stroke-width="1"/>'].map(function (x) { return x + mirror(x); }).join('');
    s += '<path d="M199 420 L199 470" stroke="' + edge + '" stroke-width="1.2"/>';
    if (c.cuffs) s += ['<rect x="' + (164 - hw) + '" y="720" width="' + 2 * hw + '" height="16" fill="' + dark + '" opacity=".55"/><path d="M' + (164 - hw) + ' 720 H' + (164 + hw) + '" stroke="' + edge + '" stroke-width="1.4"/>'].map(function (x) { return x + mirror(x); }).join('');
    if (c.pleats === 'one' && !back) s += '<path d="M' + (200 - wa / 2 + 8) + ' 412 L' + (200 - wa / 2 + 10) + ' 450" stroke="' + edge + '" stroke-width="1.2"/>' + mirror('<path d="M' + (200 - wa / 2 + 8) + ' 412 L' + (200 - wa / 2 + 10) + ' 450" stroke="' + edge + '" stroke-width="1.2"/>');

    // rukávy (pod tělem)
    var slv = 'M' + (200 - sh) + ' 118 Q' + (200 - sh - 18) + ' 124 ' + (200 - sh - 22) + ' 156 L' + (200 - sh - 32) + ' 392 L' + (200 - sh + 2) + ' 396 L' + (200 - sh + 10) + ' 196 Z';
    var cuffShirt = '<path d="M' + (200 - sh - 32) + ' 392 L' + (200 - sh + 2) + ' 396 L' + (200 - sh + 1) + ' 405 L' + (200 - sh - 33) + ' 401 Z" fill="' + c.shirt + '" stroke="rgba(0,0,0,.15)"/>';
    var slvBtns = '';
    if (!back) for (var i = 0; i < 4; i++) slvBtns += '<circle cx="' + (200 - sh - 6 + i * 0.2) + '" cy="' + (366 + i * 7) + '" r="2.4" fill="' + (BTN[c.buttons] || dark) + '"/>';
    var hx = 200 - sh - 15;
    var hand = '<path d="M' + (hx - 10) + ' 398 C' + (hx - 12) + ' 420 ' + (hx - 13) + ' 442 ' + (hx - 10) + ' 460 C' + (hx - 8) + ' 474 ' + (hx - 1) + ' 483 ' + (hx + 5) + ' 480 C' + (hx + 11) + ' 477 ' + (hx + 13) + ' 466 ' + (hx + 12) + ' 452 C' + (hx + 11) + ' 436 ' + (hx + 11) + ' 418 ' + (hx + 10) + ' 398 Z" fill="url(#' + p + 'sk)"/>' +
      (back ? '' : '<path d="M' + (hx + 9) + ' 416 C' + (hx + 16) + ' 424 ' + (hx + 18) + ' 438 ' + (hx + 14) + ' 448 C' + (hx + 12) + ' 452 ' + (hx + 9) + ' 450 ' + (hx + 9) + ' 446 Z" fill="#c8946c"/>') +
      '<path d="M' + (hx - 5) + ' 462 Q' + (hx - 3) + ' 474 ' + (hx + 1) + ' 478 M' + (hx + 1) + ' 464 Q' + (hx + 3) + ' 474 ' + (hx + 6) + ' 477" fill="none" stroke="#8a5a3c" stroke-opacity=".45" stroke-width=".9"/>';
    s += hand + mirror(hand);
    s += cuffShirt + mirror(cuffShirt);
    s += fab(slv) + mirror(fab(slv));
    s += back ? mirror(slvBtns) : slvBtns + mirror(slvBtns);
    if (c.watch) {
      var wx = back ? hx : 400 - hx;
      s += '<rect x="' + (wx - 12) + '" y="408" width="24" height="7" rx="2" fill="#3b2a1e"/><circle cx="' + wx + '" cy="411" r="7.5" fill="#efe9dc" stroke="' + (c.watchColor || '#d4a64a') + '" stroke-width="2.6"/><path d="M' + wx + ' 411 V406 M' + wx + ' 411 H' + (wx + 4) + '" stroke="#222" stroke-width="1"/>';
    }

    // krk
    s += '<path d="M182 98 Q184 70 187 46 L213 46 Q216 70 218 98 Z" fill="url(#' + p + 'nk)"/><path d="M188 62 Q200 72 212 62" fill="none" stroke="#8a5a3c" stroke-opacity=".18" stroke-width="2"/>';

    // tělo saka
    var body = 'M178 90 L' + (200 - sh) + ' 116 Q' + (200 - sh - 6) + ' 142 ' + (200 - sh + 4) + ' 172 Q' + (200 - wa - 6) + ' 236 ' + (200 - wa) + ' 300 Q' + (200 - wa - 2) + ' 360 ' + (200 - hm) + ' 412 Q160 420 200 421 Q240 420 ' + (200 + hm) + ' 412 Q' + (200 + wa + 2) + ' 360 ' + (200 + wa) + ' 300 Q' + (200 + wa + 6) + ' 236 ' + (200 + sh - 4) + ' 172 Q' + (200 + sh + 6) + ' 142 ' + (200 + sh) + ' 116 L222 90 Z';
    s += fab(body);
    s += '<path d="' + body + '" fill="url(#' + p + 'vs)"/>';

    if (back) {
      s += fab('M180 88 Q200 84 220 88 L222 100 Q200 96 178 100 Z', dark);
      s += '<path d="M200 98 V' + (c.vents === 'one' ? 350 : 420) + '" stroke="' + edge + '" stroke-width="1.4"/>';
      if (c.vents === 'one') s += '<path d="M200 350 L198 421 M200 350 L203 421" stroke="' + edge + '" stroke-width="1.4"/><path d="M200 352 L203 421 L198 421 Z" fill="' + c.lining + '" opacity=".9"/>';
      if (c.vents === 'two') s += ['<path d="M' + (200 - hm + 12) + ' 345 L' + (200 - hm + 9) + ' 414" stroke="' + edge + '" stroke-width="1.6"/>'].map(function (x) { return x + mirror(x); }).join('');
      s += '<path d="M' + (200 - sh + 6) + ' 130 Q' + (200 - wa + 18) + ' 250 ' + (200 - wa + 22) + ' 300" stroke="' + edge + '" stroke-opacity=".35" fill="none"/>' + mirror('<path d="M' + (200 - sh + 6) + ' 130 Q' + (200 - wa + 18) + ' 250 ' + (200 - wa + 22) + ' 300" stroke="' + edge + '" stroke-opacity=".35" fill="none"/>');
    } else {
      // košile, kravata, vesta
      defs += '<clipPath id="' + p + 'vc"><path d="' + (db ? 'M176 86 L224 86 L200 184 Z' : 'M176 86 L224 86 L202 ' + (bY + 2) + ' L198 ' + (bY + 2) + ' Z') + '"/></clipPath>';
      s += '<g clip-path="url(#' + p + 'vc)">';
      s += '<path d="M180 90 L220 90 L' + (db ? 214 : 200) + ' ' + bY + ' L' + (db ? 186 : 200) + ' ' + bY + ' Z" fill="' + c.shirt + '"/>';
      s += '<path d="M200 96 V' + bY + '" stroke="rgba(0,0,0,.08)"/>';
      if (c.neck === 'tie') {
        var tc = c.tieColor, tp = c.tiePattern === 'dots' ? '<pattern id="' + p + 'td" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#fff" fill-opacity=".55"/></pattern>' : c.tiePattern === 'stripe' ? '<pattern id="' + p + 'td" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="3" height="8" fill="#fff" fill-opacity=".35"/></pattern>' : '';
        defs += tp;
        var blade = 'M195 112 L205 112 L209 ' + (bY - 18) + ' L200 ' + (bY - 9) + ' L191 ' + (bY - 18) + ' Z';
        s += '<path d="' + blade + '" fill="' + tc + '"/>' + (tp ? '<path d="' + blade + '" fill="url(#' + p + 'td)"/>' : '') + '<path d="' + blade + '" fill="url(#' + p + 'sh)"/>';
        s += '<path d="M193 100 L207 100 L204 114 L196 114 Z" fill="' + shade(tc, -0.15) + '"/>';
      } else if (c.neck === 'bow') {
        s += '<path d="M200 106 L184 98 L183 116 Z M200 106 L216 98 L217 116 Z" fill="' + c.tieColor + '"/><rect x="196" y="101" width="8" height="10" rx="2" fill="' + shade(c.tieColor, -0.2) + '"/>';
      } else {
        s += '<path d="M190 92 L200 112 L210 92" fill="none" stroke="rgba(0,0,0,.18)"/>';
      }
      if (c.vest) {
        s += fab('M172 118 L200 176 L228 118 L236 ' + (bY + 14) + ' L164 ' + (bY + 14) + ' Z');
        for (var v = 0; 194 + v * 18 < bY - 4; v++) s += '<circle cx="200" cy="' + (194 + v * 18) + '" r="2.8" fill="' + (BTN[c.buttons] || dark) + '"/>';
      }

      s += '</g>';
      s += '<path d="M181 88 L198 104 L188 116 Z" fill="' + c.shirt + '" stroke="rgba(0,0,0,.14)"/>' + mirror('<path d="M181 88 L198 104 L188 116 Z" fill="' + c.shirt + '" stroke="rgba(0,0,0,.14)"/>');
      // klopy
      var g = 160;
      var nX = 181, nY = 90, eX = db ? 214 : 200;
      var xr = nX + (eX - nX) * (g - nY) / (bY - nY);
      var lap;
      if (c.lapel === 'shawl') {
        lap = 'M' + nX + ' ' + nY + ' Q160 96 ' + (xr - lw - 2) + ' ' + (g + 6) + ' Q' + (xr - lw + 2) + ' ' + (bY - 50) + ' ' + eX + ' ' + bY + ' L' + nX + ' ' + nY + ' Z';
      } else if (c.lapel === 'peak') {
        lap = 'M' + nX + ' ' + nY + ' L162 102 L' + (xr - lw + 8) + ' ' + (g - 6) + ' L' + (xr - lw - 12) + ' ' + (g - 20) + ' L' + (xr - lw - 4) + ' ' + (g + 8) + ' Q' + (xr - lw + 4) + ' ' + ((g + bY) / 2) + ' ' + eX + ' ' + bY + ' Z';
      } else {
        lap = 'M' + nX + ' ' + nY + ' L162 102 L' + (xr - lw + 6) + ' ' + (g - 10) + ' L' + (xr - lw + 9) + ' ' + (g - 1) + ' L' + (xr - lw - 4) + ' ' + (g + 2) + ' Q' + (xr - lw + 2) + ' ' + ((g + bY) / 2) + ' ' + eX + ' ' + bY + ' Z';
      }
      var satin = c.tux || (c.lapel === 'shawl' && lum(col) < 0.12);
      var lapFill = satin ? shade(col, -0.45) : shade(col, 0.04);
      var lapS = fab(lap, lapFill) + '<path d="' + lap + '" fill="none" stroke="' + edge + '" stroke-width="1.1" stroke-linejoin="round"/>' + (satin ? '<path d="' + lap + '" fill="#fff" fill-opacity=".06"/>' : '');
      // přední okraj pod knoflíkem
      var qL = 'M' + eX + ' ' + bY + ' Q' + (db ? 214 : 196) + ' ' + (bY + 80) + ' ' + (db ? 212 : 176) + ' 419';
      if (db) {
        s += mirror(lapS) + lapS;
        s += '<path d="M214 ' + bY + ' L214 419" stroke="' + edge + '" stroke-width="1.4"/>';
      } else {
        s += '<path d="M200 ' + bY + ' Q196 ' + (bY + 80) + ' 176 419 L224 419 Q204 ' + (bY + 80) + ' 200 ' + bY + ' Z" fill="' + dark + '" opacity=".55"/>';
        s += lapS + mirror(lapS);
        s += '<path d="' + qL + '" stroke="' + edge + '" stroke-width="1.4" fill="none"/>' + mirror('<path d="' + qL + '" stroke="' + edge + '" stroke-width="1.4" fill="none"/>');
      }
      // dírka v klopě
      s += '<path d="M' + (400 - xr + lw - 14) + ' ' + (g + 14) + ' l7 -3" stroke="' + edge + '" stroke-width="1.6" stroke-linecap="round"/>';

      // náprsní kapsa + kapesníček
      s += '<path d="M232 214 L268 210 L268 216 L232 220 Z" fill="' + dark + '" opacity=".7"/>';
      if (c.square) s += '<path d="M238 214 L244 200 L250 210 L256 199 L262 211 Z" fill="' + c.squareColor + '" stroke="rgba(0,0,0,.15)"/>';

      // spodní kapsy
      var pk = '';
      if (c.pockets === 'patch') pk = '<path d="M' + (200 - wa + 8) + ' 326 H' + (200 - wa + 58) + ' V366 Q' + (200 - wa + 58) + ' 374 ' + (200 - wa + 50) + ' 374 H' + (200 - wa + 16) + ' Q' + (200 - wa + 8) + ' 374 ' + (200 - wa + 8) + ' 366 Z" fill="' + col + '" stroke="' + edge + '" stroke-width="1.2" stroke-dasharray="2 2"/>' + (hasPat ? '<path d="M' + (200 - wa + 8) + ' 326 H' + (200 - wa + 58) + ' V374 H' + (200 - wa + 8) + ' Z" fill="url(#' + p + 'pt)" opacity=".8"/>' : '');
      else if (c.pockets === 'jetted') pk = '<path d="M' + (200 - wa + 8) + ' 334 H' + (200 - wa + 56) + '" stroke="' + edge + '" stroke-width="3"/>';
      else pk = '<path d="M' + (200 - wa + 6) + ' 330 L' + (200 - wa + 58) + ' 330 L' + (200 - wa + 57) + ' 346 L' + (200 - wa + 7) + ' 346 Z" fill="' + shade(col, -0.08) + '" stroke="' + edge + '" stroke-width="1.1"/>';
      s += pk + mirror(pk);

      // knoflíky
      var bc = BTN[c.buttons] || shade(col, -0.25);
      var btn = function (x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="5.6" fill="' + bc + '" stroke="rgba(0,0,0,.35)"/><circle cx="' + (x - 1.5) + '" cy="' + (y - 1.5) + '" r="1.6" fill="#fff" fill-opacity=".35"/>'; };
      if (db) { [0, 1, 2].forEach(function (r) { s += btn(180, bY + 6 + r * 34) + btn(224, bY + 6 + r * 34); }); }
      else { var n = +c.closure; for (var b = 0; b < n; b++) s += btn(200, bY + 8 + b * 36); }
    }

    var vb = opt.vb || (opt.crop === 'jacket' ? '40 20 320 430' : '20 10 360 780');
    return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (opt.label || 'Oblek') + '"><defs>' + defs + '</defs>' + s + '</svg>';
  }

  function swatch(color, pattern, label) {
    var id = 'sw' + (++uid), pd = pattern && pattern !== 'plain' ? patternDef(id, pattern, color) : '';
    return '<svg viewBox="0 0 60 60" aria-hidden="true"><defs>' + pd + '<radialGradient id="' + id + 'g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs>' +
      '<circle cx="30" cy="30" r="29" fill="' + color + '"/>' + (pd ? '<circle cx="30" cy="30" r="29" fill="url(#' + id + ')"/>' : '') + '<circle cx="30" cy="30" r="29" fill="url(#' + id + 'g)"/></svg>';
  }
  root.ARSuit = { render: render, swatch: swatch, DEFAULT: DEFAULT, shade: shade, lum: lum };
})(window);
