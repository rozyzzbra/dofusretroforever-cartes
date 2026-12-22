// Applique sorties-interieurs-a-corriger.json aux fichiers converted/world/cells/<carte>.txt
// node appliquer-sorties.mjs <dossier cells>            : essai, n'ecrit rien
// node appliquer-sorties.mjs <dossier cells> --ecrire   : ecrit (faire une copie avant)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const [dir, mode] = process.argv.slice(2);
if (!dir) { console.log('Usage : node appliquer-sorties.mjs <dossier cells> [--ecrire]'); process.exit(1); }
const liste = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'sorties-interieurs-a-corriger.json'), 'utf8'));
let ok = 0, deja = 0, ko = 0; const textes = new Map();
for (const s of liste) {
  const f = path.join(dir, s.carte + '.txt');
  if (!textes.has(f)) textes.set(f, fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
  const t = textes.get(f), c = t[s.position];
  if (c === s.avant) { textes.set(f, t.slice(0, s.position) + s.apres + t.slice(s.position + 1)); ok++; }
  else if (c === s.apres) deja++;
  else { ko++; console.log(`carte ${s.carte} case ${s.case} : caractere inattendu (${c ?? 'fichier absent'}), non modifiee`); }
}
if (mode === '--ecrire') for (const [f, t] of textes) if (t && t !== fs.readFileSync(f, 'utf8')) fs.writeFileSync(f, t);
console.log(`${ok} a corriger, ${deja} deja corrigees, ${ko} en erreur${mode === '--ecrire' ? ' : fichiers ecrits' : ' : essai, rien ecrit'}`);
