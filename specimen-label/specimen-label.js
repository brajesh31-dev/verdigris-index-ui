class VerdigrisLabel extends HTMLElement {
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#f4ead8;font:500 .96rem/1.5 system-ui,sans-serif}.cabinet{background:#293e35;border:1px solid #829782;border-radius:15px;overflow:hidden}svg{display:block;width:100%;max-height:260px;background:#253a31}details{padding:.5rem 1.1rem 1rem}summary{cursor:pointer;min-height:44px;display:list-item;color:#f3d4a7;font:600 1.14rem/2.5 Georgia,serif}summary:focus-visible{outline:3px solid #ebc989;outline-offset:2px}.note{padding:.65rem .8rem;background:#314a3d;border-left:2px solid #bdab76;color:#e1ead9;margin:.5rem 0}.lid{transform-box:fill-box;transform-origin:50% 0;transition:transform 360ms cubic-bezier(.2,.8,.3,1)}.opened .lid{transform:translateY(-28px) skewX(-4deg)}@media(prefers-reduced-motion:reduce){.lid{transition:none}}
  </style><article class="cabinet"><svg viewBox="0 0 720 260" aria-hidden="true"><defs><linearGradient id="metal"><stop stop-color="#527164"/><stop offset=".33" stop-color="#c7b58d"/><stop offset=".61" stop-color="#728d77"/><stop offset="1" stop-color="#9b805e"/></linearGradient><linearGradient id="tray" x2="0" y2="1"><stop stop-color="#567164"/><stop offset="1" stop-color="#263e35"/></linearGradient><pattern id="cloth" width="9" height="7" patternUnits="userSpaceOnUse"><path d="M0 2h9m-9 3h9" stroke="#d8c4a1" stroke-width=".8" opacity=".27"/></pattern></defs>
  <rect x="12" y="12" width="696" height="236" rx="12" fill="url(#tray)" stroke="#8da488"/><rect x="31" y="32" width="658" height="197" rx="8" fill="url(#cloth)" stroke="#789181"/>
  <path d="M61 193h151m283 0h151M61 70h151m283 0h151" fill="none" stroke="#d6cda6" stroke-dasharray="1 8"/>
  <rect x="227" y="64" width="265" height="139" rx="10" fill="#243b30" stroke="url(#metal)" stroke-width="5"/>
  <path d="M247 173l11-59 44-34 118 18 51 43-21 43z" fill="#e0cfa5" stroke="#9e8864"/>
  <path d="M266 122h143m-156 13h174m-178 13h147m-154 13h169" stroke="#887857" opacity=".65"/>
  <g class="lid"><rect x="231" y="64" width="257" height="117" rx="7" fill="url(#metal)" stroke="#cfbf94"/><rect x="239" y="71" width="241" height="104" rx="4" fill="url(#cloth)"/><path d="M247 80v79h211" stroke="#d4c39e" opacity=".66" fill="none"/><rect x="332" y="146" width="57" height="12" rx="4" fill="#294135" stroke="#dbcca4"/><text x="281" y="119" fill="#21372e" font-family="monospace" font-size="14" letter-spacing="2">ANNOTATION DRAWER</text></g>
  </svg><details><summary><slot name="heading">Show collection note</slot></summary><div class="note"><slot>Use this separate note drawer for specimen provenance, labeling context, or an observation.</slot></div></details></article>`;
  const details=this.shadowRoot.querySelector("details"),cabinet=this.shadowRoot.querySelector(".cabinet");
  details.addEventListener("toggle",()=>cabinet.classList.toggle("opened",details.open));
 }
}
if(!customElements.get("verdigris-label"))customElements.define("verdigris-label",VerdigrisLabel);
export {VerdigrisLabel};
