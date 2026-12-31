// The little patch of earth is drawn once with a seeded set of flecks.
function plantedIllustration(){
  let state=974;
  const r=()=>((state=state*16807%2147483647)/2147483647);
  const dust=Array.from({length:340},(_,i)=>{
    const a=r()*Math.PI*2, d=Math.sqrt(r()), x=200+Math.cos(a)*d*154, y=212+Math.sin(a)*d*19;
    const size=.3+r()**2*2.6;
    const color = i%4===0 ? '#ffda79':y>213?'#384032':i%3?'#564331':'#b38745';
    return '<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+size.toFixed(1)+'" ry="'+(size*.52).toFixed(1)+'" fill="'+color+'" opacity="'+(.16+r()*.65).toFixed(2)+'"/>';
  }).join('');
  const sparks=Array.from({length:58},(_,i)=>{
    const x=200+(r()-.5)*290,y=50+Math.sqrt(r())*166;
    return '<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(.35+r()*1.2).toFixed(1)+'" fill="#fff6b7" opacity="'+(.2+r()*.7).toFixed(2)+'" style="animation-delay:-'+(r()*6).toFixed(1)+'s"/>';
  }).join('');
  return `<svg class="seedscape" viewBox="0 0 400 280" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="soil"><stop stop-color="#754720"/><stop offset=".45" stop-color="#383228"/><stop offset=".9" stop-color="#14212a"/><stop offset="1" stop-color="#14212a" stop-opacity="0"/></radialGradient>
    <radialGradient id="lightDirt"><stop stop-color="#ffd575" stop-opacity=".94"/><stop offset=".48" stop-color="#d49338" stop-opacity=".42"/><stop offset="1" stop-color="#da883f" stop-opacity="0"/></radialGradient>
    <linearGradient id="leftBlade" x2=".2" y2="1"><stop stop-color="#feffa5"/><stop offset=".36" stop-color="#b7da70"/><stop offset=".75" stop-color="#779d4c"/><stop offset="1" stop-color="#385d3d"/></linearGradient>
    <linearGradient id="rightBlade" x1=".65" y1="0" x2=".32" y2="1"><stop stop-color="#fffd9d"/><stop offset=".48" stop-color="#beda65"/><stop offset="1" stop-color="#68954b"/></linearGradient>
    <linearGradient id="husk" x2="0" y2="1"><stop stop-color="#ffe195"/><stop offset="1" stop-color="#c46e2d"/></linearGradient>
    <filter id="blurSeed" x="-.6" y="-.8" width="2.2" height="2.6"><feGaussianBlur stdDeviation="6"/></filter>
    <path id="seedStar" d="M0 -12Q1 -2 8 0Q1 1 0 12Q-1 2 -8 0Q-1 -2 0 -12Z"/>
    <g id="leaves">
      <path d="M198 200 Q190 159 207 116" fill="none" stroke="#d4e671" stroke-width="6" stroke-linecap="round"/>
      <path d="M198 200 Q193 160 206 118" fill="none" stroke="#fffca5" stroke-width="2.3"/>
      <path d="M196 141C185 90 145 81 102 90C124 119 133 154 196 141Z" fill="url(#leftBlade)" stroke="#f4f496" stroke-width="1.6"/>
      <path d="M104 91Q143 109 196 141Q150 153 125 121Z" fill="#395d42" opacity=".26"/>
      <path d="M204 120C200 73 240 57 298 46C286 92 255 131 204 120Z" fill="url(#rightBlade)" stroke="#ffffad" stroke-width="1.6"/>
      <path d="M206 119Q255 91 297 47Q266 125 206 119" fill="#4f8640" opacity=".47"/>
      <g fill="none" stroke="#ffffb1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M198 143Q154 111 103 90M202 125Q257 88 297 47" stroke-width="2.1"/>
        <path d="M165 121L148 98M168 123L143 121M145 110L135 97M227 107L243 75M225 108L247 105M253 88L272 81M259 82L266 65" stroke-width="1.3" opacity=".9"/>
      </g>
    </g>
  </defs>
  <ellipse cx="200" cy="223" rx="176" ry="19" fill="#091923" opacity=".85" filter="url(#blurSeed)"/>
  <path d="M29 218L48 212L69 213L87 207L100 208L116 204L131 204L154 198L179 197L211 198L224 195L244 199L269 201L272 205L291 206L307 210L326 211L337 215L362 215L371 222Q214 259 29 218" fill="url(#soil)" opacity=".94"/>
  <ellipse cx="200" cy="220" rx="165" ry="16" fill="#0f1925" opacity=".66" filter="url(#blurSeed)"/>
  <path d="M81 214L105 209L130 207L146 202L162 203L189 198L218 198L249 203L268 202L284 208L310 211L317 215Q200 209 81 214" fill="#66512f" opacity=".54"/>
  <ellipse cx="200" cy="198" rx="98" ry="19" fill="url(#lightDirt)"/>
  <g class="leafPair">
    <use href="#leaves" opacity=".45" filter="url(#blurSeed)"/>
    <use href="#leaves"/>
  </g>
  <ellipse cx="200" cy="199" rx="59" ry="13" fill="url(#lightDirt)"/>
  <path d="M174 201Q179 182 206 195Q217 177 226 200L213 205L185 205Z" fill="url(#husk)" stroke="#fff2a4" stroke-width="1.6"/>
  <path d="M170 202L178 199L187 201L193 205L205 204L210 198L218 199L225 202L236 201L243 209L157 209Z" fill="#553922"/>
  ${dust}
  <g class="pollen">${sparks}</g>
  <g class="glints" fill="#fff0a5">
    <use href="#seedStar" transform="translate(172 41) scale(1.16)"/>
    <use href="#seedStar" transform="translate(274 132) scale(.86)"/>
    <use href="#seedStar" transform="translate(110 164) scale(.68)"/>
    <use href="#seedStar" transform="translate(201 125) scale(.48)"/>
    <use href="#seedStar" transform="translate(234 200) scale(.49)"/>
  </g></svg>`;
}