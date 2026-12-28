import"./modulepreload-polyfill-B5Qt9EMX.js";import{paths as J,gardens as K,global as b,areas as R,unplaced as F,map as B}from"./snapshot-B6mD4RsG.js";import{accessStatus as D,finishStatus as q}from"./status-BoG2QVul.js";const V="https://github.com/daveyboyc/villacana-venture",T=V+"/blob/main/docs/coverage/",i=e=>document.getElementById(e),r=i("layer"),S=i("area"),h=i("route"),u=i("viewport"),E=[...J,...K].sort((e,t)=>+!!t.replay-+!!e.replay),c=e=>e.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),g=e=>e.replaceAll("-"," ").replace(/\b\w/g,t=>t.toUpperCase()).replace("Dali","Dalí"),m=(e,t)=>`<a href="${c(e)}" target="_blank" rel="noopener">${c(t)}</a>`,w=e=>e?m(V+"/issues/"+e,"#"+e):"No ticket",H=e=>e.length?e.map(t=>m("./?view=map&photo="+encodeURIComponent(t),t)).join(" · "):"No matched photo",C=(e,t)=>m("."+e+"&coverageView=1",t),N=e=>e?C("/afterlight?cam="+encodeURIComponent(e),"Area camera · "+e):"No safe area camera",A=e=>e.required?`${e.passed} / ${e.required}`:"Unassessed",x={green:"✓",orange:"!",red:"×",blue:"◆",yellow:"●",lock:"🔒",unknown:"?"},j={green:"Reached and returned",orange:"Passable with defect",red:"Blocked or disconnected",lock:"Restricted",unknown:"Unverified"},L={green:"Elena approved",blue:"Richer than Base",yellow:"Base complete",red:"Missing or incorrect",unknown:"Unverified"};function k(e,t){return`<span class="key"><b class="symbol ${e}" aria-hidden="true">${x[e]}</b> ${t[e]}</span>`}function _(e){const t="finishStatus"in e?e.finishStatus:e.finish;return`<div class="ratings">
    <div>Access ${k(D(),j)}</div>
    <div>Finish ${k(q(),L)}</div>
  </div>${`<p class="past">At audit · Access ${k(e.access,j)} · Finish ${k(t,L)}</p>`}`}if(window.parent!==window){i("visit").remove(),i("return").hidden=!1;const e=()=>parent.postMessage({type:"coverage-close"},location.origin);i("return").onclick=e,window.addEventListener("keydown",t=>{t.key==="Escape"&&(t.preventDefault(),e())})}i("audit").innerHTML=`<strong>Stale evidence</strong> · 2026-12-28 ·
  ${m(T+"whole-resort/README.md","76dd5a67".slice(0,8))}`;i("summary").innerHTML=`
  <div><b>${b.blocked}</b> blocked</div>
  <div><b>${b.untested}</b> untested</div>
  <div><b>${b.unknown}</b> unknown access</div>
  <small>At audit · ${A(b.directed)} public directions passed · ${A(b.parity)} Base IDs approved</small>`;for(const e of R)S.add(new Option(g(e.area),e.area));i("unplaced-title").textContent=`Unplaced paths · ${F.length}`;for(const e of F){const t=document.createElement("button");t.dataset.route=e.id,t.textContent=e.id,t.onclick=()=>M(e.id),i("unplaced").append(t)}function Q(e){const t=T+"areas/"+e.area+"/",s=r.value==="access"&&E.find(o=>e.cause.startsWith(o.id+" · ")),a=r.value==="finish"?e.finishCause:e.cause,l=c(a).replace(/#(\d+)/g,(o,n)=>w(Number(n)));i("report").innerHTML=`
    <h2>${g(e.area)}</h2>
    ${_(e)}
    <p>${l} ${s?w(s.issue)+' <button id="inspect">Inspect crossing</button>':""}</p>
    <p class="counts">${e.blocked} blocked · ${e.defects} defective directions · ${e.untested} untested · ${e.unknown} unknown access records</p>
    ${e.view==="deck"?"<p>P2E is the gate fallback. The recorded deck pose is diagnostic only.</p>":""}
    <div class="resources">${N(e.visitor)} · ${H(e.photos)}</div>
    <details><summary>Record IDs · ${e.ids.length}</summary>${e.ids.map(o=>`<code>${c(o)}</code>`).join("")}</details>
    <dl>
      <dt>Structure</dt><dd>${A(e.parity)} signed off</dd>
      <dt>Photo accuracy</dt><dd>Unscored</dd>
      <dt>Walkability</dt><dd>${A(e.directed)} directions<br>${A(e.reachable)} destinations</dd>
      <dt>Architectural finish</dt><dd>${c(e.finish)}</dd>
      <dt>Lighting &amp; realism</dt><dd>Unscored</dd>
      <dt>Mobile performance</dt><dd>${m(T+"whole-resort/devices.md","Unverified")}</dd>
    </dl>
    <p>Source confidence · ${Object.entries(e.confidence).map(([o,n])=>n+" "+o).join(" · ")}</p>
    <h3>Recorded comparison · ${e.view}</h3>
    ${m(t+e.pair[0],"Base details")} · ${m(t+e.pair[1],"Afterlight midday")} · ${m(t+"README.md","Photo evidence")} · ${w(e.issue)}
    <h3>Repair queue · ${e.tasks.length}</h3>
    <ol>${e.tasks.map(o=>`<li>${w(o.issue)} ${c(o.title)}
      <details><summary>Inspect defect</summary>
        <p>${c(o.cause)}</p>
        ${o.ids.map(n=>`<code>${c(n)}</code>`).join("")}
        <p>${H(o.photos)}</p>
        ${o.replay?C(o.replay,o.replay.includes("pose=")?"Replay in Afterlight":"Review camera · "+o.cam):N(e.visitor)}
      </details></li>`).join("")}</ol>`,s&&(i("inspect").onclick=()=>{M(s.id),h.focus(),h.scrollIntoView({block:"center"})})}function X(e){i("finding").innerHTML=`
    <h3>${c(e.id)} · ${w(e.issue)}</h3>
    <p>${g(e.area)} · ${c(e.classification)}${e.points.length?"":" · Unplaced"}</p>
    ${e.area==="whole-resort"?"<p>This finding spans the resort. The area report keeps your previous selection.</p>":""}
    ${_(e)}
    <p>${c(e.cause)}</p>
    <p>Forward · ${c(e.forward)} ${e.replay?C(e.replay,"Replay"):""}<br>
    Reverse · ${c(e.reverse)} ${e.returnReplay?C(e.returnReplay,"Replay return"):""}</p>
    <p>Source confidence · ${c(e.confidence)}</p>
    <p>${H(e.photos)}</p>
    ${e.replay?"":"No exact replay · "+N(e.view)}`}const v={left:-260,top:-100,width:435,height:365};function Y(e){const{left:t,top:s,width:a,height:l}=v,o=r.value==="finish"?q():D(),n=r.value==="finish"?e.finishStatus:e.access,d=r.value==="finish"?L:j,p=n!=="unknown"&&n!=="green",y=g(e.area)+" · "+d[o]+(p?" · At audit "+d[n]:"");return`<a href="#${e.area}" aria-current="${S.value===e.area}" aria-label="${y}" title="${y}"
    class="symbol ${o}" data-symbol="${x[o]}"
    style="left:${100*(e.x-t)/a}%;top:${100*(e.y-s)/l}%">
    ${x[o]}${p?`<b class="symbol ${n}">${x[n]}</b>`:""}
    <span>${g(e.area)}</span></a>`}function W(e,t){if(!e.points.length)return"";const s=e.points.map(n=>n.join(",")).join(" "),a=r.value==="access"?D():q(),[l,o]=e.points[0];return`<g data-route="${c(e.id)}" class="${a}${t?" selected":""}">
    <title>${c(e.id)}</title>
    ${e.points.length===1?`<circle class="garden" cx="${l}" cy="${o}" r="2"/>`:""}
    <polyline points="${s}" class="hit"/>
    <polyline points="${s}"/>
</g>`}function ee(e){const t=r.value==="access"||r.value==="finish",{left:s,top:a,width:l,height:o}=v,n=r.value==="access"?j:L,d=e==null?void 0:e.points[0];i("map").innerHTML=`
    <svg viewBox="${s} ${a} ${l} ${o}" aria-label="Registry buildings, pools and streets, north up">
      <path fill="#c4d4c8" stroke="#a4bdb1" stroke-width=".4" d="${B.houses}"/>
      <path fill="#65b9c9" d="${B.pools}"/>
      <path fill="none" stroke="#93aba3" stroke-width="1.6" d="${B.lanes}"/>
      ${t?E.filter(p=>p!==e).map(p=>W(p,!1)).join(""):""}
      ${e?W(e,!0):""}
    </svg>
    <div class="north" aria-hidden="true">N</div>
    <div class="scale" style="width:${5e3/l}%">50 m</div>
    ${t?R.map(Y).join(""):""}
    ${d?`<span class="locator" style="left:${100*(d[0]-s)/l}%;top:${100*(d[1]-a)/o}%"></span>`:""}`,i("legend").innerHTML=t?Object.keys(n).map(p=>k(p,n)).join("")+"<p>Hatched ? marks stale or unchecked records. Small badges show issues at audit. Pins mark areas. Select a line or a path below. Blue ring marks the selected start.</p>":"",i("routes").hidden=!t,r.value==="sources"&&te(i("map").querySelector("svg"))}let I;async function te(e){try{I??(I=fetch("./confidence.json").then(n=>{if(!n.ok)throw Error("Missing confidence");return n.json()}));const t=await I;if(!e.isConnected)return;const s=document.createElement("select");s.setAttribute("aria-label","Base source");const a=document.createElement("p");a.setAttribute("aria-live","polite");const l=[...t.features,...t.gaps],o=n=>{const d=l[n];s.selectedIndex=n,a.textContent=`${d.id} · ${d.level??"gap"} · ${d.why}`};s.onchange=()=>o(s.selectedIndex),l.forEach((n,d)=>{var O;s.add(new Option(n.name+" · "+n.id));const p=n.ring??n.points;if(!p&&!n.at)return;const y=((O=t.levels.find(G=>G.id===(n.level??"gap")))==null?void 0:O.colour)??"#777",$=document.createElementNS(e.namespaceURI,n.at?"circle":n.ring?"polygon":"polyline");n.at?($.setAttribute("cx",String(n.at[0])),$.setAttribute("cy",String(n.at[1])),$.setAttribute("r","2")):$.setAttribute("points",p.join(" ")),$.setAttribute("fill",n.points?"none":y),$.setAttribute("stroke",y),$.setAttribute("stroke-width",".6"),$.appendChild(document.createElementNS(e.namespaceURI,"title")).textContent=n.name+" · "+n.why,$.addEventListener("click",()=>o(d)),e.append($)}),i("legend").textContent="Base evidence only. Select a feature for source notes.";for(const n of t.levels){const d=i("legend").appendChild(document.createElement("span"));d.style.borderBottom="4px solid "+n.colour,d.textContent=n.id}i("legend").append(s,a),o(0)}catch{I=void 0,e.isConnected&&(i("legend").textContent="Base evidence unavailable")}}h.add(new Option("Choose a path",""));for(const e of E)h.add(new Option(`${e.id} · ${g(e.area)} · ${e.forward} / ${e.reverse}`,e.id));let f=1;function ne(e,t){u.scrollLeft=u.scrollWidth*(e-v.left)/v.width-u.clientWidth/2,u.scrollTop=u.scrollHeight*(t-v.top)/v.height-u.clientHeight/2}function P(e){const t=f;f=e,i("out").disabled=f===1,i("in").disabled=f===4;const s=u.scrollLeft+u.clientWidth/2,a=u.scrollTop+u.clientHeight/2;i("map").style.width=f*100+"%",u.scrollLeft=s*f/t-u.clientWidth/2,u.scrollTop=a*f/t-u.clientHeight/2}i("in").onclick=()=>P(f*2);i("out").onclick=()=>P(f/2);function U(){const e=R.find(a=>a.area===location.hash.slice(1))??R.find(a=>a.area==="main-pool");S.value=e.area;const t=E.find(a=>a.id===h.value);ee(t),t?X(t):i("finding").replaceChildren(),Q(e);const s=t==null?void 0:t.points[0];ne((s==null?void 0:s[0])??e.x,(s==null?void 0:s[1])??e.y)}function z(e){history.pushState(null,"","#"+e),h.value="",U()}function M(e){const t=E.find(s=>s.id===e);t&&R.some(s=>s.area===t.area)&&history.replaceState(null,"","#"+t.area),h.value=e,U()}i("map").onclick=e=>{var l;const t=e.target,s=t.closest("a"),a=t.closest("[data-route]");s?(e.preventDefault(),z(s.hash.slice(1)),(l=i("map").querySelector('[aria-current="true"]'))==null||l.focus({preventScroll:!0})):a&&M(a.getAttribute("data-route"))};h.onchange=()=>M(h.value);S.onchange=()=>z(S.value);r.onchange=()=>{const e=new URL(location.href);e.searchParams.set("layer",r.value),history.replaceState(null,"",e),(r.value==="off"||r.value==="sources")&&(h.value=""),U()};function Z(){const e=new URLSearchParams(location.search).get("layer");r.value=e==="evidence"?"sources":e||"access",r.value||(r.value="access"),h.value="",U()}window.addEventListener("popstate",Z);Z();P(1);
