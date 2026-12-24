import os,sys
from PIL import Image, ImageDraw, ImageFont
A='/tmp/lpc/assets'
def L(n):
    p=os.path.join(A,n); return Image.open(p).convert('RGBA') if os.path.exists(p) else None
def comp(bt='male',skin='s1',hair='anime',hc='black',top='tee_blue',bottom='short_dark',hat='none',glasses=False,acc='none'):
    feet='armour' if bottom=='leg_titan' else 'shoes'
    order=[f'top_{bt}_{top}_b', f'body_{bt}_{skin}_f', f'feet_{bt}_{feet}_f', f'bottom_{bt}_{bottom}_f', f'top_{bt}_{top}_f']
    if acc in ('belt','straps'): order.append(f'acc_{bt}_{acc}_f')
    if glasses: order.append(f'glasses_{bt}_f')
    if hat!='spartan': order.append(f'hair_{bt}_{hair}_{hc}_f')
    if hat!='none': order.append(f'hat_{bt}_{hat}_f')
    c=Image.new('RGBA',(64,64),(0,0,0,0))
    for n in order:
        im=L(n+'.png')
        if im: c=Image.alpha_composite(c,im)
    return c.resize((192,192),Image.NEAREST)
cfgs=[dict(),dict(bt='female',skin='s2',hair='ponytail',hc='dbrown',top='tee_pink',bottom='leggings'),
 dict(top='tank_dark',bottom='joggers',hat='headband',skin='s3'),dict(top='comp_neon',bottom='pants_black',hat='cap',glasses=True,acc='straps'),
 dict(top='armor_gold',bottom='leg_titan',hat='spartan',acc='belt',skin='s4'),dict(bt='female',top='robe_mythic',bottom='pants_gold',hat='laurel',hair='long',hc='blonde',skin='s5'),
 dict(hair='short',hc='chestnut'),dict(bt='female',hair='anime',hc='gold',top='armor_gold',bottom='leg_titan'),dict(hair='long',hc='red',hat='laurel',top='robe_mythic')]
ims=[comp(**c) for c in cfgs]
out=Image.new('RGBA',(len(ims)*200+10,210),(15,23,42,255))
for i,im in enumerate(ims): out.alpha_composite(im,(10+i*200,10))
out.save('/tmp/lpc/preview.png')
