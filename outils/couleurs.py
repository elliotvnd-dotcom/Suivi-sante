"""Décline les couleurs bleues de style.css en cinq autres palettes, à clarté égale : python3 outils/couleurs.py
Réécrit le bloc entre les deux repères « palettes » de style.css, puis contrôle les contrastes."""
import re,math,pathlib
F=pathlib.Path(__file__).resolve().parent.parent/'style.css'
# nom, teinte, force de la couleur, touche vive
CO=[('foret',158,.95,'#F4BC55'),('lagon',200,.95,'#FFB0A3'),('terre',42,1.15,'#9CCBEA'),('prune',338,1.05,'#F9B872'),('ardoise',262,.28,'#CFE06A')]
def lin(c):return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def gam(c):return 12.92*c if c<=.0031308 else 1.055*c**(1/2.4)-.055
def rvb(h):return [lin(int(h[i:i+2],16)/255) for i in (1,3,5)]
def lch(h):
    r,g,b=rvb(h);l=(.4122214708*r+.5363325363*g+.0514459929*b)**(1/3);m=(.2119034982*r+.6806995451*g+.1073969566*b)**(1/3);s=(.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    a=1.9779984951*l-2.428592205*m+.4505937099*s;B=.0259040371*l+.7827717662*m-.808675766*s
    return .2104542553*l+.793617785*m-.0040720468*s,math.hypot(a,B),math.degrees(math.atan2(B,a))%360
def hexa(L,C,H):
    while True:
        a,b=C*math.cos(math.radians(H)),C*math.sin(math.radians(H));l=(L+.3963377774*a+.2158037573*b)**3;m=(L-.1055613458*a-.0638541728*b)**3;s=(L-.0894841775*a-1.291485548*b)**3
        R=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s]
        if all(-.001<=x<=1.001 for x in R) or C<.002:return '#'+''.join('%02X'%round(255*min(1,max(0,gam(max(0,x))))) for x in R)
        C*=.96
VIFS={'--corail','--h1','--h2'};GARDE={'--color-ok','--color-warn','--color-bad'}
def carte(n,h,k,th):
    if n in GARDE or h=='#FFFFFF':return h
    L,C,H=lch(h)
    if n in VIFS:
        if h=='#FF9675':return k[3]
        l,c,t=lch(k[3]);return hexa(min(L,l),min(C,c),t)
    if not 195<H<285:return h
    if k[0]=='terre' and th=='clair' and .27<L<.5:L=min(.5,L+.065);C*=1.12
    return hexa(L,C*k[2],k[1]+(H-245)*.35)
def lum(h):r,g,b=rvb(h);return .2126*r+.7152*g+.0722*b
def ctr(a,b):a,b=sorted((lum(a),lum(b)),reverse=True);return (a+.05)/(b+.05)
s=F.read_text();A,Z='/* palettes : généré par outils/couleurs.py */\n','/* fin des palettes */\n'
if A in s:s=s[:s.index(A)]+s[s.index(Z)+len(Z):]
clair={};sombre={}
for m in re.finditer(r':root(\[data-theme=sombre\])?\{([^}]*)\}',s):
    d=sombre if m.group(1) else clair
    for n,h in re.findall(r'(--[\w-]+):(#[0-9A-Fa-f]{6})',m.group(2)):d[n]=h.upper()
sombre={**clair,**sombre}
out='';pire=99
for k in [('bleu',0,1,'#FF9675')]+CO:
    for th,d in (('clair',clair),('sombre',sombre)):
        c=dict(d) if k[0]=='bleu' else {n:carte(n,h,k,th) for n,h in d.items()}
        if k[0]!='bleu':out+=f':root[data-couleur={k[0]}][data-theme={th}]{{'+';'.join(f'{n}:{h}' for n,h in c.items() if h!=(d if th=='clair' else clair).get(n) or th=='sombre')+'}\n'
        for t,x,y in (('blanc/haut','#FFFFFF','--haut'),('doux/haut','--haut-doux','--haut'),('texte/fond','--color-fg','--color-bg'),('gris/fond','--color-fg-muted','--color-bg'),('gris/carte','--color-fg-muted','--color-panel'),('fort/carte','--accent','--color-panel'),('bouton','--sur-accent','--accent'),('vif','--sur-corail','--corail'),('vert','--color-ok','--color-panel'),('rouge','--color-bad','--color-panel'),('humeur1','--th','--h1'),('humeur4','--th','--h4'),('humeur5','--t5','--h5')):
            v=ctr(c.get(x,x),c.get(y,y));pire=min(pire,v)
            if v<4.5:print('CONTRASTE',k[0],th,t,round(v,2))
i=s.index('*{box-sizing');F.write_text(s[:i]+A+out+Z+s[i:]);print('contraste le plus faible',round(pire,2))
