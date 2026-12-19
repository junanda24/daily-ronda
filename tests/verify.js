/* Independent verification harness for RONDA! — Jaga Kampung.
 * Loads exported artifact HTML in jsdom, canvas 2d stubbed no-op proxy,
 * rAF stubbed (never fires; logic driven via window.__RONDA__.step).
 * Bot campaign: sensible mixed build must WIN; no towers must LOSE. */
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/tagihkandulu/node_modules/jsdom');
const raw = fs.readFileSync('/home/hatch/workspace/daily-webs/2026-12-20-ronda/src/index.html', 'utf8');
let pass = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { pass++; console.log('PASS  ' + name); }
  else { fail++; console.log('FAIL  ' + name + (extra ? ' — ' + extra : '')); }
}
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push('jsdomError: ' + (e.detail && e.detail.message || e.message || e)));
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

function load() {
  const dom = new JSDOM(raw, {
    url: 'https://localhost/', runScripts: 'dangerously', pretendToBeVisual: false, virtualConsole: vc,
    beforeParse(window) {
      const ctxStub = new Proxy({}, { get: (t, p) => {
        if (p === 'canvas') return {};
        if (p === 'measureText') return () => ({ width: 10 });
        if (p === 'createLinearGradient' || p === 'createRadialGradient') return () => ({ addColorStop() {} });
        return typeof p === 'string' ? (() => {}) : undefined;
      }, set: () => true });
      window.HTMLCanvasElement.prototype.getContext = () => ctxStub;
      window.requestAnimationFrame = () => 0;
      window.cancelAnimationFrame = () => {};
      window.scrollTo = () => {};
    }
  });
  return dom.window;
}

const w = load();
const R = w.__RONDA__, S = w.S;
check('API __RONDA__ ada', !!R && ['step','startGame','placeTower','upgradeTower','sellTower','startWave'].every(k => typeof R[k] === 'function'));
check('state S ada', !!S && typeof S === 'object');
check('canvas ada', !!w.document.querySelector('canvas'));
const bodyText = w.document.body.textContent;
check('copy tower lengkap', ['Warga Senter','Kentongan','Anjing Kampung','Mercon'].every(t => bodyText.includes(t)));
check('copy musuh + tuyul', bodyText.includes('Tuyul') && bodyText.includes('Bos Maling'));
check('tanpa lorem ipsum', !/lorem ipsum/i.test(bodyText));
check('menu awal', S.screen === 'menu', S.screen);

// Angka spec
const T = R.TOWERS, E = R.ENEMIES;
const tget = id => Array.isArray(T) ? T.find(t => t.id === id) : T[id];
const eget = id => Array.isArray(E) ? E.find(e => e.id === id) : E[id];
check('senter 50/9dmg', tget('senter').cost === 50 && tget('senter').damage === 9, JSON.stringify(tget('senter')));
check('kentongan 85 anti-tuyul', tget('kentongan').cost === 85);
check('anjing 75', tget('anjing').cost === 75 && tget('anjing').damage === 16);
check('mercon 130', tget('mercon').cost === 130 && tget('mercon').damage === 34);
check('jemuran HP34', eget('jemuran').hp === 34);
check('bos HP1400 bocor5', eget('bos').hp === 1400 && (eget('bos').leak === 5 || eget('bos').damage === 5 || eget('bos').lives === 5), JSON.stringify(eget('bos')));
check('10 gelombang', Array.isArray(R.WAVES) && R.WAVES.length === 10, 'len=' + (R.WAVES || []).length);
const lastWave = R.WAVES[9].map(x => typeof x === 'string' ? x : (x.id || x.type));
check('bos di gelombang 10', lastWave.includes('bos'), lastWave.join(','));
const waveIds = n => R.WAVES[n].map(x => typeof x === 'string' ? x : (x.id || x.type));
check('gelombang 1 cuma jemuran', waveIds(0).every(id => id === 'jemuran') && waveIds(0).length >= 5, waveIds(0).join(','));
check('tuyul muncul mulai gelombang 3', !waveIds(0).includes('tuyul') && !waveIds(1).includes('tuyul') && waveIds(2).includes('tuyul'));

// Ekonomi dasar
R.startGame();
check('mulai: kas 220 nyawa 20', S.kas === 220 && S.nyawa === 20, S.kas + '/' + S.nyawa);
check('layar playing', S.screen === 'playing', S.screen);
check('pasang di jalur ditolak', R.placeTower('senter', 3, 1) === false && S.kas === 220, 'kas=' + S.kas);
check('pasang senter (6,2)', R.placeTower('senter', 6, 2) === true && S.kas === 170, 'kas=' + S.kas);
check('sel terisi ditolak', R.placeTower('anjing', 6, 2) === false && S.kas === 170);
check('upgrade senter biaya 35', R.upgradeTower(6, 2) === true && S.kas === 135, 'kas=' + S.kas);
check('jual kembali 70% dari 85 = 60', R.sellTower(6, 2) === true && S.kas === 195, 'kas=' + S.kas);
check('tower tak dikenal ditolak', R.placeTower('naga', 0, 0) === false && S.kas === 195);

// Bot kampanye: campuran 4 tower di tikungan gang + upgrade bertahap
function campaign(wishlist, upgradeCells) {
  const win = load();
  const r = win.__RONDA__, s = win.S;
  r.startGame();
  const bought = new Set();
  let guard = 0;
  while (s.screen === 'playing' && guard++ < 40) {
    // belanja sebelum gelombang
    let progress = true;
    while (progress) {
      progress = false;
      for (const [type, c, row] of wishlist) {
        const key = type + c + ',' + row;
        if (bought.has(key)) continue;
        const cost = (Array.isArray(r.TOWERS) ? r.TOWERS.find(t => t.id === type) : r.TOWERS[type]).cost;
        if (s.kas >= cost && r.placeTower(type, c, row)) { bought.add(key); progress = true; }
      }
      if (!progress && upgradeCells) {
        for (const [c, row] of upgradeCells) {
          if (s.kas >= 160 && r.upgradeTower(c, row)) { progress = true; break; }
        }
      }
    }
    if (!r.startWave()) break;
    let steps = 0;
    while (s.screen === 'playing' && s.waveActive && steps++ < 6000) r.step(0.1);
  }
  return { s, bought: bought.size };
}

const wishlist = [
  ['senter', 6, 2], ['anjing', 2, 5], ['kentongan', 6, 6], ['senter', 2, 8],
  ['mercon', 6, 9], ['senter', 4, 3], ['anjing', 4, 6], ['kentongan', 4, 8],
  ['mercon', 3, 2], ['senter', 6, 5], ['anjing', 2, 2], ['kentongan', 2, 9],
];
const upCells = wishlist.map(([, c, r]) => [c, r]);
const bot = campaign(wishlist, upCells);
console.log('BOT campuran: screen=' + bot.s.screen + ' wave=' + bot.s.wave + ' nyawa=' + bot.s.nyawa +
  ' kas=' + bot.s.kas + ' caught=' + bot.s.caught + ' score=' + bot.s.score + ' towers=' + bot.bought);
check('bot campuran MENANG', bot.s.screen === 'win', bot.s.screen + ' wave=' + bot.s.wave + ' nyawa=' + bot.s.nyawa);
check('bot nyawa tersisa > 0', bot.s.nyawa > 0, 'nyawa=' + bot.s.nyawa);
check('skor bot masuk akal', bot.s.score > 500, 'score=' + bot.s.score);

// Tanpa tower harus kalah
const noTower = campaign([], null);
console.log('BOT kosong: screen=' + noTower.s.screen + ' wave=' + noTower.s.wave + ' nyawa=' + noTower.s.nyawa);
check('tanpa tower KALAH', noTower.s.screen === 'gameover', noTower.s.screen);
check('kalah sebelum/saat gelombang 6', noTower.s.wave <= 6, 'wave=' + noTower.s.wave);

// Main lagi setelah kalah
const w2 = load();
w2.__RONDA__.startGame();
check('restart bersih', w2.S.kas === 220 && w2.S.nyawa === 20 && w2.S.towers.length === 0);

check('0 error jsdom/console', errors.length === 0, errors.slice(0, 3).join(' | '));
console.log('\n' + pass + '/' + (pass + fail) + ' hijau');
process.exit(fail ? 1 : 0);
