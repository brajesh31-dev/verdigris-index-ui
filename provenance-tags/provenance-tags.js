const LIMIT=8, LENGTH=36;
const clean=raw=>typeof raw==="string"?raw.trim().normalize("NFC").slice(0,LENGTH):"";
const key=label=>label.toLowerCase();
class VerdigrisTags extends HTMLElement{
 #tags=["Field notebook","Cabinet A"];
 #editing=-1; #input; #status; #submit; #cancel; #list; #art; #label; #note;
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#f7ebd4;font:500 .96rem/1.5 system-ui,sans-serif}.room{background:linear-gradient(145deg,#364a3e,#283a32 66%);border:1px solid #899982;border-radius:15px;overflow:hidden}svg{display:block;width:100%;max-height:310px;background:#304438}.desk{padding:1rem 1.15rem 1.2rem}h2{font:600 1.46rem/1.15 Georgia,serif;margin:0}.hint{color:#dce7d5;margin:.4rem 0 .95rem}form{display:flex;gap:.45rem;align-items:end;flex-wrap:wrap;margin:0}label{display:block;color:#f0dcaa;font-size:.86rem}input{box-sizing:border-box;display:block;background:#1e352c;color:#f9f0db;border:1px solid #9caa88;border-radius:6px;padding:.48rem .6rem;min-height:44px;width:min(100%,290px);font:inherit}.entry{min-inline-size:0;flex:1 1 180px}button{font:inherit;color:#f8e6c2;background:#294336;border:1px solid #afad84;border-radius:6px;padding:.38rem .64rem;min-height:44px;cursor:pointer}button:disabled{opacity:.6;cursor:default}:is(button,input):focus-visible{outline:3px solid #edc687;outline-offset:3px}[hidden]{display:none}.status{min-height:1.45em;color:#f1d4a1;margin:.42rem 0;font-size:.88rem}ul{margin:.5rem 0 0;padding:0;list-style:none;display:grid;gap:.42rem}li{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center;padding:.3rem .4rem .3rem .7rem;border:1px solid #8b9475;border-radius:5px;background:#354d3f}li span{flex:1;min-inline-size:8ch;overflow-wrap:anywhere}.engraving{transform-origin:365px 116px}.room.engravable .stamp{animation:impress 470ms cubic-bezier(.23,.79,.27,1) both}.room.engravable .engraving{animation:settle 640ms cubic-bezier(.24,.78,.28,1) both}.room.engravable .dust{animation:shiver 580ms ease-out both}.dust{opacity:0}@keyframes impress{0%,100%{transform:translateY(0)}32%{transform:translateY(29px)}48%{transform:translateY(18px)}}@keyframes settle{0%,100%{transform:rotate(0)}40%{transform:rotate(2.5deg)}64%{transform:rotate(-1deg)}}@keyframes shiver{0%,29%,100%{opacity:0}45%{opacity:.9;transform:translateY(-3px)}70%{opacity:.4;transform:translateY(-9px)}}@media(prefers-reduced-motion:reduce){.room.engravable :is(.stamp,.engraving,.dust){animation:none}}
  </style><article class="room"><svg viewBox="0 0 720 302" aria-hidden="true"><defs>
  <linearGradient id="table" x2="0" y2="1"><stop stop-color="#546d5d"/><stop offset="1" stop-color="#273e34"/></linearGradient>
  <linearGradient id="bronze"><stop stop-color="#596e59"/><stop offset=".32" stop-color="#c1ad83"/><stop offset=".51" stop-color="#798b72"/><stop offset=".76" stop-color="#8f7356"/><stop offset="1" stop-color="#c0aa7a"/></linearGradient>
  <linearGradient id="paper" x2="0" y2="1"><stop stop-color="#eeebc5"/><stop offset=".51" stop-color="#d5c899"/><stop offset="1" stop-color="#b4a77f"/></linearGradient>
  <pattern id="hatch" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 .5h9m-9 1.8h9m-9 2h9" stroke="#d1cea7" stroke-width=".5" opacity=".26"/></pattern>
  <pattern id="fibers" width="12" height="8" patternUnits="userSpaceOnUse"><path d="M1 2h8m-4 3h5m-8 2h4" stroke="#745a43" stroke-width=".45" opacity=".35"/><circle cx="2" cy="3.5" r=".6" fill="#8b6f51" opacity=".35"/></pattern>
  </defs><rect x="8" y="8" width="704" height="286" rx="14" fill="url(#table)" stroke="#9ea986"/>
  <rect x="21" y="21" width="678" height="260" rx="11" fill="url(#hatch)" stroke="#819676"/>
  <path d="M35 85V34h53m545 0h51v51m0 139v43h-51m-545 0H35v-43" fill="none" stroke="#cbb68a" stroke-width="2"/>
  <text x="51" y="62" font-family="monospace" font-size="12" letter-spacing="2.5" fill="#efe1b2">PROVENANCE / LABEL PRESS</text>
  <path d="M165 214H555l-28 34H190z" fill="url(#bronze)" stroke="#bdaf83" stroke-width="2"/>
  <path d="M179 224h362m-349 14h335" stroke="#365448" stroke-opacity=".6"/>
  <g class="engraving"><path d="M214 125l29-18h239l28 18v82l-29 20H243l-29-20z" fill="url(#paper)" stroke="#7c7857" stroke-width="2"/><path d="M221 130l25-17h232l26 17v74l-26 17H247l-26-17z" fill="url(#fibers)" stroke="#847652" stroke-opacity=".75"/>
  <circle cx="243" cy="164" r="10" fill="#8e905f" stroke="#514a3d" stroke-width="2"/><circle cx="243" cy="164" r="5" fill="#374f41"/><path d="M247 165q-41 10-44-7t47-17" fill="none" stroke="#595640" stroke-width="2.5"/>
  <path d="M269 142h211m-211 65h211" stroke="#826d4e" stroke-opacity=".67"/><path d="M273 193h207" stroke="#8a754f" stroke-opacity=".27"/>
  <text class="engraved-label" x="277" y="175" fill="#384638" font-family="Georgia,serif" font-size="21"></text>
  <text class="engraved-count" x="278" y="198" fill="#735b42" font-family="monospace" font-size="10" letter-spacing="2"></text></g>
  <g class="stamp"><path d="M347 45h36v46h-36z" fill="url(#bronze)" stroke="#b6a881"/><rect x="325" y="84" width="80" height="28" rx="6" fill="#495f50" stroke="url(#bronze)" stroke-width="3"/><path d="M334 106h62" stroke="#bdab80" stroke-opacity=".63"/></g>
  <path class="dust" d="M280 164l-9 4m40-6l-3 8m79-7l-3 8m23-7l13 5m42-7l8 4" fill="none" stroke="#f8e3b1" stroke-width="2" stroke-linecap="round"/>
  </svg><div class="desk"><h2>Provenance tags</h2><p class="hint" id="hint">Add, revise, or remove labels for this specimen. Up to eight labels, 36 characters each.</p><form novalidate><div class="entry"><label for="tag-text">Provenance label</label><input id="tag-text" name="tag" maxlength="36" autocomplete="off" aria-describedby="hint"></div><button class="submit" type="submit">Add label</button><button class="cancel" type="button" hidden>Cancel edit</button></form><p class="status" role="status"></p><ul aria-label="Current provenance labels"></ul></div></article>`;
  const q=s=>this.shadowRoot.querySelector(s);
  this.#input=q("input");this.#status=q(".status");this.#submit=q(".submit");this.#cancel=q(".cancel");this.#list=q("ul");this.#art=q(".room");this.#label=q(".engraved-label");this.#note=q(".engraved-count");
  q("form").addEventListener("submit",e=>{e.preventDefault();this.#save()});
  this.#cancel.addEventListener("click",()=>this.#cancelEdit());
  this.#input.addEventListener("keydown",e=>{if(e.key==="Escape"&&this.#editing!==-1){e.preventDefault();this.#cancelEdit()}});
 }
 connectedCallback(){this.#render()}
 get value(){return [...this.#tags]}
 set value(list){
  if(!Array.isArray(list))return;
  const seen=new Set();
  this.#tags=list.map(clean).filter(x=>{const id=key(x);if(!x||seen.has(id))return false;seen.add(id);return true}).slice(0,LIMIT);
  this.#finishEdit();this.#render();
 }
 #finishEdit(){this.#editing=-1;this.#input.value="";this.#cancel.hidden=true;}
 #edit(i){
  if(!this.#tags[i])return;
  this.#editing=i;this.#input.value=this.#tags[i];this.#cancel.hidden=false;this.#submit.disabled=false;this.#submit.textContent="Save edit";
  this.#status.textContent="Editing "+this.#tags[i]+".";
  this.#input.focus();this.#input.select();
 }
 #cancelEdit(){
  const i=this.#editing;this.#finishEdit();this.#render();this.#status.textContent="Edit cancelled.";
  (this.#list.children[i]?.querySelector("button")||this.#input).focus();
 }
 #save(){
  const name=clean(this.#input.value),edit=this.#editing;
  if(!name){this.#status.textContent="Enter a label first.";this.#input.focus();return}
  if(this.#tags.some((label,i)=>i!==edit&&key(label)===key(name))){this.#status.textContent="That label already exists.";this.#input.focus();return}
  if(edit<0&&this.#tags.length>=LIMIT){this.#status.textContent="Eight labels is the limit.";return}
  if(edit>=0&&this.#tags[edit]===name){this.#finishEdit();this.#render();this.#status.textContent="No change.";this.#input.focus();return}
  if(edit>=0)this.#tags[edit]=name;else this.#tags.push(name);
  this.#finishEdit();this.#render(name);this.#status.textContent=(edit>=0?"Updated ":"Added ")+name+".";
  this.#art.classList.remove("engravable");void this.#art.offsetWidth;this.#art.classList.add("engravable");
  this.#input.focus();this.#emit(edit>=0?"edit":"add");
 }
 #remove(i){
  const [name]=this.#tags.splice(i,1);
  this.#finishEdit();this.#render();this.#status.textContent="Removed "+name+".";
  (this.#list.children[Math.min(i,this.#tags.length-1)]?.querySelector(".remove")||this.#input).focus();this.#emit("remove");
 }
 #emit(operation){this.dispatchEvent(new CustomEvent("verdigris-tags-change",{bubbles:true,composed:true,detail:{operation,tags:this.value}}))}
 #render(preferred){
  this.#list.replaceChildren(...this.#tags.map((name,i)=>{
   const li=document.createElement("li"),text=document.createElement("span"),edit=document.createElement("button"),remove=document.createElement("button");
   text.textContent=name;
   for(const [button,label,action] of [[edit,"Edit",()=>this.#edit(i)],[remove,"Remove",()=>this.#remove(i)]]){
    button.type="button";button.className=label.toLowerCase();button.textContent=label;button.setAttribute("aria-label",label+" "+name);button.addEventListener("click",action);
   }
   li.append(text,edit,remove);return li;
  }));
  this.#submit.disabled=this.#tags.length>=LIMIT;this.#submit.textContent="Add label";
  const sample=preferred||this.#tags.at(-1)||"Unmarked tag";
  this.#label.textContent=sample.length>19?sample.slice(0,18)+"…":sample;
  this.#note.textContent=String(this.#tags.length).padStart(2,"0")+" / 08 LABELS";
 }
}
if(!customElements.get("verdigris-tags"))customElements.define("verdigris-tags",VerdigrisTags);
export {VerdigrisTags};
