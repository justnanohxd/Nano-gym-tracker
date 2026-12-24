import json, subprocess, io, os, sys
from PIL import Image
REPO='/home/claude/liberatedpixelcup/universal-lpc-spritesheet-character-generator'
CACHE='/tmp/lpc/cache'; os.makedirs(CACHE, exist_ok=True)
def blob(path):
    c=os.path.join(CACHE, path.replace('/','__'))
    if not os.path.exists(c):
        r=subprocess.run(['git','-C',REPO,'show','HEAD:'+path],capture_output=True)
        if r.returncode!=0: return None
        open(c,'wb').write(r.stdout)
    return Image.open(c).convert('RGBA')
def pal(material):
    meta=json.load(open(f'{REPO}/palette_definitions/{material}/meta_{material}.json'))
    p=json.load(open(f'{REPO}/palette_definitions/{material}/{material}_ulpc.json'))
    return meta['base'], p
def hexrgb(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def recolor(im, material, target):
    base,p=pal(material)
    if target not in p: raise Exception(f'{material} has no {target}: {list(p)}')
    src=[hexrgb(c) for c in p[base]]; dst=[hexrgb(c) for c in p[target]]
    px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=px[x,y]
            if a==0: continue
            for s,d in zip(src,dst):
                if abs(r-s[0])<=1 and abs(g-s[1])<=1 and abs(b-s[2])<=1:
                    px[x,y]=(d[0],d[1],d[2],a); break
    return im
def frame(sheet, row=2, col=0, anim='walk'):
    return sheet.crop((col*64,row*64,col*64+64,row*64+64))
def layers(defrel, body, colors, variant=None, anim='walk', row=2):
    d=json.load(open(f'{REPO}/sheet_definitions/{defrel}'))
    out=[]
    for k,v in d.items():
        if not k.startswith('layer_') or body not in v: continue
        path=v[body]
        f = f'spritesheets/{path}{anim}/{variant}.png' if variant else f'spritesheets/{path}{anim}.png'
        sh=blob(f)
        if sh is None: print('missing',f, file=sys.stderr); continue
        im=frame(sh,row=row)
        rc=d.get('recolors')
        if rc and not variant:
            if 'material' in rc: im=recolor(im, rc['material'], colors[0])
            else:
                for i,(ck,cv) in enumerate(sorted(rc.items())):
                    if i < len(colors) and colors[i]: im=recolor(im, cv['material'], colors[i])
        out.append((v.get('zPos',0), im))
    return out
def character(items, body, scale=5, row=2):
    ls=[]
    for it in items:
        ls+=layers(it['def'], body, it.get('colors',[]), it.get('variant'), row=row)
    ls.sort(key=lambda t:t[0])
    canvas=Image.new('RGBA',(64,64),(0,0,0,0))
    for z,im in ls: canvas=Image.alpha_composite(canvas, im)
    return canvas.resize((64*scale,64*scale), Image.NEAREST)
if __name__=='__main__':
    spec=json.load(open(sys.argv[1]))
    ims=[character(c['items'], c['body']) for c in spec]
    W=sum(i.width for i in ims)+20*(len(ims)+1); H=ims[0].height+40
    out=Image.new('RGBA',(W,H),(15,23,42,255)); x=20
    for i in ims: out.alpha_composite(i,(x,20)); x+=i.width+20
    out.save(sys.argv[2]); print(out.size)
