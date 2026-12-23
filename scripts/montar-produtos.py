"""Monta src/data/produtos.json a partir do levantamento bruto do Mercado Livre e dos links de afiliado (mesma ordem).
Formato do bruto: id~tipo~marca~modelo~diametro~potencia~pas~velocidades~controle~eficiencia~oscilacao~agua~nota~avaliacoes~preco~img~titulo[~industrial~largura~luz~retratil~cat~btu]"""
import json, re
FONTES={'raw-ml-2026-12-22.txt':'2026-12-22','raw-ml-lote3.txt':'2026-12-22','raw-ml-lote4.txt':'2026-12-22','raw-ml-lote5.txt':'2026-12-22','raw-ml-lote6.txt':'2026-12-23','raw-ml-lote7.txt':'2026-12-23','raw-ml-lote8.txt':'2026-12-23','raw-ml-lote9.txt':'2026-12-23'}
raw=[l.rstrip('\n').split('~')+['@'+d] for f,d in FONTES.items() for l in open(f,encoding='utf8') if l.strip()]
links=[l.strip() for f in ('links1.txt','links2.txt','links3.txt','links4.txt','links5.txt','links6.txt','links7.txt','links8.txt','links9.txt') for l in open(f) if l.strip()]
assert len(raw)==len(links),(len(raw),len(links))
def num(s):
    m=re.search(r'[\d\.,]+',s or ''); return float(m.group().replace('.','').replace(',','.')) if m and m.group().strip('.,') else None
out=[]
for i,(r,link) in enumerate(zip(raw,links)):
    mlb,tipo,marca,modelo,diam,pot,pas,vel,ctrl,efic,osc,agua,nota,aval,preco,img,tit=r[:17]
    conf=r[-1][1:]; r=r[:-1]
    ind,larg,luz,ret,catx,btu,inv,qf=(r[17:25]+['']*8)[:8]
    p={'id':f'v{i}','cat':tipo,'titulo':tit,'marca':marca,'img':'https://http2.mlstatic.com/D_NQ_NP_'+img,
       'link':link if link.startswith('https') else '','url':mlb if mlb.startswith('http') else 'https://www.mercadolivre.com.br/p/'+mlb,
       'nota':float(nota) if nota else None,'avaliacoes':int(aval) if aval else None,
       'preco':float(preco) if preco else None,'conferido':conf,
       'modelo':modelo,'tipo':tipo,'diametro':num(diam),'potencia':(int(num(pot)) if num(pot)==int(num(pot)) else num(pot)) if num(pot) else None,
       'pas':int(num(pas)) if num(pas) else None,'velocidades':int(num(vel)) if num(vel) and num(vel)<20 else None,
       'controle':ctrl=='Sim','oscilacao':osc=='Sim','agua':num(agua),'eficiencia':efic if efic in ('A','B','C','D') else None}
    if ind=='Sim':
        p['industrial']=True
        p['cat']={'parede':'industrial-parede','coluna':'industrial-coluna','mesa':'industrial-chao','climatizador':'climatizador-industrial'}.get(tipo,tipo)
    if larg: p['largura']=num(larg)
    if luz=='Sim': p['luz']=True
    if ret=='Sim': p['retratil']=True
    if catx: p['cat']=catx
    if btu: p['btu']=int(btu)
    if inv=='Sim': p['inverter']=True
    if qf=='Sim': p['quenteFrio']=True
    if p['diametro'] and p['diametro']<=2: p['diametro']=p['diametro']*100  # 1 m -> 100 cm
    if p['diametro']: p['diametro']=round(p['diametro'],2)
    out.append(p)
# Reconferência de preço/nota/avaliações em datas posteriores (MLB~preco~nota~avaliacoes)
import glob
for f in sorted(glob.glob('precos-*.txt')):
    d=f[7:17]
    for l in open(f):
        if not l.strip(): continue
        mlb,pr,nt,av=l.strip().split('~')
        for p in out:
            if p['url'].endswith('/'+mlb):
                if pr=='-': p['preco']=None; p['indisponivel']=True
                elif pr: p['preco']=float(pr)
                if nt: p['nota']=float(nt)
                if av: p['avaliacoes']=int(av)
                p['conferido']=d
json.dump(out,open('../src/data/produtos.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
from collections import Counter; print(Counter(p['cat'] for p in out))
