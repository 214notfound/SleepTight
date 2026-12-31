from pathlib import Path
import json,base64,sys
p=Path(__file__).resolve().parent
def read(f):return (p/f).read_text()
def data(f):return 'data:image/'+('jpeg' if f.endswith('jpg') else 'png')+';base64,'+base64.b64encode((p/'assets'/f).read_bytes()).decode()
js='\n'.join(read(f) for f in ['icons.js','garden.js','art.js','night.js'])
css=read('base.css')+'\n'+read('night.css')
css=css.replace("url('garden.jpg')",'var(--land)')
css=':root{--land:url("'+data('garden.jpg')+'")}\n'+css
art=json.dumps({k:data(f) for k,f in [('a','flowers-a.png'),('b','flowers-b.png'),('wrap','bouquet-wrap.png')]})
tpl=read('index.tpl').replace('@CSS@',css).replace('@GARDEN@',read('garden.html')).replace('@JS@',js).replace('@ART@',art)
for letter,title in [('A','月下小径'),('B','星光来信')]:
 if sys.argv[1:] and letter not in sys.argv[1:]:continue
 (p.parent/('SleepTight-'+letter+'.html')).write_text(tpl.replace('@ED@',letter).replace('@TITLE@',title))
