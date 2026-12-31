import {build} from 'esbuild'
import {readFileSync,writeFileSync,copyFileSync,mkdirSync} from 'node:fs'

mkdirSync('build',{recursive:true})
const read=name=>readFileSync('studio/'+name,'utf8')
const write=(name,data)=>writeFileSync('build/'+name,data)
for(const file of ['garden.jpg','flowers-a.png','flowers-b.png','bouquet-wrap.png']){
  copyFileSync('studio/assets/'+file,'build/'+file)
}
copyFileSync('assets/audio/Warmth_Beneath_The_Eyelids.mp3','build/Warmth_Beneath_The_Eyelids.mp3')
write('index.html',read('preview.html'))
write('preview.js',read('preview.js'))
write('app.html',read('index.tpl').replaceAll('@ED@','B').replace('@TITLE@','星光来信')
  .replace('<div class="shell">',read('launch.html')+'\n<div class="shell" inert>')
  .replace('@GARDEN@',read('garden.html'))
  .replace('<style>@CSS@</style>','<link rel="stylesheet" href="app.css">')
  .replace(/<script>const edition=[\s\S]*?<\/script>/,'<script src="dialogue.js"></script><script src="app.js"></script>'))
write('app.css',":root{--land:url('garden.jpg')}\n"+['base.css','night.css','dialogue.css','launch.css','seed.css'].map(read).join('\n'))
write('app.js',"const edition='B';\n"+['icons.js','garden.js','art.js','music.js','sprout.js','night.js','launch.js'].map(read).join('\n'))
await build({entryPoints:['src/night.ts'],bundle:true,globalName:'Night',outfile:'build/dialogue.js'})

