"""telecharger.py : copie locale des fichiers publics de cartes du site (lecture seule).

  python -I telecharger.py [--site https://dofusretroforever.com] [--cache DOSSIER] [--debit 40] [--maj] [--tuiles]

N'utilise ni compte, ni cookie, ni la connexion du jeu. Debit limite pour ne pas gener le serveur.
Relancable : seuls les fichiers absents, ou modifies (If-Modified-Since) avec --maj, sont repris.
"""
import argparse, gzip, http.client, json, os, sys, threading, time
from concurrent.futures import ThreadPoolExecutor

ICI = os.path.dirname(os.path.abspath(__file__))
COMMUNS = {'version.json': 'version.json', 'index.json': 'converted/world/index.json', 'arena.json': 'arena-maps.json',
           'tiles.json': 'converted/terrain/tiles.json', 'traits.json': 'converted/terrain/traits.json',
           'interactions.json': 'converted/interactions.json', 'minimap.json': 'converted/minimap/index.json',
           'client.js': 'client.js', 'vekah.wasm': 'vekah_web_client.wasm'}


class Site:
    def __init__(self, base, debit):
        self.hote, self.pas, self.t, self.v, self.stop = base.split('//')[-1].strip('/'), 1 / debit, 0.0, threading.Lock(), None
        self.local = threading.local()

    def lire(self, chemin, depuis=None, methode='GET'):
        """(code, octets). 404 et 304 sont des reponses, pas des pannes ; 403/429 arretent tout."""
        for essai in range(4):
            if self.stop: raise RuntimeError(self.stop)
            with self.v:
                self.t = max(self.t + self.pas, time.monotonic()); attente = self.t - time.monotonic()
            if attente > 0: time.sleep(attente)
            e = {'User-Agent': 'verificateur-cartes/1.0', 'Accept-Encoding': 'gzip'}
            if depuis: e['If-Modified-Since'] = depuis
            try:
                c = getattr(self.local, 'c', None)          # une connexion gardee ouverte par fil
                if c is None: c = self.local.c = http.client.HTTPSConnection(self.hote, timeout=20)
                c.request(methode, '/' + chemin, headers=e); r = c.getresponse(); b = r.read()
                if r.status == 200: return 200, gzip.decompress(b) if b and r.headers.get('Content-Encoding') == 'gzip' else b
                if r.status in (304, 404): return r.status, b''
                if r.status in (401, 403, 429):
                    self.stop = 'le site refuse (%d) : arret, a relancer plus tard' % r.status; raise RuntimeError(self.stop)
            except (OSError, http.client.HTTPException):
                self.local.c = None
            time.sleep(1 + 2 * essai)
        raise RuntimeError('pas de reponse pour ' + chemin)


def main():
    p = argparse.ArgumentParser()
    p.add_argument('--site', default='https://dofusretroforever.com')
    p.add_argument('--cache', default=os.path.join(ICI, 'cache'))
    p.add_argument('--debit', type=float, default=40, help='fichiers par seconde (max 60)')
    p.add_argument('--maj', action='store_true', help='redemander aussi les cartes deja copiees (modifiees depuis ?)')
    p.add_argument('--tuiles', action='store_true', help='verifier que les images utilisees existent (apres verifier.mjs)')
    a = p.parse_args()
    site = Site(a.site, min(a.debit, 60)); os.makedirs(a.cache + '/cells', exist_ok=True)
    if a.tuiles:
        liste = json.load(open(a.cache + '/tuiles-utilisees.json')); t0 = time.time()
        with ThreadPoolExecutor(8) as ex:
            codes = list(ex.map(lambda t: site.lire('converted/terrain/tiles/%s.webp' % t, methode='HEAD')[0], liste))
        mauvais = [t for t, c in zip(liste, codes) if c != 200]
        json.dump(mauvais, open(a.cache + '/tuiles-absentes.json', 'w'))
        print('%d images controlees, %d absentes, %.0f s' % (len(liste), len(mauvais), time.time() - t0), mauvais[:20]); return
    for nom, chemin in COMMUNS.items():
        code, b = site.lire(chemin)
        if code != 200: sys.exit('%s : reponse %d' % (chemin, code))
        open(os.path.join(a.cache, nom), 'wb').write(b)
    ids = sorted(int(x) for x in json.load(open(a.cache + '/index.json', encoding='utf-8')))
    absents, pannes, n, t0 = [], [], [0], time.time()

    def une(i):
        f = '%s/cells/%d.txt' % (a.cache, i); depuis = None
        if os.path.exists(f):
            if not a.maj: return
            depuis = time.strftime('%a, %d %b %Y %H:%M:%S GMT', time.gmtime(os.path.getmtime(f)))
        try: code, b = site.lire('converted/world/cells/%d.txt' % i, depuis)
        except RuntimeError as x: pannes.append((i, str(x))); return
        if code == 404: absents.append(i)
        elif code == 200:
            open(f + '.tmp', 'wb').write(b); os.replace(f + '.tmp', f)
        n[0] += 1
        if n[0] % 1000 == 0: print('%d cartes, %.0f s' % (n[0], time.time() - t0), flush=True)

    with ThreadPoolExecutor(8) as ex: list(ex.map(une, ids))
    json.dump({'absents': sorted(absents), 'pannes': pannes, 'fin': time.strftime('%Y-%m-%d %H:%M')},
              open(a.cache + '/etat.json', 'w'), indent=1)
    print('%d cartes au total, %d fichiers absents (404), %d pannes, %.0f s' % (len(ids), len(absents), len(pannes), time.time() - t0))
    if pannes: print(pannes[0][1]); sys.exit(1)


if __name__ == '__main__': main()
