const entries= [
 {id:"fern",name:"Fern frond",note:"Divided leaves repeat along a single curved stem.", color:"#a3c4a7",
  body:'<path d="M0 44Q-6 9 6-51" fill="none" stroke="#294d43" stroke-width="2.4"/>'+Array.from({length:8},(_,i)=>`<path d="M${i*.5-1} ${28-i*9}Q${-29+i*2} ${24-i*9} ${-27+i*2} ${11-i*7}Q${-14+i} ${12-i*7} ${i*.5-1} ${28-i*9}m0 0Q${28-i*2} ${18-i*8} ${30-i*2} ${8-i*7}Q${12-i*.7} ${19-i*8} ${i*.5-1} ${28-i*9}Z" fill="#50775e" stroke="#355c50" stroke-width=".6"/>`).join("")},
 {id:"ginkgo",name:"Ginkgo fan",note:"Fine veins spread from a narrow base into a broad fan.",color:"#d6bd7c",
  body:'<path d="M0 42Q4 15-2 9M-2 11Q-49 0-44-23q9-10 20-13 14-17 26-7 16-8 27 8 16 3 19 16Q41 4-2 11Z" fill="#baa360" stroke="#6c643e" stroke-width="2"/>'+Array.from({length:11},(_,i)=>`<path d="M-2 10Q${i*5-27} -5 ${i*8-40} ${-18-Math.sin((i/10)*Math.PI)*22}" fill="none" stroke="#705e3d" stroke-opacity=".72" stroke-width=".85"/>`).join("")},
 {id:"sprig",name:"Juniper sprig",note:"Overlapping scales sit close to the branch, with small rounded cones.",color:"#9ebeb7",
  body:'<path d="M1 42Q-8 1 9-46m-10 64-28-29m24 13 31-36" stroke="#456457" fill="none" stroke-width="4" stroke-linecap="round"/>'+Array.from({length:12},(_,i)=>`<path d="M${-23+i*3.7} ${15-i*4}q${i%2?14:-14} -5 ${i%2?19:-19} -13q${i%2?-16:16} 1 ${i%2?-19:19} 13Z" fill="#5d8b7a" stroke="#40675b" stroke-width=".6"/>`).join("")+'<circle cx="-12" cy="3" r="6" fill="#546b89" stroke="#354659"/><circle cx="18" cy="-16" r="5" fill="#7084a0" stroke="#354659"/>'}
];
const wrap=(x,n)=>((x%n)+n)%n;
const arc=(from,to)=>wrap(to-from+1.5,3)-1.5;
const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
class VerdigrisIndex extends HTMLElement {
 #picked=0;#angle=0;#motion=0;#gesture=null;#media=matchMedia("(prefers-reduced-motion: reduce)");
 #stage;#cards;#radios;#label;#caption;
 #onMedia=()=>this.#snap();
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#f3ead8;font:500 .96rem/1.5 system-ui,sans-serif}.housing{background:linear-gradient(145deg,#344841,#253631 64%);border:1px solid #839184;border-radius:16px;overflow:hidden}.stage{display:block;width:100%;height:auto;touch-action:pan-y;cursor:ew-resize;user-select:none}.stage:focus-visible{outline:3px solid #efcb92;outline-offset:-5px}.details{padding:1rem 1.15rem 1.25rem}h2{font:600 1.45rem/1.2 Georgia,serif;margin:0}.details p{margin:.4rem 0 .8rem;color:#d9e5d4}fieldset{border:0;padding:0;display:flex;flex-wrap:wrap;gap:.45rem .9rem}legend{font-size:.82rem;color:#eadab8;letter-spacing:.05em}label{display:inline-flex;align-items:center;min-height:44px;gap:.35rem;cursor:pointer}input{accent-color:#deb887}input:focus-visible{outline:2px solid #f3cc87;outline-offset:3px}small{color:#d7cfb7;display:block}
 </style>
 <article class="housing"><svg class="stage" viewBox="0 0 720 360" aria-hidden="true">
 <defs><linearGradient id="desk" x2="0" y2="1"><stop stop-color="#42635a"/><stop offset="1" stop-color="#243531"/></linearGradient><linearGradient id="brass"><stop stop-color="#50685d"/><stop offset=".32" stop-color="#b2a981"/><stop offset=".52" stop-color="#7b9a83"/><stop offset=".74" stop-color="#8f7757"/><stop offset="1" stop-color="#b39c73"/></linearGradient><linearGradient id="paper" x2="0" y2="1"><stop stop-color="#f0e2bd"/><stop offset="1" stop-color="#cabb90"/></linearGradient><pattern id="grain" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M0 2h7m-5 3h7" stroke="#6e5b4a" opacity=".28" stroke-width=".35"/><circle cx="3" cy="2" r=".45" fill="#7b654c" opacity=".37"/></pattern><pattern id="grid" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M0 .5h23m-22.5 0v23" stroke="#cbd5b8" opacity=".14"/></pattern><radialGradient id="lamp"><stop stop-color="#bcd7ad" stop-opacity=".35"/><stop offset="1" stop-color="#bcd7ad" stop-opacity="0"/></radialGradient></defs>
 <rect x="4" y="4" width="712" height="352" rx="18" fill="url(#desk)" stroke="#939a7f" stroke-width="2"/><rect x="17" y="17" width="686" height="326" rx="12" fill="url(#grid)" stroke="#829786"/>
 <path d="M31 82V31h55m548 0h55v51m0 202v45h-55m-548 0H31v-45" stroke="#bfac82" stroke-width="2" fill="none"/>
 <ellipse cx="360" cy="197" rx="309" ry="135" fill="url(#lamp)"/>
 <ellipse cx="360" cy="210" rx="248" ry="103" fill="none" stroke="url(#brass)" stroke-width="3"/><ellipse cx="360" cy="210" rx="239" ry="95" fill="none" stroke="#bac7a1" stroke-opacity=".48" stroke-dasharray="1 7" stroke-width="2"/>
 <path d="M52 281h112m392 0h112m-614-6h70m472 0h70" stroke="#b6c3a5" stroke-opacity=".42"/>
 <rect x="47" y="44" width="233" height="25" rx="4" fill="#30463e" stroke="#8e9b7d"/><text x="58" y="61" font-family="monospace" font-size="12" letter-spacing="2" fill="#f4e6b6">VERDIGRIS / SPECIMEN INDEX</text>
 <g class="cards">${entries.map((e,i)=>`<g class="card" data-card="${i}"><rect x="-59" y="-80" width="118" height="160" rx="9" fill="url(#brass)" stroke="#b7ab81"/><rect x="-53" y="-74" width="106" height="148" rx="5" fill="url(#paper)" stroke="#8b7858"/><rect x="-49" y="-70" width="98" height="140" fill="url(#grain)"/><path d="M-46 -55h92m-92 106h92" stroke="#8e8766" opacity=".62"/><circle cx="-49" cy="-68" r="2" fill="#e0c892"/><circle cx="49" cy="-68" r="2" fill="#e0c892"/>${e.body}<text x="-42" y="64" font-size="9" font-family="monospace" fill="#514c3b" letter-spacing=".8">${e.id.toUpperCase()} / 0${i+1}</text></g>`).join("")}</g></svg>
 <div class="details"><h2>Specimen orbit</h2><p class="caption"></p><fieldset><legend>Specimen category</legend>${entries.map((e,i)=>`<label><input type="radio" name="specimen" value="${i}" ${i===0?"checked":""}> ${e.name}</label>`).join("")}</fieldset><small>Swipe the card track or use the radio group with arrow keys.</small></div></article>`;
  this.#stage=this.shadowRoot.querySelector(".stage");this.#cards=[...this.shadowRoot.querySelectorAll(".card")];
  this.#caption=this.shadowRoot.querySelector(".caption");this.#radios=[...this.shadowRoot.querySelectorAll("input")];
  for(const r of this.#radios)r.addEventListener("change",()=>{if(r.checked)this.#choose(Number(r.value),true)});
  this.#stage.addEventListener("pointerdown",e=>this.#begin(e));
  this.#stage.addEventListener("pointermove",e=>this.#move(e));
  this.#stage.addEventListener("pointerup",e=>this.#finish(e));
  this.#stage.addEventListener("pointercancel",e=>this.#abort(e.pointerId));
  this.#stage.addEventListener("lostpointercapture",e=>this.#abort(e.pointerId));
 }
 #escape=e=>{if(e.key==="Escape"&&this.#gesture)this.#abort(this.#gesture.id)};
 connectedCallback(){this.#media.addEventListener("change",this.#onMedia);this.ownerDocument.addEventListener("keydown",this.#escape);this.#snap();this.#reflect()}
 disconnectedCallback(){this.#media.removeEventListener("change",this.#onMedia);this.ownerDocument.removeEventListener("keydown",this.#escape);this.#gesture=null;cancelAnimationFrame(this.#motion)}
 get value(){return entries[this.#picked].id}
 set value(id){const index=entries.findIndex(e=>e.id===id);if(index>=0)this.#choose(index,false)}
 #choose(i,emit){
  if(this.#gesture)this.#release(this.#gesture.id);
  const prev=this.#picked;this.#picked=wrap(i,3);this.#reflect();this.#settle(this.#picked);
  if(emit&&prev!==this.#picked)this.dispatchEvent(new CustomEvent("verdigris-change",{bubbles:true,composed:true,detail:{value:this.value}}));
 }
 #reflect(){this.#radios.forEach((r,i)=>r.checked=i===this.#picked);this.#caption.textContent=entries[this.#picked].note}
 #begin(e){if(!e.isPrimary||e.button!==0||this.#gesture)return;cancelAnimationFrame(this.#motion);
  this.#gesture={id:e.pointerId,x:e.clientX,y:e.clientY,angle:this.#angle,origin:this.#picked,dx:0,direction:0};
  this.#stage.setPointerCapture(e.pointerId);
 }
 #move(e){
  const g=this.#gesture;if(g?.id!==e.pointerId)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.direction&&Math.hypot(dx,dy)>8)g.direction=Math.abs(dx)>Math.abs(dy)?1:-1;
  if(g.direction!==1)return;
  g.dx=dx;const width=this.#stage.getBoundingClientRect().width;
  if(!this.#media.matches)this.#paint(g.angle-clamp(dx/(width*.32),-.99,.99));
 }
 #finish(e){
  const g=this.#gesture;if(g?.id!==e.pointerId)return;
  const delta=g.direction===1&&Math.abs(g.dx)>=Math.min(60,this.#stage.getBoundingClientRect().width*.13)?Math.sign(-g.dx):0;
  this.#release(e.pointerId);this.#choose(g.origin+delta,true);
 }
 #release(id){
  this.#gesture=null;
  if(this.#stage.hasPointerCapture(id))this.#stage.releasePointerCapture(id);
 }
 #abort(id){if(this.#gesture?.id!==id)return;this.#release(id);this.#settle(this.#picked)}
 #snap(){if(this.#gesture)this.#release(this.#gesture.id);cancelAnimationFrame(this.#motion);this.#paint(this.#picked)}
 #settle(picked){
  cancelAnimationFrame(this.#motion);
  if(!this.isConnected||this.#media.matches){this.#paint(picked);return}
  const base=this.#angle,delta=arc(base,picked),since=performance.now();
  const tick=now=>{
   const t=clamp((now-since)/610,0,1);
   if(t>=1){this.#paint(picked);this.#motion=0;return}
   const sway=Math.sin(t*Math.PI*2.7)*(1-t)**2*.17*delta;
   this.#paint(base+delta*(1-(1-t)**3+sway));this.#motion=requestAnimationFrame(tick);
  };
  this.#motion=requestAnimationFrame(tick);
 }
 #paint(index){
  this.#angle=index;
  const poses=this.#cards.map((el,i)=>{
   const t=(i-index)*Math.PI*2/3;const depth=(Math.cos(t)+1)/2;
   return {el,depth,x:360+Math.sin(t)*217,y:191+(1-depth)*24,scale:.63+depth*.47,tilt:Math.sin(t)*11}
  }).sort((a,b)=>a.depth-b.depth);
  for(const s of poses){
   s.el.setAttribute("transform",`translate(${s.x} ${s.y}) rotate(${s.tilt}) scale(${s.scale})`);
   s.el.setAttribute("opacity",String(.62+s.depth*.38));
   s.el.parentNode.append(s.el);
  }
 }
}
if(!customElements.get("verdigris-index"))customElements.define("verdigris-index",VerdigrisIndex);
export {VerdigrisIndex};
