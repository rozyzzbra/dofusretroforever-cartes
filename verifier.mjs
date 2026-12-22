// verifier.mjs : se promene sur toutes les cartes copiees par telecharger.py et note les bugs (hors ligne).
//   node verifier.mjs [--cache DOSSIER] [--sortie DOSSIER] [--carte ID]
// Les deplacements utilisent le moteur du client (vekah.wasm) : memes cases, memes chemins qu'en jeu.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const CACHE = arg('cache', path.join(ICI, 'cache')), SORTIE = arg('sortie', path.join(ICI, 'rapport'));
const json = f => JSON.parse(fs.readFileSync(path.join(CACHE, f), 'utf8'));

// ---------- donnees du site
const monde = json('index.json'), tuiles = json('tiles.json'), minimap = json('minimap.json'), arenes = json('arena.json');
const etat = json('etat.json');
// Donnees Retro classiques, en second avis seulement (facultatif) : sorties d'origine et images d'origine.
const fRef = path.join(ICI, 'reference-retro.json');
const ref = fs.existsSync(fRef) ? JSON.parse(fs.readFileSync(fRef, 'utf8')) : { sorties: {}, sols: [], objets: [] };
const solsRef = new Set(ref.sols), objetsRef = new Set(ref.objets);
const vides = new Set(ref.vides);   // images vides dans Retro : leur absence ne se voit pas
const client = fs.readFileSync(path.join(CACHE, 'client.js'), 'utf8');
const release = json('version.json').release;
const SOLEILS = new Set([1029, 1030, 4088]);
const OPPOSE = { west: 'east', east: 'west', north: 'south', south: 'north' };
const FR = { west: 'ouest', east: 'est', north: 'nord', south: 'sud' };

// Corrections que le client applique lui-meme au chargement : on les lit dans son code pour ne pas
// signaler des defauts deja rattrapes.
{
  const e = monde[10279]?.[9]?.find(x => x[0] === 392 && x[3] === 10330);
  if (e && monde[10321]) e[3] = 10321;
  const bloc = client.match(/i&&e\[10321\]&&\(i\[3\]=10321\),([^}]*)\}catch/);
  if (!bloc) console.log('ATTENTION : corrections du client introuvables, son code a change (voir G3 dans client.js)');
  for (const m of (bloc?.[1] ?? '').matchAll(/\((\d+),(\d+),(\d+),(\d+)(?:,(\d+))?\)/g)) {
    const [d, a, c, u, f = 453] = m.slice(1).map(x => x && +x), v = monde[d], w = monde[c];
    if (!v?.[3] || !w?.[3] || v[6] !== f || w[6] !== f) continue;
    const dx = w[4] - v[4], dy = w[5] - v[5];
    if (Math.abs(dx) + Math.abs(dy) !== 1) continue;
    (v[9] ??= []).some(x => x[0] === a) || v[9].push([a, dx, dy, c]);
    (w[9] ??= []).some(x => x[0] === u) || w[9].push([u, -dx, -dy, d]);
  }
}
// Soleils speciaux et cartes coupees en plusieurs morceaux (table H3 du client).
const special = new Map();
for (const l of (client.match(/\bH3=`([^`]*)`/)?.[1] ?? '').trim().split('\n')) {
  const i = l.indexOf(':'); if (i > 0) special.set(+l.slice(0, i), l.slice(i + 1));
}
if (!special.size) console.log('ATTENTION : table des soleils speciaux introuvable dans client.js');

const direction = (dx, dy, de, vers) => de === 10273 && vers === 10337 ? 'south' : de === 10337 && vers === 10273 ? 'north'
  : dx < 0 ? 'west' : dx > 0 ? 'east' : dy < 0 ? 'north' : 'south';
function sorties(id) {
  const e = monde[id]; if (!e) return [];
  const l = (e[9] ?? []).map(([cell, dx, dy, to]) => ({ cell, to, dir: direction(dx, dy, id, to), dx, dy, soleil: false }));
  for (const n of special.get(id)?.split(',') ?? []) {
    const m = /^(\d+)([>*])(\d+)/.exec(n); if (!m || m[2] !== '*' || !monde[m[3]]) continue;
    if (!l.some(x => x.cell === +m[1] && x.to === +m[3]))
      l.push({ cell: +m[1], to: +m[3], dir: direction(monde[m[3]][4] - e[4], monde[m[3]][5] - e[5], id, +m[3]), soleil: true });
  }
  return l;
}

// ---------- moteur du client
const moteur = (await WebAssembly.instantiate(fs.readFileSync(path.join(CACHE, 'vekah.wasm')), {})).instance.exports;
const enc = new TextEncoder();
function charger(texte, largeur) {
  const d = enc.encode(texte), a = moteur.reserve_map_input(d.length);
  if (!a) throw Error('taille refusee');
  new Uint8Array(moteur.memory.buffer, a, d.length).set(d);
  const n = moteur.load_map(largeur); if (!n) throw Error('carte refusee');
  const u = new Int32Array(moteur.memory.buffer, moteur.map_frame(), n * 9);
  return Array.from({ length: n }, (_, i) => [...u.subarray(i * 9, i * 9 + 9)]);   // [x2,y2,niveau,pente,drapeaux,sol,obj1,obj2,options]
}
function arrive(a, b) {
  if (a === b) return true;
  const n = moteur.route(a, b, 0, 500, 1);
  return n > 0 && new Uint16Array(moteur.memory.buffer, moteur.route_cells(), n)[n - 1] === b;
}
const nomCarte = id => minimap.maps[id]?.label ?? minimap.zones[monde[id]?.[6]]?.label ?? '';
const HASH = /^[a-zA-Z0-9_-]*$/;

// ---------- controles
const TYPES = {
  fichier: ['grave', 'Fichier de carte absent ou refusé par le jeu'],
  taille: ['moyen', 'Fichier de carte de mauvaise taille'],
  sortie_inconnue: ['grave', 'Sortie vers une carte qui n’existe pas'],
  sortie_bloquee: ['grave', 'Sortie posée sur une case où on ne peut pas marcher'],
  soleil_bloque: ['verifier', 'Passage spécial posé sur une case bloquée (à tester en jeu)'],
  case_morte: ['verifier', 'Case de sortie bloquée, mais une autre marche à côté'],
  sortie_isolee: ['grave', 'Sortie qu’on ne peut pas atteindre à pied depuis les autres'],
  decor: ['moyen', 'Décor manquant (image absente du jeu)'],
  image: ['moyen', 'Image annoncée mais introuvable sur le site'],
  sens: ['moyen', 'Sortie dans la mauvaise direction'],
  retour_oublie: ['moyen', 'Soleil sans sortie côté client : cliquer sur le bord risque de ne rien faire (retour absent)'],
  sortie_absente: ['moyen', 'Soleil sans sortie côté client : cliquer sur le bord risque de ne rien faire (absent dans les deux sens)'],
  sortie_morte: ['grave', 'Sortie morte, testé en jeu : on va sur la case et rien ne se passe'],
  sortie_fausse: ['grave', 'Sortie qui mène à la mauvaise carte, testé en jeu'],
  sortie_loin: ['verifier', 'Soleil qui mène à une carte extérieure éloignée dans Retro'],
  sans_retour: ['verifier', 'Aller sans retour'],
  soleil_doute: ['verifier', 'Soleil qui ne correspond à aucune sortie connue'],
  decor_origine: ['verifier', 'Décor manquant, déjà absent du jeu d’origine'],
  cul_de_sac: ['verifier', 'On entre à pied mais aucune sortie à pied'],
  voisine: ['verifier', 'Carte voisine affichée différente de la sortie'],
  minicarte: ['verifier', 'Coordonnées différentes entre la carte et la mini-carte'],
  arene: ['moyen', 'Carte de combat différente de la carte du monde'],
};
const trouves = [], controleRetour = new Set();
const note = (type, id, detail, cases = []) => trouves.push({ type, id: +id, detail, cases });
const ids = Object.keys(monde).map(Number), seul = arg('carte');
const entrees = new Map();
for (const id of ids) for (const s of sorties(id)) entrees.set(s.to, (entrees.get(s.to) ?? new Set()).add(id));
const plans = new Map(), utilisees = new Map();
let faites = 0, cases = 0, trajets = 0;

for (const id of seul ? [+seul] : ids) {
  const e = monde[id], [w, h, fond, dehors, x, y, , ouest, est, , portes, morts] = e, f = path.join(CACHE, 'cells', id + '.txt');
  if (!fs.existsSync(f)) { note('fichier', id, etat.absents.includes(id) ? 'le fichier de la carte est absent du site (404)' : 'fichier non copié'); continue; }
  const t = fs.readFileSync(f, 'utf8').trim(), attendu = 10 * (w * h + (w - 1) * (h - 1));
  if (t.length !== attendu || !HASH.test(t)) { note('taille', id, `${t.length} caractères au lieu de ${attendu} pour ${w}x${h}`); continue; }
  let c; try { c = charger(t, w); } catch (x) { note('fichier', id, x.message); continue; }
  faites++; cases += c.length;
  const marche = n => !!c[n] && (c[n][4] & 3) === 3, ss = sorties(id), decl = new Set(ss.map(s => s.cell));
  plans.set(id, { w, h, p: c.map(k => (k[4] & 1) ? (k[4] & 2 ? '1' : k[4] & 4 ? '2' : '3') : '0').join('') });

  // decor : le client saute sans rien dire une image absente de tiles.json
  const manque = new Map();
  const tuile = (cle, n) => { if (vides.has(cle)) return; if (!tuiles[cle]) manque.set(cle, [...(manque.get(cle) ?? []), n]); else utilisees.set(tuiles[cle][0], id); };
  if (fond && !([631, 632].includes(fond) && tuiles['o' + fond])) tuile('g' + fond, -1);
  c.forEach((k, n) => {
    if (!(k[4] & 1)) return;
    if (k[5] && !(k[5] >= 1e4)) tuile('g' + k[5], n);
    for (const o of [k[6], k[7]]) if (o && o !== 515 && o < 1e4) tuile('o' + o, n);
  });
  for (const [cle, n] of manque) note(ref.sols.length && !(cle[0] === 'g' ? solsRef : objetsRef).has(+cle.slice(1)) ? 'decor_origine' : 'decor', id, `${n[0] < 0 ? 'fond' : cle[0] === 'g' ? 'sol' : 'objet'} ${cle.slice(1)} (${n[0] < 0 ? 'toute la carte' : n.length + ' case' + (n.length > 1 ? 's' : '')})`, n.filter(v => v >= 0));

  // sorties
  for (const s of ss) {
    if (!monde[s.to]) { note('sortie_inconnue', id, `case ${s.cell} vers la carte ${s.to}`, [s.cell]); continue; }
    if (!marche(s.cell)) {
      const bis = ss.filter(o => o.to === s.to && marche(o.cell)).map(o => o.cell);
      note(bis.length ? 'case_morte' : s.soleil ? 'soleil_bloque' : 'sortie_bloquee', id, `case ${s.cell} (${FR[s.dir]}) vers la carte ${s.to}${bis.length ? ` ; la case ${bis.join(', ')} y mène aussi et marche` : ', aucune autre case n’y mène'}`, [s.cell]);
    }
    const d = monde[s.to];
    if (d[6] === e[6] && !s.soleil && Math.abs(d[4] - x) + Math.abs(d[5] - y) === 1 && (Math.sign(d[4] - x) !== Math.sign(s.dx) || Math.sign(d[5] - y) !== Math.sign(s.dy)))
      note('sens', id, `case ${s.cell} : sortie ${FR[s.dir]}, mais la carte ${s.to} est en ${d[4]},${d[5]} (ici ${x},${y})`, [s.cell]);
  }
  for (const to of new Set(ss.map(s => s.to))) if (monde[to] && !sorties(to).some(r => r.to === id)) {
    const cs = ss.filter(s => s.to === to).map(s => s.cell), autre = sorties(to).find(r => r.dir === OPPOSE[ss.find(s => s.to === to).dir] && monde[r.to]);
    const org = Object.entries(ref.sorties[to] ?? {}).filter(([, v]) => v[0] === id).map(([n]) => +n);
    const suite = autre ? ` ; en revenant on arrive sur ${autre.to} (${monde[autre.to][4]},${monde[autre.to][5]})` : '';
    const pris = org.length && org.every(n => sorties(to).some(o => o.cell === n));   // la case mene deja ailleurs
    if (org.length && !pris) note('retour_oublie', to, `pas de sortie vers ${id} (${x},${y}) alors que ${id} mène ici ; dans Retro la sortie est case ${org.join(', ')}${suite}`, org);
    else note('sans_retour', id, `vers ${to} (${monde[to][4]},${monde[to][5]}), qui n’a pas de sortie vers ici${suite}`, cs);
  }
  if (dehors && !ss.length && entrees.has(id)) note('cul_de_sac', id, 'on y arrive depuis ' + [...entrees.get(id)].join(', '));

  // trajets a pied entre sorties, avec le moteur du client (portes et soleils ne se traversent pas)
  const ferme = new Set([...decl, ...(portes ?? [])]);
  c.forEach((k, n) => { if (SOLEILS.has(k[6]) || SOLEILS.has(k[7])) ferme.add(n); });
  for (const n of ferme) if (c[n]?.[4] & 2) moteur.walking_edge(n, 1);
  const ok = [...new Set(ss.map(s => s.cell))].filter(marche);
  if (ok.length > 1 && !special.get(id)?.includes('@')) {
    const groupes = [];
    for (const n of ok) { const g = groupes.find(g => { trajets++; return arrive(g[0], n) || arrive(n, g[0]); }); g ? g.push(n) : groupes.push([n]); }
    groupes.sort((a, b) => b.length - a.length);
    for (const g of groupes.slice(1)) note('sortie_isolee', id, `case${g.length > 1 ? 's' : ''} ${g.join(', ')} vers ${[...new Set(g.map(n => ss.find(s => s.cell === n).to))].join(', ')}, coupée${g.length > 1 ? 's' : ''} de ${groupes[0].join(', ')}`, g);
  }

  // soleils visibles sans sortie (le client masque ceux de la liste « morts » et ceux des sorties, dehors seulement)
  if (dehors) {
    const s = []; c.forEach((k, n) => { if ((k[4] & 1) && (SOLEILS.has(k[6]) || SOLEILS.has(k[7])) && !decl.has(n) && !(morts ?? []).includes(n) && !(portes ?? []).includes(n)) s.push(n); });
    // l'index du site ne donne que les sorties entre cartes exterieures : un soleil de maison ou de grotte est normal
    const loin = [];
    for (const n of s) {
      const to = ref.sorties[id]?.[n]?.[0], v = monde[to]; if (!v?.[3] || ss.some(o => o.to === to)) continue;
      controleRetour.add(id + '>' + to);
      if (Math.abs(v[4] - x) + Math.abs(v[5] - y) !== 1) loin.push([n, to]);
      else if (!sorties(to).some(o => o.to === id)) note('sortie_absente', id, `case ${n} : dans Retro elle mène à ${to} (${v[4]},${v[5]}), aucune sortie ni dans un sens ni dans l’autre`, [n]);
    }
    if (loin.length) note('sortie_loin', id, loin.map(([n, to]) => `case ${n} vers ${to} (${monde[to][4]},${monde[to][5]})`).join(', '), loin.map(l => l[0]));
    const d = s.filter(n => !ref.actions?.[id]?.includes(n));
    if (d.length) note('soleil_doute', id, `case${d.length > 1 ? 's' : ''} ${d.join(', ')}`, d);
  }

  // voisines et mini-carte
  for (const [v, d] of [[ouest, 'west'], [est, 'east']]) if (v && dehors) {
    const vers = [...new Set(ss.filter(s => s.dir === d).map(s => s.to))];
    if (!monde[v]) note('voisine', id, `voisine ${FR[d]} ${v} inconnue`);
    else if (vers.length && !vers.includes(v)) note('voisine', id, `à l’${FR[d]} on voit ${v} mais on sort vers ${vers.join(', ')}`);
  }
  const m = minimap.maps[id];
  if (m && dehors && (m.x !== x || m.y !== y)) note('minicarte', id, `carte ${x},${y} ; mini-carte ${m.x},${m.y}`);
}
for (const a of arenes) {
  const f = path.join(CACHE, 'cells', a.id + '.txt');
  if (!monde[a.id]) continue;
  if (fs.existsSync(f)) { const t = fs.readFileSync(f, 'utf8').trim(); let d = 0; for (let i = 0; i < a.cells.length; i += 10) d += a.cells.slice(i, i + 10) !== t.slice(i, i + 10); if (d) note('arene', a.id, `${d} case(s) différentes`); }
}

// images annoncees par le jeu mais absentes du site (liste faite par : telecharger.py --tuiles)
const fTuiles = path.join(CACHE, 'tuiles-absentes.json');
if (fs.existsSync(fTuiles) && !seul) for (const t of JSON.parse(fs.readFileSync(fTuiles, 'utf8'))) if (utilisees.has(t)) note('image', utilisees.get(t), `image ${t}.webp`);

// resultats des essais en jeu (tests-en-jeu.csv : carte;case;vers;resultat)
{ const f = path.join(ICI, 'tests-en-jeu.csv'), essais = new Map();
  if (fs.existsSync(f)) for (const l of fs.readFileSync(f, 'utf8').trim().split(/\r?\n/).slice(1)) { const [id, n, , r] = l.split(';'); essais.set(id + ':' + n, r); }
  for (const t of trouves) if (t.type === 'retour_oublie' || t.type === 'sortie_absente') {
    const r = t.cases.map(n => essais.get(t.id + ':' + n)).find(Boolean); if (!r) continue;
    if (r === 'rien') t.type = 'sortie_morte'; else if (r.startsWith('mauvaise')) t.type = 'sortie_fausse';
    t.detail += ` ; essai en jeu : ${r}`;
  } }

// ---------- resultats
fs.mkdirSync(SORTIE, { recursive: true });
const par = {}; for (const t of trouves) (par[t.type] ??= []).push(t);
console.log(`${faites}/${ids.length} cartes, ${cases} cases, ${trajets} trajets, version ${release.slice(0, 10)}`);
for (const k in TYPES) if (par[k]) console.log(String(par[k].length).padStart(6), k.padEnd(16), par[k].slice(0, 4).map(t => t.id + ' ' + t.detail).join(' | ').slice(0, 330));
fs.writeFileSync(path.join(SORTIE, 'bugs.json'), JSON.stringify({ release, faites, total: ids.length, trajets, trouves }));
if (!seul) fs.writeFileSync(path.join(CACHE, 'tuiles-utilisees.json'), JSON.stringify([...utilisees.keys()].sort()));

// recoupement : les retours absents doivent aussi etre vus en partant des soleils
{ const r = trouves.filter(t => t.detail.startsWith('pas de sortie vers ')), k = r.filter(t => controleRetour.has(t.id + '>' + /vers (\d+)/.exec(t.detail)[1]));
  console.log(`recoupement : ${k.length}/${r.length} retours absents retrouvés par les soleils`, r.filter(t => !k.includes(t)).map(t => t.id + ' ' + t.detail)); }
const csv = v => `"${String(v).replace(/"/g, '""')}"`;
fs.writeFileSync(path.join(SORTIE, 'bugs.csv'), '\ufeff' + ['gravite;type;carte;x;y;sous-zone;lieu;detail;cases',
  ...trouves.map(t => { const e = monde[t.id] ?? []; return [TYPES[t.type][0], TYPES[t.type][1], t.id, e[4], e[5], e[6], nomCarte(t.id), t.detail, t.cases.join(' ')].map(csv).join(';'); })].join('\r\n'));
const vus = new Set(trouves.map(t => t.id));
const donnees = { release, date: etat.fin, faites, total: ids.length, dehors: ids.filter(i => monde[i][3]).length, trajets, types: TYPES,
  bugs: trouves.map(t => { const e = monde[t.id] ?? []; return [t.type, t.id, e[4], e[5], e[6], nomCarte(t.id), t.detail, t.cases]; }),
  plans: Object.fromEntries([...plans].filter(([id]) => vus.has(id)).map(([id, p]) => [id, [p.w, p.h, p.p]])),
  sorties: Object.fromEntries([...vus].map(id => [id, sorties(id).map(s => [s.cell, s.to])])) };
fs.writeFileSync(path.join(SORTIE, 'rapport.html'), fs.readFileSync(path.join(ICI, 'modele.html'), 'utf8')
  .replace('/*DONNEES*/null', () => JSON.stringify(donnees).replace(/</g, '\\u003c')));
console.log('rapport :', path.join(SORTIE, 'rapport.html'));
