"""Ecrit FICHE-sorties-mortes.md et sorties-mortes.csv a partir de tests-en-jeu.csv (python -I fiche.py)."""
import json, os
D=os.path.dirname(os.path.abspath(__file__)); f=lambda *a: os.path.join(D,*a)
idx=json.load(open(f('cache','index.json'))); ref=json.load(open(f('reference-retro.json'),encoding='utf-8'))['sorties']
H="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_"
bugs={b['id']:b for b in json.load(open(f('rapport','bugs.json'),encoding='utf-8'))['trouves']}
NOM={(0,-1):'nord',(0,1):'sud',(1,0):'est',(-1,0):'ouest'}
def marche(i,c):
    s=open(f('cache','cells',i+'.txt')).read().strip(); k=[H.index(x) for x in s[c*10:c*10+10]]
    return bool(k[0]&32) and (k[2]>>3)&7>0
L=[l.split(';') for l in open(f('tests-en-jeu.csv'),encoding='utf-8').read().strip().split('\n')[1:]]
out=[]; alerte=[]
for a,n,b,r in L:
    if '6' in (a,b): continue      # fiche a part
    A,B=idx[a],idx[b]; d=(B[4]-A[4],B[5]-A[5]); arr=ref[a][n][1]
    if d not in NOM or not marche(a,int(n)) or not marche(b,arr) : alerte.append((a,n,b,arr,d))
    out.append((a,n,b,r,d,arr,A,B))
morts=[o for o in out if o[3]=='rien']; reste=[o for o in out if o[3]!='rien']
paires={(o[0],o[2]) for o in out}; double=sum((b,a) in paires for a,b in paires)
T=['# Sorties de cartes mortes sur dofusretroforever.com','',
f'Testé en jeu le 22/12/2026 (données du site : version f8b8256670). **{len(morts)} sorties mortes** : le personnage va sur la case de sortie et rien ne se passe.','',
f'S’y ajoutent les 4 sorties autour de la carte 6 (4,0), dans `FICHE-carte-4-0.md`. Dans {double} cas sur {len(out)}, le passage manque dans les deux sens.','',
'## À corriger','',
'1. Serveur : faire mener chaque case de sortie à la carte et à la case d’arrivée du tableau.',
'2. `converted/world/index.json` : ajouter la ligne de la dernière colonne aux sorties de la carte.','',
'Les destinations et les cases d’arrivée viennent de Retro classique : à relire si vous avez changé une zone exprès.','']
def tab(x,extra=False):
    t=['| Carte | Position | Bord | Case | Doit mener à | Case d’arrivée | '+('Raison |' if extra else 'Ligne d’index |'),'|---|---|---|---|---|---|---|']
    for a,n,b,r,d,arr,A,B in x:
        t.append(f'| {a} | ({A[4]},{A[5]}) | {NOM[d]} | {n} | {b} ({B[4]},{B[5]}) | {arr} | '+(r if extra else f'`[{n}, {d[0]}, {d[1]}, {b}]`')+' |')
    return t
T+=['## Sorties mortes','']+tab(sorted(morts,key=lambda o:(o[6][6],o[6][5],o[6][4])))+['','## Non testées en jeu','',
'Même anomalie dans les données du site (la sortie manque), mais je n’ai pas pu y aller à pied : carte fermée par une sortie morte voisine, ou zone sans accès à pied.','']+tab(reste,True)+['']
open(f('FICHE-sorties-mortes.md'),'w',encoding='utf-8').write('\n'.join(T))
with open(f('sorties-mortes.csv'),'w',encoding='utf-8-sig',newline='') as g:
    g.write('carte;x;y;bord;case;vers;case_arrivee;dx;dy;resultat\n')
    for a,n,b,r,d,arr,A,B in out: g.write(f'{a};{A[4]};{A[5]};{NOM[d]};{n};{b};{arr};{d[0]};{d[1]};{r}\n')
print(len(morts),'mortes',len(reste),'non testees ; a verifier :',alerte)
