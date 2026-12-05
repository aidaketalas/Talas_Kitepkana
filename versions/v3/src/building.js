// Generates the inline SVG art of the Hub building (static markup pasted into the page).
let seed = 20261205; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const r1 = n => Math.round(n * 10) / 10;
const SK = ['#f1c7a3', '#d9a27a', '#a8714f', '#8a5a3b'];
const HR = ['#2b2420', '#4a3426', '#6b4a32', '#1f1d22', '#8a6a4a'];
const SH = ['#C86D51', '#4A6A8A', '#4A6B5D', '#B7791F', '#8A5A7A', '#2C3A4F', '#D9A55A'];
const pick = a => a[Math.floor(rnd() * a.length)];

/* people */
function stand(x, b, shirt, o = {}) {
  const skin = o.skin || pick(SK), hair = o.hair || pick(HR), pants = o.pants || '#2C3A4F';
  return `<g${o.cls ? ` class="${o.cls}"` : ''}><rect x="${x - 6}" y="${b - 17}" width="5" height="17" rx="2.5" fill="${pants}"/><rect x="${x + 1}" y="${b - 17}" width="5" height="17" rx="2.5" fill="${pants}"/>`
    + `<path d="M${x - 9} ${b - 14}v-13a9 9 0 0 1 18 0v13z" fill="${shirt}"/>`
    + `<circle cx="${x}" cy="${b - 43}" r="7.5" fill="${skin}"/><path d="M${x - 7.8} ${b - 43.5}a7.8 7.8 0 0 1 15.6 0c-2-2.6-6-3.4-8.6-2.2-2.4-1.2-5.4-.4-7 2.2z" fill="${hair}"/></g>`;
}
function sit(x, b, shirt, o = {}) {
  const skin = o.skin || pick(SK), hair = o.hair || pick(HR);
  return `<g${o.cls ? ` class="${o.cls}"` : ''}><path d="M${x - 9} ${b}v-12a9 9 0 0 1 18 0v12z" fill="${shirt}"/><circle cx="${x}" cy="${b - 28}" r="7" fill="${skin}"/><path d="M${x - 7.3} ${b - 28.5}a7.3 7.3 0 0 1 14.6 0c-2-2.4-5.6-3-8-2-2.2-1-5-.4-6.6 2z" fill="${hair}"/></g>`;
}
function back(x, b, shirt, s = 1) { // person seen from behind
  const hair = pick(HR);
  return `<g><path d="M${x - 10 * s} ${b}v-${8 * s}a${10 * s} ${9 * s} 0 0 1 ${20 * s} 0v${8 * s}z" fill="${shirt}"/><circle cx="${x}" cy="${b - 16 * s}" r="${7 * s}" fill="${hair}"/></g>`;
}

/* room shell */
function shell(w, h, c) {
  let planks = '';
  for (let i = 1; i < 7; i++) planks += `<path d="M${r1(22 + i * (w - 44) / 7)} ${h - 30}L${r1(i * w / 7)} ${h}"/>`;
  return `<path d="M0 0H${w}L${w - 22} 16H22Z" fill="${c.ceil || '#e4dacb'}"/>`
    + `<path d="M0 0L22 16V${h - 30}L0 ${h}Z" fill="${c.side}"/><path d="M${w} 0L${w - 22} 16V${h - 30}L${w} ${h}Z" fill="${c.side}"/>`
    + `<rect x="22" y="16" width="${w - 44}" height="${h - 46}" fill="${c.back}"/>`
    + `<path d="M22 ${h - 30}H${w - 22}L${w} ${h}H0Z" fill="${c.floor || '#d6ad80'}"/>`
    + `<g stroke="#000" stroke-opacity=".07" stroke-width="1.5">${planks}</g>`
    + `<path d="M22 ${h - 31}H${w - 22}" stroke="#000" stroke-opacity=".14" stroke-width="3"/>`;
}
function pendant(x, len = 12, col = '#2C3A4F') {
  return `<path d="M${x} 0V${len}" stroke="#6b6258" stroke-width="1.5"/><path d="M${x - 9} ${len + 8}a9 8 0 0 1 18 0z" fill="${col}"/><ellipse class="lamp" cx="${x}" cy="${len + 10}" rx="12" ry="4" fill="#ffe7a8"/>`;
}

/* rooms (local coordinates, w x 154) */
const H = 154;
function books(x, y, w, h) {
  let s = '', cx = x;
  const cols = ['#C86D51', '#4A6A8A', '#4A6B5D', '#B7791F', '#8A5A7A', '#e9dcc4', '#2C3A4F', '#D9A55A', '#a65a43'];
  while (cx < x + w - 5) {
    const bw = 4 + Math.round(rnd() * 4), bh = h - Math.round(rnd() * 7);
    if (cx + bw > x + w) break;
    s += `<rect x="${cx}" y="${y + h - bh}" width="${bw}" height="${bh}" rx="1" fill="${pick(cols)}"/>`;
    cx += bw + (rnd() > .85 ? 3 : 1);
  }
  return s;
}
function bookcase(x, y, w, h, rows) {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#7a4a2a"/><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="#4f3020"/>`;
  const rh = (h - 8) / rows;
  for (let i = 0; i < rows; i++) {
    const ry = y + 4 + i * rh;
    s += books(x + 6, ry + 3, w - 12, rh - 6) + `<rect x="${x + 4}" y="${r1(ry + rh - 3)}" width="${w - 8}" height="3" fill="#9a6338"/>`;
  }
  return s;
}
function library(w) {
  return shell(w, H, { back: '#f5e3d4', side: '#ead1bd' })
    + bookcase(32, 22, 104, 100, 4) + bookcase(204, 22, 104, 100, 4)
    + `<path d="M148 96V46a22 22 0 0 1 44 0v50z" fill="#cfe0e6" stroke="#fffaf2" stroke-width="4"/><path d="M152 92l12-18 8 8 9-14 7 24z" fill="#9fb8a4"/><path d="M161 40l3-7 3 7z" fill="#fffaf2" opacity=".7"/><path d="M170 92V60" stroke="#fffaf2" stroke-width="2"/>`
    + pendant(100, 8, '#C86D51') + pendant(240, 8, '#C86D51')
    // audiobook armchair
    + `<rect x="30" y="102" width="40" height="34" rx="10" fill="#C86D51"/>`
    + sit(50, 128, '#4A6A8A', { skin: SK[1], hair: HR[0] })
    + `<path d="M42 99a8 8 0 0 1 16 0" fill="none" stroke="#2C3A4F" stroke-width="2.5"/><rect x="40" y="98" width="4" height="7" rx="2" fill="#2C3A4F"/><rect x="56" y="98" width="4" height="7" rx="2" fill="#2C3A4F"/>`
    + `<g class="wave" fill="none" stroke="#B7791F" stroke-width="2" stroke-linecap="round"><path d="M66 96a7 7 0 0 1 0 10"/><path d="M71 92a12 12 0 0 1 0 18"/></g>`
    + `<rect x="26" y="124" width="48" height="16" rx="6" fill="#a8573f"/><rect x="24" y="116" width="9" height="24" rx="4" fill="#b96148"/><rect x="67" y="116" width="9" height="24" rx="4" fill="#b96148"/>`
    // readers + table
    + sit(146, 120, '#B7791F') + sit(196, 120, '#4A6B5D')
    + `<path d="M116 118H224L232 128H108Z" fill="#b97a48"/><rect x="108" y="128" width="124" height="5" fill="#8f5a33"/><path d="M114 133V150M226 133V150" stroke="#8f5a33" stroke-width="4"/>`
    + `<path d="M132 120l9-2v5l-9 1zM141 118l9 2v4l-9-1z" fill="#fffaf2"/><path class="page" d="M141 118l8 1.5v4l-8-1z" fill="#efe4cf"/>`
    + `<ellipse class="glow" cx="172" cy="114" rx="22" ry="8" fill="#ffd98a" opacity=".5"/><path d="M168 120h8M172 120v-12" stroke="#2C3A4F" stroke-width="2"/><path d="M164 109l3-7h10l3 7z" fill="#4A6B5D"/>`
    + `<path d="M190 120l9-1.5 9 1.5v3h-18z" fill="#4A6A8A"/>`
    // book shop kiosk
    + `<path d="M262 96h56M266 96v40M314 96v40" stroke="#6b5040" stroke-width="2.5"/>`
    + `<path d="M258 90h64l-3 10h-58z" fill="#fffaf2"/><path d="M258 90h8l-1 10h-6zM274 90h8l-.5 10h-7zM290 90h8v10h-8zM306 90h8l1 10h-7z" fill="#C86D51"/>`
    + `<rect x="262" y="112" width="56" height="28" rx="3" fill="#2C3A4F"/><rect x="267" y="102" width="12" height="15" rx="1" fill="#D9A55A" transform="rotate(-6 273 110)"/><rect x="283" y="101" width="12" height="16" rx="1" fill="#4A6B5D"/><rect x="299" y="102" width="12" height="15" rx="1" fill="#C86D51" transform="rotate(6 305 110)"/>`
    + `<circle cx="290" cy="126" r="6" fill="#D9A55A"/><path d="M287 126h6M290 123v6" stroke="#2C3A4F" stroke-width="1.5"/>`;
}
function lobby(w) {
  let qr = ''; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) if (rnd() > .45 || (x + y) % 4 === 0) qr += `<rect x="${179 + x * 1.6}" y="${33 + y * 1.6}" width="1.6" height="1.6"/>`;
  return shell(w, H, { back: '#e9e4dc', side: '#dcd5ca' })
    + `<polygon class="spot" points="82,2 52,110 112,110" fill="#ffe7a8" opacity=".35"/>`
    + `<rect x="26" y="104" width="112" height="20" fill="#2C3A4F"/><rect x="26" y="104" width="112" height="4" fill="#4a5a72"/>`
    + `<path d="M26 16h112v12c-9 6-19 6-28 0-9 6-19 6-28 0-9 6-19 6-28 0-9 6-19 6-28 0z" fill="#a65a43"/>`
    + `<path d="M26 16h14c-2 30 2 60 6 88H26zM138 16h-14c2 30-2 60-6 88h20z" fill="#C86D51"/>`
    + `<path d="M82 104V80" stroke="#2C3A4F" stroke-width="2"/><circle cx="82" cy="78" r="3" fill="#2C3A4F"/>`
    + `<rect x="166" y="26" width="40" height="52" rx="3" fill="#fffaf2"/><rect x="170" y="44" width="22" height="3" rx="1.5" fill="#4A6A8A"/><rect x="170" y="50" width="30" height="2.5" rx="1" fill="#c9c0b2"/><rect x="170" y="55" width="26" height="2.5" rx="1" fill="#c9c0b2"/><rect x="170" y="64" width="12" height="9" rx="1" fill="#B7791F"/>`
    + `<rect x="177" y="31" width="12" height="11" fill="#fffaf2"/><g fill="#22252A">${qr}</g>`
    // entrance door in right wall
    + `<path d="M222 60L236 50V148L222 124Z" fill="#cfe0e6" stroke="#8a7a68" stroke-width="2"/><path d="M229 56V136" stroke="#8a7a68" stroke-width="1.5"/>`
    // QR gate
    + `<rect x="150" y="104" width="8" height="40" rx="2" fill="#2C3A4F"/><rect x="186" y="104" width="8" height="40" rx="2" fill="#2C3A4F"/>`
    + `<rect x="158" y="114" width="28" height="16" rx="2" fill="#cfe0e6" opacity=".7"/>`
    + `<rect x="184" y="96" width="12" height="12" rx="2" fill="#fffaf2" stroke="#2C3A4F" stroke-width="1.5"/><path d="M187 99h2v2h-2zM191 99h2v2h-2zM187 103h2v2h-2zM191 103h2v2h-2z" fill="#22252A"/>`
    + `<circle class="gl" cx="154" cy="100" r="3.5" fill="#7fae7a"/>`
    + stand(232, 150, '#B7791F', { cls: 'walker', skin: SK[0], hair: HR[2] })
    + stand(62, 104, '#4A6B5D', { skin: SK[2], hair: HR[0], cls: 'singer' });
}
function cowork(w) {
  let win = '';
  for (let i = 1; i < 5; i++) win += `<rect x="${40 + i * 52 - 1.5}" y="26" width="3" height="52" fill="#fffaf2"/>`;
  let s = shell(w, H, { back: '#e1e7ee', side: '#d2dae4' })
    + `<clipPath id="cwin"><rect x="40" y="26" width="260" height="52"/></clipPath>`
    + `<rect x="40" y="26" width="260" height="52" fill="#d9e6ea"/><g clip-path="url(#cwin)"><path d="M40 78l40-34 22 16 36-30 30 26 26-18 44 32 30-20 32 28z" fill="#a9bcc4"/><path d="M128 36l10-6 8 7-6 1zM206 44l7-5 6 5z" fill="#fffaf2"/><path d="M40 78q60-14 130-4t130-6v10z" fill="#a9bf95"/></g>${win}<rect x="38" y="24" width="264" height="56" fill="none" stroke="#fffaf2" stroke-width="4"/>`
    + pendant(90, 4) + pendant(170, 4) + pendant(250, 4)
    + `<path d="M40 108H300L308 116H32Z" fill="#f3eee4"/><rect x="32" y="116" width="276" height="5" fill="#c9bfae"/><path d="M40 121V146M300 121V146" stroke="#9c9284" stroke-width="3"/>`;
  [[86, '#C86D51', 0], [170, '#4A6B5D', 1], [254, '#8A5A7A', 2]].forEach(([x, c, i]) => {
    s += `<rect x="${x + 12}" y="92" width="22" height="15" rx="1.5" fill="#2C3A4F"/><rect class="scr" style="--i:${i}" x="${x + 14}" y="94" width="18" height="11" fill="#a9d3dc"/><path d="M${x + 16} 97h9M${x + 16} 100h12M${x + 16} 103h6" stroke="#2C3A4F" stroke-opacity=".45" stroke-width="1"/><path d="M${x + 9} 108h28" stroke="#2C3A4F" stroke-width="2"/>`
      + `<rect x="${x - 13}" y="118" width="26" height="22" rx="6" fill="#2C3A4F"/>` + back(x, 128, c, 1.2);
  });
  s += `<rect x="306" y="124" width="10" height="16" rx="2" fill="#B7791F"/><path d="M311 124c-10-8-6-20 0-26 6 6 10 18 0 26zM311 124c-12-2-16-10-15-16 8 2 14 8 15 16zM311 124c12-2 16-10 15-16-8 2-14 8-15 16z" fill="#5f8a5c"/>`;
  return s;
}
function classroom(w) {
  let cb = ''; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if ((r + c) % 2) cb += `<rect x="${38 + c * 9}" y="${34 + r * 9}" width="9" height="9"/>`;
  let board = ''; for (let c = 0; c < 8; c++) for (let r = 0; r < 2; r++) board += `<rect x="${80 + c * 5}" y="${112 + r * 5}" width="5" height="5" fill="${(r + c) % 2 ? '#2C3A4F' : '#f3eee4'}"/>`;
  const n = [[100, 40], [100, 58], [100, 76], [124, 46], [124, 70], [146, 58]];
  const e = [[0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5]].map(([a, b]) => `M${n[a][0]} ${n[a][1]}L${n[b][0]} ${n[b][1]}`).join('');
  return shell(w, H, { back: '#f2e5c8', side: '#e7d6b2' })
    + `<rect x="28" y="24" width="132" height="64" rx="3" fill="#fffdf8" stroke="#b9ab94" stroke-width="3"/><g fill="#2C3A4F" opacity=".8">${cb}</g><rect x="38" y="34" width="36" height="36" fill="none" stroke="#2C3A4F" stroke-width="1"/>`
    + `<path d="${e}" stroke="#4A6A8A" stroke-width="1.2" opacity=".7"/>` + n.map(([x, y], i) => `<circle class="nn" style="--i:${i}" cx="${x}" cy="${y}" r="4" fill="${i === 5 ? '#B7791F' : '#4A6B5D'}"/>`).join('')
    + `<path d="M84 52h8M88 48l4 4-4 4" stroke="#C86D51" stroke-width="1.6" fill="none"/>`
    + `<path d="M40 88h108" stroke="#b9ab94" stroke-width="3"/>`
    + stand(194, 126, '#8A5A7A', { skin: SK[1], hair: HR[1] })
    + `<path d="M180 102h28l-3 26h-22z" fill="#2C3A4F"/><path d="M186 102l-4-8" stroke="#2C3A4F" stroke-width="2"/><circle cx="182" cy="93" r="2.5" fill="#2C3A4F"/>`
    + sit(64, 122, '#4A6A8A') + sit(136, 122, '#C86D51')
    + `<path d="M74 120H126L130 128H70Z" fill="#b97a48"/><rect x="70" y="128" width="60" height="4" fill="#8f5a33"/><path d="M76 132V150M124 132V150" stroke="#8f5a33" stroke-width="3.5"/>`
    + `<path d="M78 110h44l4 10H74z" fill="#7a4a2a"/>${board.replace(/y="(\d+)"/g, (m, y) => `y="${y - 1}"`)}`
    + `<g class="pc"><path d="M95 110a2.6 2.6 0 1 1 3 0l1.2 3.4h-5.4z" fill="#fffaf2" stroke="#2C3A4F" stroke-width=".8"/></g><path d="M108 110a2.6 2.6 0 1 1 3 0l1.2 3.4h-5.4z" fill="#22252A"/>`;
}
function conference(w) {
  let s = shell(w, H, { back: '#dfe8df', side: '#cfdccf' })
    + `<rect x="96" y="20" width="164" height="78" rx="3" fill="#fffdf8" stroke="#b5c2b5" stroke-width="3"/><path d="M178 14v6" stroke="#6b6258" stroke-width="2"/>`
    + `<rect x="108" y="30" width="56" height="5" rx="2.5" fill="#2C3A4F" opacity=".75"/>`
    + [[110, 34, '#4A6B5D'], [128, 48, '#4A6A8A'], [146, 26, '#B7791F'], [164, 56, '#C86D51']].map(([x, h, c], i) => `<rect class="cbar" style="--i:${i}" x="${x}" y="${88 - h}" width="13" height="${h}" rx="1.5" fill="${c}"/>`).join('')
    + `<polyline points="190,80 206,66 220,72 236,52 250,46" fill="none" stroke="#C86D51" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="250" cy="46" r="4" fill="#C86D51"/>`
    + stand(52, 124, '#2C3A4F', { skin: SK[0], hair: HR[3] })
    + `<path d="M38 96h30l-3 30h-24z" fill="#4A6B5D"/><path d="M45 104h16" stroke="#fffaf2" stroke-opacity=".5" stroke-width="2"/>`;
  [104, 140, 176, 212, 248, 284].forEach(x => { s += `<rect x="${x - 12}" y="114" width="24" height="14" rx="4" fill="#4A6B5D"/>` + back(x, 118, pick(SH), .95); });
  [92, 136, 180, 224, 268, 312].forEach(x => { s += `<rect x="${x - 14}" y="138" width="28" height="16" rx="5" fill="#3d5a4e"/>` + back(x, 144, pick(SH), 1.15); });
  return s;
}
function leaders(w) {
  const tri = ['#C86D51', '#B7791F', '#4A6B5D', '#4A6A8A', '#8A5A7A'];
  let flags = ''; for (let i = 0; i < 9; i++) flags += `<path d="M${30 + i * 20} ${24 + Math.sin(i / 8 * Math.PI) * 10}l9 0-4.5 11z" fill="${tri[i % 5]}"/>`;
  return shell(w, H, { back: '#ece0e6', side: '#dfcdd6' })
    + `<path d="M28 24Q120 44 212 24" fill="none" stroke="#6b6258" stroke-width="1.2"/>${flags}`
    + `<g fill="none" stroke="#8A5A7A" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M120 96V70M120 70c0-18-26-22-30-6-3 12 12 16 16 7M120 70c0-18 26-22 30-6 3 12-12 16-16 7"/></g>`
    + stand(92, 120, '#4A6B5D', { skin: SK[2] }) + stand(148, 118, '#C86D51', { skin: SK[0], hair: HR[4] })
    + `<g class="bub"><path d="M150 52h40a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-22l-8 8v-8h-10a8 8 0 0 1-8-8V60a8 8 0 0 1 8-8z" fill="#fffdf8" stroke="#8A5A7A" stroke-width="1.5"/><path d="M170 61a6 6 0 0 0-4 10.5V75h8v-3.5A6 6 0 0 0 170 61zM167 78h6" fill="#D9A55A" stroke="#2C3A4F" stroke-width="1.2"/></g>`
    + `<ellipse cx="120" cy="124" rx="52" ry="10" fill="#fffdf8"/><path d="M68 124v4a52 10 0 0 0 104 0v-4a52 10 0 0 1-104 0z" fill="#c9bcae"/><path d="M120 134v14" stroke="#8a7a68" stroke-width="4"/>`
    + `<path d="M112 120l3-6h10l3 6z" fill="#B7791F"/><circle cx="120" cy="111" r="4" fill="#D9A55A"/>`
    + `<ellipse cx="44" cy="140" rx="22" ry="11" fill="#B7791F"/>` + sit(44, 136, '#4A6A8A', { skin: SK[1] })
    + stand(204, 148, '#2C3A4F', { skin: SK[3], hair: HR[0] }) + `<path d="M210 120l10-12" stroke="#2C3A4F" stroke-width="5" stroke-linecap="round"/>`;
}

/* geometry */
const X0 = 410, X1 = 1100, DX = 46, DY = -30;
const ROOMS = [
  { id: 'con', x: 424, y: 266, w: 340, fn: conference, f: 3 }, { id: 'ldr', x: 846, y: 266, w: 240, fn: leaders, f: 3 },
  { id: 'cow', x: 424, y: 436, w: 340, fn: cowork, f: 2 }, { id: 'cls', x: 846, y: 436, w: 240, fn: classroom, f: 2 },
  { id: 'lib', x: 424, y: 606, w: 340, fn: library, f: 1 }, { id: 'lob', x: 846, y: 606, w: 240, fn: lobby, f: 1 }];
const LBL = { con: ['Конференц-зал', 'Конференц-зал', 'Conference hall'], ldr: ['Лидерлер', 'Лидеры', 'Leaders'], cow: ['Коворкинг', 'Коворкинг', 'Coworking'], cls: ['Курстар', 'Курсы', 'Courses'], lib: ['Китепкана', 'Библиотека', 'Library'], lob: ['Кире бериш', 'Вход', 'Entrance'] };
const ZC = { con: '#4A6B5D', ldr: '#8A5A7A', cow: '#4A6A8A', cls: '#B7791F', lib: '#C86D51', lob: '#2C3A4F' };

function room(r, i) {
  const [ky, ru, en] = LBL[r.id];
  return `<g class="room" data-room="${r.id}" transform="translate(${r.x} ${r.y})"><g class="rin">${r.fn(r.w)}`
    + `<rect class="off" style="--i:${i}" width="${r.w}" height="${H}" fill="#14161d"/></g>`
    + `<g class="tag"><rect x="8" y="6" rx="10" height="20" width="96" fill="#fffdf8" stroke="${ZC[r.id]}" stroke-width="1.5"/><circle cx="19" cy="16" r="4" fill="${ZC[r.id]}"/><text x="28" y="20.5" data-ru="${ru}" data-en="${en}">${ky}</text></g></g>`;
}
function side(top, bot) { return `<path class="sd" d="M${X1} ${top}L${X1 + DX} ${top + DY}V${bot + DY}L${X1} ${bot}Z"/>`; }
function sideWin(top) {
  let s = '';
  [[1108, 1120], [1126, 1138]].forEach(([a, b]) => { const ya = top + 40 + DY * (a - X1) / DX, yb = top + 40 + DY * (b - X1) / DX; s += `<path class="win" d="M${a} ${r1(ya)}L${b} ${r1(yb)}V${r1(yb + 80)}L${a} ${r1(ya + 80)}Z"/>`; });
  return s;
}
function floor(f, top) {
  const rs = ROOMS.filter(r => r.f === f);
  let s = `<g class="fl" style="--d:${(3 - f) * .22 + .1}s;--y0:${f === 1 ? 90 : -160}px">`
    + `<rect class="fac" x="${X0}" y="${top}" width="${X1 - X0}" height="170"/>` + side(top, top + 170) + (f === 1 ? '' : sideWin(top))
    + `<rect class="slab" x="${X0}" y="${top}" width="${X1 - X0}" height="16"/><path class="slabS" d="M${X1} ${top}L${X1 + DX} ${top + DY}V${top + DY + 16}L${X1} ${top + 16}Z"/>`
    + `<rect class="shaft" x="778" y="${top + 16}" width="54" height="154"/><path d="M786 ${top + 16}V${top + 170}M824 ${top + 16}V${top + 170}" stroke="#8a7a68" stroke-opacity=".5" stroke-width="2"/>`
    + `<circle cx="805" cy="${top + 32}" r="10" fill="#2C3A4F"/><text class="fno" x="805" y="${top + 36.5}">${f}</text>`
    + rs.map(r => room(r, ROOMS.indexOf(r))).join('') + '</g>';
  return s;
}

function sky() {
  let st = ''; for (let i = 0; i < 26; i++) st += `<circle class="tw" style="--i:${i % 7}" cx="${r1(300 + rnd() * 920)}" cy="${r1(110 + rnd() * 330)}" r="${r1(.8 + rnd() * 1.6)}"/>`;
  return `<rect class="skyR" x="260" y="60" width="1000" height="800" fill="url(#gsky)"/>`
    + `<g class="stars">${st}</g>`
    + `<g class="sun"><circle cx="352" cy="196" r="58" fill="#f3c879" opacity=".25"/><circle cx="352" cy="196" r="34" fill="#eeb85c"/></g>`
    + `<g class="moon"><circle cx="352" cy="196" r="28" fill="#e9e1cc"/><circle cx="364" cy="188" r="24" fill="#20232e"/></g>`
    + `<g class="cloud" fill="#fffaf2" opacity=".9"><path d="M470 168a16 16 0 0 1 30-8 20 20 0 0 1 36 6 12 12 0 0 1 2 22h-64a10 10 0 0 1-4-20z"/></g>`
    + `<g class="cloud c2" fill="#fffaf2" opacity=".75"><path d="M1040 140a12 12 0 0 1 24-6 16 16 0 0 1 28 5 10 10 0 0 1 2 18h-50a8 8 0 0 1-4-17z"/></g>`;
}
function landscape() {
  return `<g class="plx" data-d="6"><path class="mtF" d="M260 640L330 560 372 590 450 500 520 560 600 470 690 540 760 480 860 560 940 470 1030 540 1100 490 1180 560 1260 520V780H260Z"/>`
    + `<path class="snow" d="M450 500l-22 26 12-4 10 8 8-10 14 6zM600 470l-24 30 14-6 10 10 10-12 14 4zM940 470l-22 26 12-4 10 8 10-10 12 4zM1100 490l-18 22 10-3 8 6 8-8 12 3z"/>`
    + `<path class="mtN" d="M260 700Q400 640 560 690T900 680T1260 670V800H260Z"/></g>`;
}
function poplar(x, b, h, cls = '') {
  return `<g class="pop ${cls}" style="--i:${r1(rnd() * 3)}"><path d="M${x} ${b}V${b - h * .3}" stroke="#6b5040" stroke-width="4"/><path class="tr" d="M${x} ${b - h}c-14 ${h * .25}-15 ${h * .55}-11 ${h * .78}q11 6 22 0c4-${h * .23} 3-${h * .53}-11-${h * .78}z"/><path class="tr2" d="M${x} ${b - h}c6 ${h * .25} 9 ${h * .55} 9 ${h * .78}q-6 4-9 3z"/></g>`;
}
function roof() {
  let orn = '';
  for (let x = X0 + 20; x < X1 - 20; x += 46) orn += `<path d="M${x} 246V238M${x} 238c0-8-10-9-12-3-1.5 4.5 4 6 6 2.5M${x} 238c0-8 10-9 12-3 1.5 4.5-4 6-6 2.5"/>`;
  return `<g class="fl" style="--d:.85s;--y0:-200px"><path class="rtop" d="M${X0} 226H${X1}L${X1 + DX} ${226 + DY}H${X0 + DX}Z"/><path class="sd" d="M${X1} 226L${X1 + DX} ${196}V${250 + DY}L${X1} 250Z"/>`
    + `<rect class="par" x="${X0}" y="226" width="${X1 - X0}" height="24"/><g fill="none" stroke="#D9A55A" stroke-width="2.2" stroke-linecap="round">${orn}</g>`
    + `<path d="M520 214v-14M1000 214v-14" stroke="#7a6a58" stroke-width="3"/><circle cx="520" cy="196" r="9" fill="#5f8a5c"/><circle cx="1000" cy="196" r="9" fill="#5f8a5c"/><rect x="512" y="204" width="16" height="12" rx="2" fill="#a65a43"/><rect x="992" y="204" width="16" height="12" rx="2" fill="#a65a43"/></g>`
    + `<g class="fl sign" style="--d:1.1s;--y0:-120px"><path d="M700 212v-30M840 212v-30" stroke="#5a4e44" stroke-width="5"/><rect x="636" y="130" width="268" height="58" rx="14" fill="#2C3A4F"/><rect x="636" y="130" width="268" height="58" rx="14" fill="none" stroke="#D9A55A" stroke-width="2" stroke-opacity=".6"/>`
    + `<use href="#mark" x="648" y="137" width="50" height="44" color="#fffaf2"/><text class="signT" x="706" y="168" textLength="138" lengthAdjust="spacingAndGlyphs">AITMATOV</text><text class="signH" x="852" y="166" textLength="40" lengthAdjust="spacingAndGlyphs">HUB</text></g>`;
}
function ground() {
  return `<g class="fl" style="--d:0s;--y0:60px"><rect class="plinth" x="${X0 - 6}" y="760" width="${X1 - X0 + 12}" height="16" rx="3"/><path class="slabS" d="M${X1 + 6} 760L${X1 + DX} ${760 + DY}V${776 + DY}L${X1 + 6} 776Z"/></g>`;
}
function entrance() {
  const by = x => 760 + DY * (x - X1) / DX;
  return `<g class="fl" style="--d:.1s;--y0:90px"><path class="door" d="M1112 ${r1(by(1112))}L1134 ${r1(by(1134))}V${r1(by(1134) - 64)}L1112 ${r1(by(1112) - 64)}Z"/><path d="M1123 ${r1(by(1123))}V${r1(by(1123) - 64)}" stroke="#8a7a68" stroke-width="2"/>`
    + `<path d="M1106 ${r1(by(1106) - 72)}L1144 ${r1(by(1144) - 72)}L1160 ${r1(by(1144) - 64)}L1122 ${r1(by(1106) - 64)}Z" fill="#a65a43"/>`
    + `<path class="step" d="M1108 ${r1(by(1108) + 4)}L1138 ${r1(by(1138) + 4)}L1150 ${r1(by(1138) + 10)}L1120 ${r1(by(1108) + 10)}Z"/><path class="step" d="M1114 ${r1(by(1108) + 12)}L1144 ${r1(by(1138) + 12)}L1158 ${r1(by(1138) + 18)}L1128 ${r1(by(1108) + 18)}Z"/></g>`;
}
function front() {
  return `<path class="grass" d="M260 768H1260V860H260Z"/><path class="plaza" d="M396 776H1104L1200 800 1180 830H360Z"/>`
    + `<path class="path" d="M1160 742q30 20 18 50t40 60h40V742z"/>`
    + `<g class="bike" fill="none" stroke="#2C3A4F" stroke-width="2.5"><circle cx="344" cy="804" r="10"/><circle cx="378" cy="804" r="10"/><path d="M344 804l10-18h16l8 18M354 786l-4-6h-6M370 786l2-6h6" stroke="#C86D51"/></g>`
    + `<g><rect x="560" y="790" width="64" height="6" rx="3" fill="#8f5a33"/><path d="M566 796v12M618 796v12" stroke="#5a4e44" stroke-width="4"/><rect x="560" y="780" width="64" height="6" rx="3" fill="#a8703f"/></g>`
    + `<g class="visitor">${stand(1236, 840, '#4A6A8A', { skin: SK[1], hair: HR[0] })}</g>`
    + `<g class="visitor v2">${stand(1236, 840, '#C86D51', { skin: SK[0], hair: HR[4] })}</g>`
    + `<ellipse class="bush" cx="440" cy="790" rx="34" ry="14"/><ellipse class="bush" cx="1060" cy="806" rx="40" ry="14"/><ellipse class="bush" cx="760" cy="812" rx="30" ry="10"/>`;
}
function cab() {
  return `<g class="cabw"><g id="cab"><rect x="783" y="696" width="44" height="62" rx="4" fill="#D9A55A" opacity=".95"/><rect x="787" y="700" width="36" height="54" rx="2" fill="#f6e7c4"/>${stand(805, 754, '#4A6B5D', { skin: SK[0], hair: HR[1] })}<path d="M805 696V684" stroke="#6b6258" stroke-width="2"/></g></g>`;
}

const art = `<defs><linearGradient id="gsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s1"/><stop offset=".75" class="s2"/></linearGradient></defs>`
  + `<g id="art"><g class="plx" data-d="3">${sky()}</g>${landscape()}`
  + `<g class="plx" data-d="10">${poplar(340, 772, 210)}${poplar(372, 772, 260)}${poplar(398, 776, 180)}${poplar(1176, 760, 230)}${poplar(1204, 770, 190)}</g>`
  + `<g class="bld">${roof()}${floor(3, 250)}${floor(2, 420)}${floor(1, 590)}${cab()}${ground()}${entrance()}</g>`
  + `<g class="plx" data-d="16">${front()}${poplar(1238, 840, 150, 'fg')}</g></g>`;

const HOT = ROOMS.map(r => ({ id: r.id, x: r.x, y: r.y, w: r.w, h: H, f: r.f }));
module.exports = { art, HOT };
if (require.main === module) console.log(art.length);
