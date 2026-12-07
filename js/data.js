/* Sdílená data: látky, vzory a modely obleků z nabídky. */
window.AR = {
  brands: ['Armando Rossetti'],
  fabrics: [
    { id: 'midnight', name: 'Půlnoční modrá', color: '#1f2a44' },
    { id: 'navy', name: 'Námořnická modrá', color: '#1c2a4d' },
    { id: 'steel', name: 'Ocelově modrá', color: '#4a6283' },
    { id: 'anthracite', name: 'Antracit', color: '#2a2d33' },
    { id: 'grey', name: 'Středně šedá', color: '#5f6268' },
    { id: 'lightgrey', name: 'Světle šedá', color: '#8a8d93' },
    { id: 'black', name: 'Černá', color: '#0f0f12' },
    { id: 'sand', name: 'Písková', color: '#b9a27d' },
    { id: 'beige', name: 'Velbloudí béžová', color: '#9c7f5c' },
    { id: 'chocolate', name: 'Čokoládová', color: '#4a3224' },
    { id: 'bottle', name: 'Lahvově zelená', color: '#1f3b2e' },
    { id: 'bordeaux', name: 'Bordó', color: '#4a1a28' }
  ],
  patterns: [
    { id: 'plain', name: 'Jednobarevný' },
    { id: 'pin', name: 'Jemný proužek' },
    { id: 'chalk', name: 'Křídový proužek' },
    { id: 'wide', name: 'Široký proužek' },
    { id: 'herring', name: 'Rybí kost' },
    { id: 'glen', name: 'Glenček' },
    { id: 'window', name: 'Kostka' }
  ],
  presets: [
    { id: 'milano', name: 'Modrý Milano', desc: 'Tmavě modrý jednořadový oblek, univerzální volba na každý den i obřad.',
      cfg: { fabric: 'midnight', pattern: 'plain', cut: 'regular', closure: '2', lapel: 'notch', lapelW: 'std', pockets: 'flap', vents: 'two', neck: 'tie', tieColor: '#7a1f2b', shirt: '#ffffff', square: true, squareColor: '#ffffff', shoes: '#1a1716' } },
    { id: 'torino', name: 'Antracit Torino', desc: 'Tmavě šedý oblek do kanceláře i na jednání, snadno se kombinuje.',
      cfg: { fabric: 'anthracite', pattern: 'plain', cut: 'slim', closure: '2', lapel: 'notch', lapelW: 'narrow', pockets: 'flap', vents: 'two', neck: 'tie', tieColor: '#26395f', tiePattern: 'dots', shirt: '#dbe6f2', square: false, shoes: '#1a1716' } },
    { id: 'firenze', name: 'Proužek Firenze', desc: 'Tmavě modrý oblek s jemným křídovým proužkem pro formální příležitosti.',
      cfg: { fabric: 'navy', pattern: 'chalk', cut: 'regular', closure: 'db', lapel: 'peak', lapelW: 'std', pockets: 'flap', vents: 'two', neck: 'tie', tieColor: '#6b5a2e', tiePattern: 'stripe', shirt: '#ffffff', square: true, squareColor: '#e9e2d2', shoes: '#3b2418', cuffs: true, pleats: 'one' } },
    { id: 'capri', name: 'Písková Capri', desc: 'Světlý letní oblek pro svatby, slavnosti a teplé dny.',
      cfg: { fabric: 'sand', pattern: 'plain', cut: 'slim', closure: '2', lapel: 'notch', lapelW: 'std', pockets: 'patch', vents: 'two', neck: 'none', shirt: '#dbe6f2', square: true, squareColor: '#4a6283', shoes: '#6b4226' } },
    { id: 'venezia', name: 'Bordó Venezia', desc: 'Výrazný vínový oblek na večerní akce a společenské události.',
      cfg: { fabric: 'bordeaux', pattern: 'plain', cut: 'slim', closure: '1', lapel: 'peak', lapelW: 'std', pockets: 'jetted', vents: 'two', neck: 'bow', tieColor: '#151518', shirt: '#ffffff', square: false, shoes: '#151518' } },
    { id: 'roma', name: 'Černý Roma', desc: 'Elegantní černý oblek na plesy, galavečery a slavnostní příležitosti.',
      cfg: { fabric: 'black', pattern: 'plain', cut: 'regular', closure: '1', lapel: 'shawl', lapelW: 'std', pockets: 'jetted', vents: 'none', neck: 'bow', tieColor: '#151518', shirt: '#ffffff', square: true, squareColor: '#ffffff', shoes: '#151518', vest: false } }
  ],
  fabricColor: function (id) {
    for (var i = 0; i < this.fabrics.length; i++) if (this.fabrics[i].id === id) return this.fabrics[i].color;
    return '#1f2a44';
  },
  toSuit: function (cfg) {
    var o = Object.assign({}, cfg);
    o.color = this.fabricColor(cfg.fabric);
    return o;
  }
};
