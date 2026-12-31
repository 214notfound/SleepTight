/* Hand-painted raster assets. Atlas coordinates: row-major 4x4.
   The living garden uses the same botanical species as the collection and bouquet. */
const artImages={a:new Image(),b:new Image(),wrap:new Image()};
const artSources=window.SLEEP_TIGHT_ART||{a:'flowers-a.png',b:'flowers-b.png',wrap:'bouquet-wrap.png'};
const atlasMap=[
 [/银河玫瑰/,'b',14],[/晚霞鸢尾|星尘鸢尾|暮星花|夜星鸢尾|破晓鸢尾/,'b',13],[/星月百合|静海百合/,'b',15],[/昙花/,'a',15],
 [/洋甘菊/,'b',0],[/矢车菊/,'a',1],[/风铃/,'b',4],[/铃兰/,'a',4],[/小苍兰/,'b',3],[/郁金香/,'a',11],
 [/玫瑰|蔷薇/,'a',13],[/鸢尾/,'a',3],[/紫罗兰/,'b',5],[/芍药/,'b',8],[/百合/,'a',12],[/虞美人/,'a',5],
 [/雏菊|野菊/,'a',0],[/樱花/,'b',2],[/勿忘我/,'a',14],[/绣球/,'a',6],[/波斯菊/,'b',1],[/山茶|茶花/,'a',7],
 [/向日葵/,'a',8],[/金盏/,'a',10],[/薰衣草|鼠尾草/,'a',9],[/紫藤/,'b',6],[/风信子/,'b',7],[/雪滴花/,'b',9],
 [/蓝星花|琉璃/,'b',10],[/银莲|月影莲/,'b',11],[/茉莉|夜来香/,'b',12],[/石竹/,'a',2],[/香豌豆/,'b',6],[/月见草/,'a',10]
];
function artSpec(f){let found=atlasMap.find(x=>x[0].test(f.name));return found?[found[1],found[2]]:[f.h%2?'a':'b',f.h%16]}
function artReady(key){let i=artImages[key];return i.complete&&i.naturalWidth>0}
function drawSprite(c,f,x,y,w,h,headOnly=false){
 let [key,idx]=artSpec(f);if(!artReady(key))return false;let im=artImages[key],cw=im.naturalWidth/4,ch=im.naturalHeight/4,sx=(idx%4)*cw,sy=Math.floor(idx/4)*ch;
 // Crown crop is used only for florist arrangements; the garden uses the complete specimen.
 let crop=headOnly?.72:1;let ratio=crop*ch/cw;let drawH=headOnly?w*ratio:h;
 c.drawImage(im,sx+1,sy+1,cw-2,ch*crop-2,x-w/2,y-drawH/2,w,drawH);return true;
}
const oldFlower=flower;
flower=function(c,x,y,size,f,growth=1,sway=0){
 let [key]=artSpec(f);if(!artReady(key)){oldFlower(c,x,y,size,f,growth,sway);return}
 c.save();c.translate(x,y);c.rotate(sway);
 // Before bloom, show a seed / tender sprout. Artwork gradually opens above the soil.
 if(growth<.38){let g=Math.max(.1,growth)/.38;let r=Math.max(3,size*.075);c.fillStyle='#ab9360';c.beginPath();c.ellipse(0,0,r*1.25,r*.66,.25,0,Math.PI*2);c.fill();
 c.strokeStyle='#587f4c';c.lineWidth=Math.max(1.5,size*.025);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-size*.05,-size*.17*g,0,-size*.36*g);c.stroke();
 for(let i of [-1,1]){c.fillStyle=i===1?'#719051':'#9cb775';c.beginPath();c.moveTo(0,-size*.22*g);c.quadraticCurveTo(i*size*.23*g,-size*.49*g,i*size*.26*g,-size*.19*g);c.quadraticCurveTo(i*size*.13*g,-size*.1*g,0,-size*.22*g);c.fill()}c.restore();return}
 let open=Math.min(1,.37+(growth-.38)/.62*.63),s=size*open;
 if(f.rare){let halo=c.createRadialGradient(0,-s*.65,1,0,-s*.65,s*.65);halo.addColorStop(0,'rgba(240,207,121,.45)');halo.addColorStop(1,'rgba(240,207,121,0)');c.fillStyle=halo;c.fillRect(-s,-s*1.5,s*2,s*1.5)}
 drawSprite(c,f,0,-s*.5,s,s);
 if(f.rare){c.fillStyle='#e2bb68';for(let i=0;i<3;i++){let a=i*2.2+.4,xx=Math.cos(a)*s*.48,yy=-s*.58+Math.sin(a)*s*.48,r=Math.max(2,size*.025);c.beginPath();c.moveTo(xx,yy-r*2);c.lineTo(xx+r,yy);c.lineTo(xx,yy+r*2);c.lineTo(xx-r,yy);c.closePath();c.fill()}}c.restore();
};
const oldBouquet=drawBouquet;
drawBouquet=function(fs){
 let ctx=context($('#bouquetCanvas'));if(!ctx)return;let {c,w,h}=ctx;
 if(!fs.length){c.font='16px system-ui';c.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--muted');c.textAlign='center';c.fillText('等第一朵花盛开，再来包一束花吧。',w/2,h/2);return}
 if(!artReady('wrap')||!artReady('a')||!artReady('b')){oldBouquet(fs);return}
 let im=artImages.wrap;let width=Math.min(w*.94,h*.74*im.naturalWidth/im.naturalHeight*1.28);let height=width*im.naturalHeight/im.naturalWidth;let dx=(w-width)/2,dy=(h-height)/2+12;if(dy<12){height=h-24;width=height*im.naturalWidth/im.naturalHeight;dx=(w-width)/2;dy=12}
 c.save();c.shadowColor='rgba(53,53,39,.16)';c.shadowBlur=22;c.shadowOffsetY=10;c.drawImage(im,dx,dy,width,height);c.restore();
 // Dense floral crown, grouped from this week's actual varieties and backed with foliage.
 // Filler repeats are artistic arrangement rather than additional sleep rewards.
 let varieties=fs.map(f=>type(f.name,f.slot));let n=Math.min(24,Math.max(3,varieties.length*4));
 let layers=[
  [.22,.15,.29], [.43,.105,.32], [.64,.12,.31], [.80,.20,.25],
  [.14,.23,.26],[.33,.23,.31],[.53,.22,.34],[.72,.25,.31],
  [.25,.32,.29],[.45,.31,.34],[.65,.33,.30],[.82,.31,.22],
  [.35,.39,.23],[.52,.40,.25],[.67,.39,.21],
  [.18,.12,.17],[.69,.08,.17],[.13,.32,.16],[.85,.25,.16],[.52,.16,.20],[.29,.21,.19],[.75,.18,.20],[.43,.28,.18],[.58,.31,.18]
 ];
 let chosen=n<12?layers.slice(0,n).sort((a,b)=>a[1]-b[1]):layers.slice(0,n).sort((a,b)=>a[1]-b[1]);
 chosen.forEach((p,i)=>{
  let [px,py,pw]=p;let f=varieties[i%varieties.length],s=width*pw;
  c.save();c.translate(dx+width*px,dy+height*py);c.rotate(((i%5)-2)*.10);c.shadowColor='rgba(33,44,27,.23)';c.shadowBlur=4;c.shadowOffsetY=2;drawSprite(c,f,0,0,s,s,true);c.restore()
 });
 // Add the front folds again along the wrap edge, neatly hiding stems at its opening.
 c.save();c.beginPath();c.moveTo(dx,dy+height*.47);c.lineTo(dx+width*.20,dy+height*.39);c.lineTo(dx+width*.32,dy+height*.455);c.lineTo(dx+width*.46,dy+height*.43);c.lineTo(dx+width*.57,dy+height*.46);c.lineTo(dx+width*.79,dy+height*.38);c.lineTo(dx+width,dy+height*.45);c.lineTo(dx+width,dy+height);c.lineTo(dx,dy+height);c.closePath();c.clip();c.drawImage(im,dx,dy,width,height);c.restore();
};
for(const key in artImages){artImages[key].onload=()=>{drawIcons();if(page==='bouquet')drawBouquet(weekFlowers().flowers)};artImages[key].src=artSources[key]}
