"""Construit la version bêta à partir d'une branche : python3 outils/beta.py <branche>
Résultat dans relais/public/beta, servi par https://relais-suivi-sante.vercel.app/beta/
Adresse différente de celle de l'application : la bêta ne partage ni données ni cache avec le téléphone."""
import subprocess,sys,io,tarfile,shutil,pathlib,re,datetime
ref=sys.argv[1];ici=pathlib.Path(__file__).resolve().parent;racine=ici.parent;sortie=racine/'relais/public/beta'
t=tarfile.open(fileobj=io.BytesIO(subprocess.run(['git','-C',racine,'archive',ref],capture_output=True,check=True).stdout));shutil.rmtree(sortie,ignore_errors=True);sortie.mkdir(parents=True)
for m in t.getmembers():
    if m.isfile() and (re.fullmatch(r'[^/]+\.(js|css|html|woff2|webmanifest)',m.name) or m.name.startswith('icones/')) and m.name!='sw.js':
        f=sortie/m.name;f.parent.mkdir(exist_ok=True);f.write_bytes(t.extractfile(m).read())
sha=subprocess.run(['git','-C',racine,'rev-parse','--short',ref],capture_output=True,text=True,check=True).stdout.strip()
def change(h,a,b):
    assert h.count(a)==1,(h.count(a),a);return h.replace(a,b)
p=sortie/'index.html';h=p.read_text()
h=change(h,'<html lang="fr"',f'<html lang="fr" data-defaut="essentiel" data-beta="{datetime.date.today():%d/%m/%Y} · {sha}"')
h=change(h,"base-uri 'none'","base-uri 'self'");h=re.sub(r"connect-src [^;]+;","connect-src 'self';",h)
h=change(h,'<link rel="manifest"','<base href="/beta/"><link rel="manifest"');h=change(h,'<title>','<title>BÊTA · ')
h=change(h,'</head>','<script defer src="demo.js"></script><script defer src="beta.js"></script></head>');p.write_text(h)
with open(sortie/'style.css','a') as f:f.write('\n.bandeau-beta{position:sticky;top:0;z-index:20;background:#FF9675;color:#14263A;text-align:center;font-size:14px;padding:6px 12px}.cache-beta{display:none!important}#accueil button.fichier{border:0;font:inherit;font-weight:650}\n')
for n in ('demo.js','beta.js'):shutil.copy(ici/'beta'/n,sortie/n)
(sortie/'sw.js').write_text("/* La bêta ne garde rien en cache : chaque ouverture charge la dernière version. */\nself.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));\n")
print('Bêta construite depuis',ref,sha)
