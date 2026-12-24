import json, os, sys
sys.path.insert(0,'/tmp/lpc')
from compose import layers, REPO
from PIL import Image
OUT=sys.argv[1]; os.makedirs(OUT, exist_ok=True)
credits={}
def note(defrel):
    d=json.load(open(f'{REPO}/sheet_definitions/{defrel}'))
    for c in d.get('credits',[]):
        key=c.get('file','')
        credits[key]={'authors':c.get('authors',[]),'licenses':c.get('licenses',[]),'urls':c.get('urls',[])[:2]}
def render(name, parts, body):
    """parts: list of dict(def, colors|variant). writes name_b.png (z<10) and name_f.png (z>=10)"""
    back, front = [], []
    for p in parts:
        note(p['def'])
        ls = layers(p['def'], body, p.get('colors',[]), p.get('variant'))
        if not ls: print('WARN empty', name, p['def'], body)
        for z,im in ls:
            if p.get('only')=='back' and z>=10: continue
            (back if z < 10 else front).append((z,im))
    for suffix, ls in (('b', back), ('f', front)):
        if not ls: continue
        ls.sort(key=lambda t:t[0])
        c=Image.new('RGBA',(64,64),(0,0,0,0))
        for z,im in ls: c=Image.alpha_composite(c,im)
        if c.getbbox() is None: continue
        c.save(os.path.join(OUT, f'{name}_{suffix}.png'), optimize=True)

SKINS={'s1':'light','s2':'amber','s3':'olive','s4':'bronze','s5':'brown'}
HAIRC={'black':'black','dbrown':'dark_brown','chestnut':'chestnut','blonde':'blonde','red':'red','blue':'blue','gold':'gold'}
HAIRS={'short':'hair/short/hair_plain.json','anime':'hair/spiky/hair_spiked.json','ponytail':'hair/braids/hair_ponytail.json','long':'hair/long/hair_long.json'}
def find(n):
    for r,_,fs in os.walk(f'{REPO}/sheet_definitions'):
        if n in fs: return os.path.relpath(os.path.join(r,n), f'{REPO}/sheet_definitions')
    raise Exception(n)
for k,v in list(HAIRS.items()): HAIRS[k]=find(os.path.basename(v))
for bt in ['male','female']:
    head = 'head/heads/human/heads_human_male.json' if bt=='male' else 'head/heads/human/heads_human_female.json'
    for sk,pal in SKINS.items():
        render(f'body_{bt}_{sk}', [{'def':'body/body.json','colors':[pal]},{'def':head,'colors':[pal,'brown']}], bt)
    for hs,hd in HAIRS.items():
        for hc,hp in HAIRC.items():
            render(f'hair_{bt}_{hs}_{hc}', [{'def':hd,'colors':[hp]}], bt)
    render(f'glasses_{bt}', [{'def':find('facial_glasses.json'),'variant':'black'}], bt)
    hats={'headband':[{'def':find('hat_headband_tied.json'),'colors':['red']}],
          'cap':[{'def':find('hat_cap_leather.json'),'variant':'blue'}],
          'spartan':[{'def':find('hat_helmet_legion.json'),'colors':['bronze']},{'def':find('hat_accessory_plumage_legion.json'),'colors':['red']}],
          'laurel':[{'def':find('hat_formal_crown.json'),'variant':'crown_gold'}]}
    for k,v in hats.items(): render(f'hat_{bt}_{k}', v, bt)
    tops={'tee_blue':[{'def':find('torso_clothes_tshirt.json'),'colors':['blue']}],
          'tee_pink':[{'def':find('torso_clothes_tshirt.json'),'colors':['pink']}],
          'tank_dark':[{'def':find('torso_clothes_sleeveless2.json'),'colors':['charcoal']}],
          'comp_neon':[{'def':find('torso_clothes_longsleeve.json'),'colors':['green']}],
          'armor_gold':[{'def':find('torso_armour_plate.json'),'colors':['gold']},{'def':find('arms_armour.json'),'colors':['gold']}],
          'robe_mythic':[{'def':find('torso_clothes_longsleeve.json'),'colors':['purple']},{'def':find('cape_solid.json'),'colors':['lavender'],'only':'back'}]}
    for k,v in tops.items(): render(f'top_{bt}_{k}', v, bt)
    bots={'short_dark':[{'def':find('legs_shorts.json'),'colors':['black']}],
          'leggings':[{'def':find('legs_leggings.json'),'colors':['navy']}],
          'joggers':[{'def':find('legs_pants.json'),'colors':['gray']}],
          'leg_titan':[{'def':find('legs_armour.json'),'colors':['steel']}],
          'pants_gold':[{'def':find('legs_pants.json'),'colors':['yellow']}],
          'pants_black':[{'def':find('legs_pants.json'),'colors':['black']}]}
    for k,v in bots.items(): render(f'bottom_{bt}_{k}', v, bt)
    render(f'feet_{bt}_shoes', [{'def':find('feet_shoes_basic.json'),'colors':['white']}], bt)
    render(f'feet_{bt}_armour', [{'def':find('feet_armour.json'),'colors':['steel']}], bt)
    render(f'acc_{bt}_belt', [{'def':find('belt_leather.json'),'variant':'brown'}], bt)
    render(f'acc_{bt}_straps', [{'def':find('wrists_cuffs.json'),'colors':['red']}], bt)
json.dump(credits, open(os.path.join(OUT,'creditos.json'),'w'), ensure_ascii=False, indent=1)
print('files', len(os.listdir(OUT)))
