"""Construit la version à partager avec un autre coureur : python3 outils/essai.py <branche ou version>
Résultat dans relais/public/essai, servi par https://relais-suivi-sante.vercel.app/essai/
Même application que sur le téléphone, avec sa propre base de données et son propre cache. Elle ne change que lorsque ce script est relancé."""
import subprocess,sys,io,tarfile,shutil,pathlib,re
ref=sys.argv[1];ici=pathlib.Path(__file__).resolve().parent;racine=ici.parent;sortie=racine/'relais/public/essai'
t=tarfile.open(fileobj=io.BytesIO(subprocess.run(['git','-C',racine,'archive',ref],capture_output=True,check=True).stdout));shutil.rmtree(sortie,ignore_errors=True);sortie.mkdir(parents=True)
for m in t.getmembers():
    if m.isfile() and (re.fullmatch(r'[^/]+\.(js|css|html|woff2|webmanifest)',m.name) or m.name.startswith('icones/')):
        f=sortie/m.name;f.parent.mkdir(exist_ok=True);f.write_bytes(t.extractfile(m).read())
def change(nom,*R):
    p=sortie/nom;h=p.read_text()
    for a,b in R:
        assert h.count(a)==1,(nom,h.count(a),a);h=h.replace(a,b)
    p.write_text(h)
change('index.html',('<html lang="fr"','<html lang="fr" data-defaut="essentiel"'),("base-uri 'none'","base-uri 'self'"),('<link rel="manifest"','<base href="/essai/"><link rel="manifest"'))
change('moteur.js',("indexedDB.open('suivi-sante',1)","indexedDB.open('suivi-sante-essai',1)"))
sw=sortie/'sw.js';s=sw.read_text();s=s.replace("'suivi-","'essai-");sw.write_text(s);assert "VERSION='essai-" in s and "startsWith('essai-')" in s
print('Version à partager construite depuis',ref)
