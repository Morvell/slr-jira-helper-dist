function Jn(t,e){const n=Jt(t);if(!n)return null;for(const r of e.boards){if(!r.enabled)continue;const s=Jt(Qn(r.boardUrl));if(!(!s||s.origin!==n.origin)&&Zn(n,r.boardId))return r}return null}function Zn(t,e){const n=e.trim();if(!n)return!1;if(t.searchParams.get("rapidView")===n||t.searchParams.get("boardId")===n)return!0;const r=Xn(n);return new RegExp(`(?:^|/)(?:boards?|rapidView)/?${r}(?:/|$)`,"i").test(t.pathname)}function Jt(t){try{return new URL(t)}catch{return null}}function Qn(t){return/^https?:\/\//i.test(t)?t:`https://${t}`}function Xn(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Ht="jira-swimlane-blocker-highlighter__status-moved-chip",Ne="jira-swimlane-blocker-highlighter__assignee-moved-chip",tr="jira-swimlane-blocker-highlighter-status-movement-overlay",Zt="jira-swimlane-blocker-highlighter-status-movement-style",y="data-jsh-status-moved",A="data-jsh-assignee-moved",M="data-jsh-assignee-moved-tooltip",L="data-jsh-status-moved-original-aria-label",k="data-jsh-status-moved-tooltip",at=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),er=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(","),nr=/\b[A-Z][A-Z0-9]+-\d+\b/,Qt="→ 24h",Xt="@ 24h",rr="Без исполнителя",sr=1440*60*1e3,or=60*1e3,ir=300*1e3,te=50,ee=new Map,At=new Map,ne=new Map,_t=new Map,W={ids:new Set,names:new Set,signature:"none"};function Oe(t=document){if(Ke(t),t.getElementById(Zt))return;const e=t.createElement("style");e.id=Zt,e.textContent=`
    [${y}="true"]::after {
      align-items: center !important;
      background: #e3fcef !important;
      border: 1px solid #abf5d1 !important;
      border-radius: 3px !important;
      color: #006644 !important;
      content: "${Qt}" !important;
      display: inline-flex !important;
      font-size: 10px !important;
      font-weight: 700 !important;
      height: 14px !important;
      line-height: 1 !important;
      margin-left: 4px !important;
      padding: 1px 4px !important;
      pointer-events: none !important;
      position: static !important;
      vertical-align: 1px !important;
      white-space: nowrap !important;
    }

    [${y}="true"][${k}] {
      position: relative !important;
    }

    [${y}="true"][${k}]:hover::before,
    [${y}="true"][${k}]:focus::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${k}) !important;
      display: block !important;
      font-size: 12px !important;
      font-weight: 600 !important;
      inset-inline-start: 0 !important;
      line-height: 1.25 !important;
      max-width: 260px !important;
      min-width: max-content !important;
      padding: 6px 8px !important;
      pointer-events: none !important;
      position: absolute !important;
      text-align: left !important;
      top: calc(100% + 6px) !important;
      transition-delay: 0ms !important;
      white-space: nowrap !important;
      z-index: 9999 !important;
    }

    [${A}="true"]:not([${y}="true"])::after {
      align-items: center !important;
      background: #deebff !important;
      border: 1px solid #b3d4ff !important;
      border-radius: 3px !important;
      color: #0747a6 !important;
      content: "${Xt}" !important;
      display: inline-flex !important;
      font-size: 10px !important;
      font-weight: 700 !important;
      height: 14px !important;
      line-height: 1 !important;
      margin-left: 4px !important;
      padding: 1px 4px !important;
      position: relative !important;
      vertical-align: 1px !important;
      white-space: nowrap !important;
    }

    [${y}="true"][${A}="true"]::after {
      content: "${Qt}  ${Xt}" !important;
    }

    [${A}="true"][${M}]:not([${y}="true"]) {
      position: relative !important;
    }

    [${A}="true"][${M}]:not([${y}="true"]):hover::before,
    [${A}="true"][${M}]:not([${y}="true"]):focus::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${M}) !important;
      display: block !important;
      font-size: 12px !important;
      font-weight: 600 !important;
      inset-inline-start: 0 !important;
      line-height: 1.25 !important;
      max-width: 300px !important;
      min-width: max-content !important;
      padding: 6px 8px !important;
      pointer-events: none !important;
      position: absolute !important;
      text-align: left !important;
      top: calc(100% + 6px) !important;
      transition-delay: 0ms !important;
      white-space: nowrap !important;
      z-index: 9999 !important;
    }
  `,t.documentElement.append(e)}async function ar(t,e,n={},r={}){const s=typeof n=="string"?n.trim():"",o=typeof n=="string"?r:n??{},i=o.now??new Date,a=lr(i),l=dr(t,e),c=new Set(l.map(f=>f.card)),d=Array.from(new Set(l.map(f=>f.key))),u=o.fetchImpl??fetch.bind(globalThis),m=s&&d.length>0?await _r(e,s,i,u):W,b=await Er(d,e,a,i,m,u);let g=0;const E=new Map,H=new Map,P=new Map;Oe(He(t)),mr(t,c);for(const f of l){const I=b.get(f.key),St=I?.moved===!0;f.transition=I?.transition??null,f.assigneeTransition=I?.assigneeTransition??null,St&&f.keyElement?(fr(f),g+=1):Be(f.card),hr(f),br(f),St&&!E.has(f.key)&&E.set(f.key,{key:f.key,summary:I.summary||f.summary||f.key,href:f.href,transition:I.transition}),(St||f.assigneeTransition)&&!H.has(f.key)&&H.set(f.key,{key:f.key,summary:I?.summary||f.summary||f.key,href:f.href,transition:f.transition,assigneeTransition:f.assigneeTransition}),I?.finalized&&f.transition&&!P.has(f.key)&&P.set(f.key,{key:f.key,summary:I.summary||f.summary||f.key,href:f.href,transition:f.transition})}return{scanned:l.length,marked:g,movedIssues:Array.from(E.values()),summaryIssues:Array.from(H.values()),finalizedIssues:Array.from(P.values())}}function cr(t){for(const e of Array.from(t.querySelectorAll(`.${Ht}`)))e.remove();ct(t);for(const e of Array.from(t.querySelectorAll(`[${A}]`)))yt(e);for(const e of Array.from(t.querySelectorAll(`[${y}]`)))gt(e);Ke(He(t))}function lr(t=new Date){const e=new Date(t.getTime()-sr);for(;Dr(e);)e.setDate(e.getDate()-1);return e}function D(t){const e=Y(t.getAttribute("data-issue-key"));if(e)return e;const n=Vt(t),r=n?Y(ze(n)):null;return r||Y(t.textContent)}function ur(t,e,n=W){const r=$(t.changelog)?t.changelog:null,s=Array.isArray(r?.histories)?r.histories:[];let o=!1,i=-1/0,a=-1/0,l=null,c="",d=null;for(const u of s){if(!$(u))continue;const m=typeof u.created=="string"?new Date(u.created):null;if(!m||Number.isNaN(m.getTime())||m<e)continue;const b=Array.isArray(u.items)?u.items:[],g=m.getTime();for(const E of b)if($(E)){if(Mr(E)){o=!0,g>=i&&(i=g,l=Rr(E),c=Ye(E.to));continue}vr(E)&&g>=a&&(a=g,d=Nr(E))}}return{statusChanged:o,statusTransition:l,assigneeTransition:d,finalized:l?jr(c,l.to,n):!1}}function dr(t,e){const n=[];for(const r of Array.from(t.querySelectorAll(at)).filter(Or)){const s=D(r);if(!s){pr(r);continue}n.push({card:r,key:s,keyElement:Vt(r,s),href:Ir(r,s,e),summary:Lr(r,s),transition:null,assigneeTransition:null})}return n}function fr(t){for(const e of Array.from(t.card.querySelectorAll(`[${y}]`)))e!==t.keyElement&&gt(e);t.keyElement&&B(t.keyElement,y,"true"),yr(t),Fe(t.card)}function mr(t,e){for(const n of Array.from(t.querySelectorAll(`.${Ht}, .${Ne}`))){const r=n.closest(at);(!r||!e.has(r))&&n.remove()}for(const n of Array.from(t.querySelectorAll(`[${A}]`))){const r=n.closest(at);(!r||!e.has(r))&&yt(n)}for(const n of Array.from(t.querySelectorAll(`[${y}]`))){const r=n.closest(at);(!r||!e.has(r))&&gt(n)}}function pr(t){ct(t),qe(t),Be(t)}function Be(t){Fe(t);for(const e of Array.from(t.querySelectorAll(`[${y}]`)))gt(e)}function hr(t){if(!t.keyElement||!t.assigneeTransition){ct(t.card),qe(t.card);return}const e=Ue(t.assigneeTransition);ct(t.card),gr(t),zt(t.keyElement,"aria-label",L),B(t.keyElement,A,"true"),B(t.keyElement,M,e)}function ct(t){for(const e of Array.from(t.querySelectorAll(`.${Ne}`)))e.remove()}function qe(t){for(const e of Array.from(t.querySelectorAll(`[${A}]`)))yt(e)}function gr(t){for(const e of Array.from(t.card.querySelectorAll(`[${A}]`)))e!==t.keyElement&&yt(e)}function yr(t){if(!t.keyElement||!t.transition){De(t.keyElement);return}const e=Pe(t.transition);zt(t.keyElement,"aria-label",L),B(t.keyElement,k,e)}function br(t){if(!t.keyElement)return;const e=[t.transition&&t.keyElement.hasAttribute(k)?Pe(t.transition):null,t.assigneeTransition&&t.keyElement.hasAttribute(M)?Ue(t.assigneeTransition):null].filter(n=>!!n);if(e.length===0){t.keyElement.hasAttribute(L)&&Gt(t.keyElement,"aria-label",L);return}zt(t.keyElement,"aria-label",L),B(t.keyElement,"aria-label",`${t.key}: ${e.join("; ")}`)}function gt(t){O(t,y),De(t)}function yt(t){O(t,A),O(t,M),!t.hasAttribute(k)&&t.hasAttribute(L)&&Gt(t,"aria-label",L)}function De(t){!t||!t.hasAttribute(k)||(Gt(t,"aria-label",L),O(t,k))}function zt(t,e,n){t.hasAttribute(n)||B(t,n,t.getAttribute(e)??"")}function Gt(t,e,n){if(!t.hasAttribute(n)){O(t,e);return}const r=t.getAttribute(n)??"";r?B(t,e,r):O(t,e),O(t,n)}function B(t,e,n){t.getAttribute(e)!==n&&t.setAttribute(e,n)}function O(t,e){t.hasAttribute(e)&&t.removeAttribute(e)}function Pe(t){return`${t.from} → ${t.to}`}function Ue(t){return`Исполнитель: ${t.from} → ${t.to}`}function Fe(t){for(const e of Array.from(t.querySelectorAll(`.${Ht}`)))e.remove()}function Ke(t){t.getElementById(tr)?.remove()}function He(t){return t instanceof Document?t:t.ownerDocument??document}async function Er(t,e,n,r,s,o=fetch.bind(globalThis)){const i=new Map,a=[],l=[],c=qr(n),d=r.getTime();for(const u of t){const m=oe(u,c,s.signature),b=ee.get(m);if(b&&b.expiresAt>d){i.set(u,b.movement);continue}const g=At.get(m);if(g){l.push([u,g]);continue}a.push(u)}for(const u of Br(a)){const m=Sr(u,e,n,s,o);for(const b of u){const g=oe(b,c,s.signature),E=m.then(H=>{const P=H.get(b)??{moved:!1,finalized:!1,summary:"",transition:null,assigneeTransition:null};return ee.set(g,{expiresAt:d+or,movement:P}),P}).finally(()=>{At.delete(g)});At.set(g,E),l.push([b,E])}}for(const[u,m]of l)i.set(u,await m);return i}async function Sr(t,e,n,r,s){const o=new Map;if(t.length===0)return o;try{const i=await s(Ar(e,t),{credentials:"same-origin",headers:{Accept:"application/json"}});if(!i.ok)return o;const a=await i.json(),l=Array.isArray(a.issues)?a.issues:[];for(const c of l){if(!$(c))continue;const d=Y(c.key);if(!d)continue;const u=ur(c,n,r);o.set(d,{moved:u.statusChanged,finalized:u.finalized,transition:u.statusTransition,summary:$r(c),assigneeTransition:u.assigneeTransition})}}catch{return o}return o}function Ar(t,e){const n=new URL("/rest/api/2/search",t);return n.searchParams.set("jql",`key in (${e.map(r=>`"${r}"`).join(",")})`),n.searchParams.set("fields","summary"),n.searchParams.set("expand","changelog"),n.searchParams.set("maxResults",String(e.length)),n.toString()}async function _r(t,e,n,r){const s=kr(t,e),o=n.getTime(),i=ne.get(s);if(i&&i.expiresAt>o)return i.lookup;const a=_t.get(s);if(a)return a;const l=wr(t,e,r).then(c=>(ne.set(s,{expiresAt:o+ir,lookup:c}),c)).finally(()=>{_t.delete(s)});return _t.set(s,l),l}async function wr(t,e,n){try{const r=await n(xr(t,e),{credentials:"same-origin",headers:{Accept:"application/json"}});return r.ok?Tr(await r.json()):W}catch{return W}}function kr(t,e){try{return`${new URL(t).origin}:${e}`}catch{return`${t}:${e}`}}function xr(t,e){return new URL(`/rest/greenhopper/1.0/rapidviewconfig/editmodel.json?rapidViewId=${encodeURIComponent(e)}`,t).toString()}function Tr(t){const e=$(t.rapidListConfig)?t.rapidListConfig:null,s=(Array.isArray(e?.mappedColumns)?e.mappedColumns:[]).filter(l=>$(l)&&l.isKanPlanColumn!==!0).at(-1),o=Array.isArray(s?.mappedStatuses)?s.mappedStatuses:[],i=new Set,a=new Set;for(const l of o){if(!$(l))continue;const c=Ye(l.id),d=We(l.name);c&&i.add(c),d&&a.add(d)}return Cr(i,a)}function Cr(t,e){if(t.size===0&&e.size===0)return W;const n=Array.from(t).sort(),r=Array.from(e).sort();return{ids:t,names:e,signature:JSON.stringify({ids:n,names:r})}}function Vt(t,e){for(const n of Array.from(t.querySelectorAll(er))){const r=Y(ze(n));if(r&&(!e||r===e))return n}return null}function ze(t){const e=t instanceof HTMLAnchorElement?t.href:"";return[t.getAttribute("data-issue-key"),e,t.textContent].filter(Boolean).join(" ")}function Ir(t,e,n){const r=Vt(t,e),s=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(s)try{return new URL(s,n).toString()}catch{return s}return new URL(`/browse/${e}`,n).toString()}function Lr(t,e){const n=t.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=se(n?.textContent,e);return r||se(t.getAttribute("title")||t.getAttribute("aria-label")||t.textContent,e)}function $r(t){const e=$(t.fields)?t.fields:null;return typeof e?.summary=="string"?e.summary.trim():""}function Rr(t){const e=q(t.fromString),n=q(t.toString);return!e||!n?null:{from:e,to:n}}function jr(t,e,n){return n.ids.size===0&&n.names.size===0?!1:t&&n.ids.size>0?n.ids.has(t):n.names.has(We(e))}function Mr(t){return Ge(t)==="status"||Ve(t)==="status"}function vr(t){const e=Ge(t),n=Ve(t);return e==="assignee"||n==="assignee"||n==="исполнитель"}function Ge(t){return q(t.fieldId).toLowerCase()}function Ve(t){return q(t.field).toLowerCase()}function Nr(t){return{from:re(t.fromString),to:re(t.toString)}}function re(t){return q(t)||rr}function q(t){return typeof t=="string"?t.trim():""}function Ye(t){return typeof t=="number"&&Number.isFinite(t)?String(t):q(t)}function We(t){return q(t).replace(/\s+/g," ").toLowerCase()}function se(t,e){return typeof t!="string"?"":t.replace(e,"").replace(/\s+/g," ").trim()}function Y(t){return typeof t!="string"?null:t.match(nr)?.[0]??null}function Or(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function Br(t){const e=[];for(let n=0;n<t.length;n+=te)e.push(t.slice(n,n+te));return e}function qr(t){return Math.floor(t.getTime()/6e4)}function oe(t,e,n){return`${t}:${e}:${n}`}function Dr(t){const e=t.getDay();return e===0||e===6}function $(t){return typeof t=="object"&&t!==null}const K="jira-swimlane-blocker-highlighter-controls",ie="jira-swimlane-blocker-highlighter-controls-style",Je=/панель\s+kanban/i,Pr=["h1","h2","h3","h4","[role='heading']",".ghx-heading",".subnavigator-title",".aui-page-header-main h1",".aui-page-header-main h2"].join(","),Ur="#ghx-controls-work, .ghx-controls-work",Fr=".ghx-controls-filters, .js-quickfilter-selector",Kr="#js-work-quickfilters",Hr="#subnav-title";function Ze(t){for(const e of Array.from(t.querySelectorAll(Pr)))if(Je.test(Xe(e.textContent))&&tn(e))return e;return null}function Lt(t,e,n){zr(t);const r=Gr(t);if(!r)return null;const s=Vr(t);e.dataset.jshBoardControlOrder=String(n),Yr(t,r,s);const o=Array.from(s.children).find(i=>Zr(i)>n);return(e.parentElement!==s||o&&o!==e.nextElementSibling)&&s.insertBefore(e,o??null),s}function Qe(t,e){const n=Yt(t),r=n.getElementById(e),s=n.getElementById(K);r?.remove(),s&&s.children.length===0&&s.remove()}function ae(t){return t instanceof Element?!!t.closest(`#${K}`):!!t.parentElement?.closest(`#${K}`)}function Yt(t){return t instanceof Document?t:t.ownerDocument??document}function zr(t){if(t.getElementById(ie))return;const e=t.createElement("style");e.id=ie,e.textContent=`
    #${K} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 8px !important;
      margin-right: 0 !important;
      vertical-align: middle !important;
      white-space: nowrap !important;
    }
  `,t.documentElement.append(e)}function Gr(t){return t.querySelector(Ur)?.querySelector(Fr)??null}function Vr(t){const e=t.getElementById(K);if(e)return e;const n=t.createElement("span");return n.id=K,n}function Yr(t,e,n){const r=Wr(t)??Jr(e);if(r.kind==="after"){if(n.parentElement===r.container&&n.previousElementSibling===r.previous)return;r.container.insertBefore(n,r.previous.nextSibling);return}n.parentElement===r.container&&n.nextSibling===r.before||r.container.insertBefore(n,r.before)}function Wr(t){const e=t.querySelector(Hr);return!e?.parentElement||!Je.test(Xe(e.textContent))||!tn(e)?null:{kind:"after",container:e.parentElement,previous:e}}function Jr(t){const e=t.querySelector(Kr);return{kind:"before",container:t,before:e??t.firstChild}}function Zr(t){const e=Number(t.dataset.jshBoardControlOrder);return Number.isFinite(e)?e:Number.POSITIVE_INFINITY}function Xe(t){return(t??"").replace(/\s+/g," ").trim()}function tn(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}const h="jira-swimlane-blocker-highlighter-status-summary",ce="jira-swimlane-blocker-highlighter-status-summary-style",le=10;function Qr(t=document){if(t.getElementById(ce))return;const e=t.createElement("style");e.id=ce,e.textContent=`
    #${h} {
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 0 !important;
      position: relative !important;
      vertical-align: middle !important;
      z-index: 20 !important;
    }

    #${h} .jsh-status-summary__control {
      display: inline-flex !important;
      position: relative !important;
    }

    #${h} .jsh-status-summary__button {
      align-items: center !important;
      background: #deebff !important;
      border: 1px solid transparent !important;
      border-radius: 999px !important;
      box-sizing: border-box !important;
      color: #0747a6 !important;
      cursor: pointer !important;
      display: inline-flex !important;
      font: 700 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      justify-content: center !important;
      min-height: 22px !important;
      min-width: 22px !important;
      padding: 3px 7px !important;
      white-space: nowrap !important;
    }

    #${h} .jsh-status-summary__button--finalized {
      background: #e3fcef !important;
      color: #006644 !important;
    }

    #${h} .jsh-status-summary__button:hover,
    #${h} .jsh-status-summary__button:focus {
      background: #cce0ff !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    #${h} .jsh-status-summary__button--finalized:hover,
    #${h} .jsh-status-summary__button--finalized:focus {
      background: #abf5d1 !important;
    }

    #${h} .jsh-status-summary__menu {
      background: #ffffff !important;
      border: 1px solid #dfe1e6 !important;
      border-radius: 6px !important;
      box-shadow: 0 8px 20px rgba(9, 30, 66, 0.2) !important;
      color: #172b4d !important;
      box-sizing: border-box !important;
      font: 13px/1.35 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      inline-size: min(360px, 80vw) !important;
      inset-inline-start: 0 !important;
      margin-top: 6px !important;
      max-height: 320px !important;
      overflow: auto !important;
      overflow-wrap: anywhere !important;
      padding: 6px !important;
      position: absolute !important;
      top: 100% !important;
      white-space: normal !important;
    }

    #${h} .jsh-status-summary__item {
      border-radius: 4px !important;
      color: #172b4d !important;
      display: block !important;
      overflow-wrap: anywhere !important;
      padding: 7px 8px !important;
      text-decoration: none !important;
      white-space: normal !important;
    }

    #${h} .jsh-status-summary__item:hover,
    #${h} .jsh-status-summary__item:focus {
      background: #f4f5f7 !important;
      outline: none !important;
    }

    #${h} .jsh-status-summary__key {
      color: #0052cc !important;
      font-weight: 700 !important;
    }

    #${h} .jsh-status-summary__empty {
      color: #5e6c84 !important;
      padding: 8px !important;
      white-space: nowrap !important;
    }
  `,t.documentElement.append(e)}function ue(t,e){const n=Yt(t);if(!Ze(t))return en(t),!1;Qr(n);const s=Xr(n),o=ns(e);if(s.dataset.jshStatusSummarySignature===o)return Lt(n,s,le),!0;const i=s.querySelector(".jsh-status-summary__button--changed")?.getAttribute("aria-expanded")==="true",a=s.querySelector(".jsh-status-summary__button--finalized")?.getAttribute("aria-expanded")==="true";return s.dataset.jshStatusSummarySignature=o,s.replaceChildren(),s.append(de(n,"changed",e.changedIssues,i),de(n,"finalized",e.finalizedIssues,a)),Lt(n,s,le),!0}function en(t){Qe(t,h)}function Xr(t){const e=t.getElementById(h);if(e)return e;const n=t.createElement("span");return n.id=h,n}function de(t,e,n,r){const s=t.createElement("span"),o=`${h}-${e}-menu`;return s.className="jsh-status-summary__control",s.append(ts(t,e,n.length,o,r),rs(t,e,n,o,r)),s}function ts(t,e,n,r,s){const o=t.createElement("button");return o.className=`jsh-status-summary__button jsh-status-summary__button--${e}`,o.type="button",o.textContent=e==="finalized"?`✓ ${n}`:String(n),o.setAttribute("aria-label",es(e,n)),o.setAttribute("aria-controls",r),o.setAttribute("aria-expanded",String(s)),o.addEventListener("click",i=>{i.preventDefault(),i.stopPropagation();const a=o.getAttribute("aria-expanded")!=="true",l=t.getElementById(r),c=o.closest(`#${h}`);for(const d of Array.from(c?.querySelectorAll(".jsh-status-summary__button")??[]))d!==o&&d.setAttribute("aria-expanded","false");for(const d of Array.from(c?.querySelectorAll(".jsh-status-summary__menu")??[]))d!==l&&d.toggleAttribute("hidden",!0);o.setAttribute("aria-expanded",String(a)),l&&l.toggleAttribute("hidden",!a)}),o}function es(t,e){return t==="finalized"?`Задачи, перешедшие в финальный статус за рабочие сутки: ${e}`:`Задачи с изменениями за рабочие сутки: ${e}`}function ns(t){return JSON.stringify({changedIssues:t.changedIssues.map(e=>({key:e.key,summary:e.summary,href:e.href,transitionFrom:e.transition?.from??"",transitionTo:e.transition?.to??"",assigneeFrom:e.assigneeTransition?.from??"",assigneeTo:e.assigneeTransition?.to??""})),finalizedIssues:t.finalizedIssues.map(e=>({key:e.key,summary:e.summary,href:e.href,transitionFrom:e.transition.from,transitionTo:e.transition.to}))})}function rs(t,e,n,r,s){const o=t.createElement("div");if(o.className=`jsh-status-summary__menu jsh-status-summary__menu--${e}`,o.id=r,o.setAttribute("role","menu"),o.toggleAttribute("hidden",!s),n.length===0){const i=t.createElement("div");return i.className="jsh-status-summary__empty",i.textContent=e==="finalized"?"Нет задач, перешедших в финальный статус":"Нет задач с изменениями",o.append(i),o}for(const i of n)o.append(ss(t,i));return o}function ss(t,e){const n=t.createElement("a"),r=t.createElement("span"),s=t.createElement("span"),o=t.createElement("span"),i=[];n.className="jsh-status-summary__item",n.href=e.href,n.setAttribute("role","menuitem"),r.className="jsh-status-summary__key",r.textContent=e.key,s.textContent=` - ${e.summary||e.key}`,n.append(r,s),e.transition&&i.push(`${e.transition.from} → ${e.transition.to}`);const a="assigneeTransition"in e?e.assigneeTransition:null;return a&&i.push(`Исполнитель: ${a.from} → ${a.to}`),i.length>0&&(o.textContent=` (${i.join("; ")})`,n.append(o)),n}const os=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),is=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(",");function as(t,e){const n=new Map;for(const r of Array.from(t.querySelectorAll(os)).filter(ms)){const s=D(r);!s||n.has(s)||n.set(s,{key:s,href:us(r,s,e),summary:ds(r,s)})}return Array.from(n.values())}function cs(t,e,n,r,s=new Date){return{id:ls(s),boardId:t.boardId,boardName:t.name,jiraBaseUrl:e,createdAt:s.toISOString(),historyMonths:r,issues:n}}function ls(t){const e=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():Math.random().toString(36).slice(2,10);return`gantt-${t.getTime()}-${e}`}function us(t,e,n){const r=fs(t,e),s=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(s)try{return new URL(s,n).toString()}catch{return s}return new URL(`/browse/${e}`,n).toString()}function ds(t,e){const n=t.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=fe(n?.textContent,e);return r||fe(t.getAttribute("title")||t.getAttribute("aria-label")||t.textContent,e)||e}function fs(t,e){for(const n of Array.from(t.querySelectorAll(is)))if(D(n)===e)return n;return null}function fe(t,e){return typeof t!="string"?"":t.replace(e,"").replace(/\s+/g," ").trim()}function ms(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}const v="jira-swimlane-blocker-highlighter-gantt-button",me="jira-swimlane-blocker-highlighter-gantt-button-style",ps=20;function nn(t=document){if(t.getElementById(me))return;const e=t.createElement("style");e.id=me,e.textContent=`
    #${v} {
      display: inline-flex !important;
      margin-left: 0 !important;
      position: relative !important;
      vertical-align: middle !important;
      z-index: 20 !important;
    }

    #${v} .jsh-gantt-button {
      align-items: center !important;
      background: #f4f5f7 !important;
      border: 1px solid #dfe1e6 !important;
      border-radius: 3px !important;
      box-sizing: border-box !important;
      color: #172b4d !important;
      cursor: pointer !important;
      display: inline-flex !important;
      font: 600 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      min-height: 22px !important;
      padding: 3px 8px !important;
      white-space: nowrap !important;
    }

    #${v} .jsh-gantt-button:hover,
    #${v} .jsh-gantt-button:focus {
      background: #ebecf0 !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }
  `,t.documentElement.append(e)}function pe(t,e,n,r){const s=Yt(t);if(!Ze(t))return rn(t),!1;nn(s);const i=gs(s),a=ys(s,i);return a.onclick=l=>{l.preventDefault(),l.stopPropagation(),hs(s,e,n,r,a)},Lt(s,i,ps),!0}function rn(t){Qe(t,v)}async function hs(t,e,n,r,s){const o=cs(e,n,as(t,n),r);s.disabled=!0;try{await chrome.runtime.sendMessage({type:"open-gantt",snapshot:o})}finally{s.disabled=!1}}function gs(t){const e=t.getElementById(v);if(e)return e;const n=t.createElement("span");return n.id=v,n}function ys(t,e){const n=e.querySelector(".jsh-gantt-button");if(n)return n;const r=t.createElement("button");return r.className="jsh-gantt-button",r.type="button",r.textContent="Gantt",r.setAttribute("aria-label","Open Gantt forecast report"),e.replaceChildren(r),r}const he=10,wt=255,sn=3;function on(t){const e=[],n=[],r=new Set;for(const s of t.split(/\r?\n/)){const o=s.trim();if(!o)continue;const i=o.toLocaleLowerCase();if(r.has(i)){n.push(o);continue}r.add(i),e.push(o)}return{services:e,duplicates:n}}function an(t,e){const{services:n,duplicates:r}=on(e);if(n.length===0)return{drafts:[{service:null,summary:t}],duplicates:r,errors:[]};if(n.length>he)return{drafts:[],duplicates:r,errors:[`Можно указать не более ${he} уникальных сервисов.`]};const s=[],o=[];for(const i of n){const a=Ss(i,t);if(a===null){o.push(`Префикс сервиса «${i}» не помещается в summary Jira.`);continue}s.push({service:i,summary:a})}return{drafts:o.length>0?[]:s,duplicates:r,errors:o}}async function bs(t,e,n,r,s=sn){const o=e.map(()=>null);let i=0,a=0;return lt(r,i,a,e.length,o),await ln(e.length,s,async l=>{const c=await cn(t,e[l],n);o[l]=c,i+=1,c.status==="complete"&&(a+=1),lt(r,i,a,e.length,o)}),_s(o)}async function Es(t,e,n,r,s=sn){const o=[...e],i=e.flatMap((c,d)=>c.status==="created-incomplete"||c.status==="create-rejected"?[d]:[]);let a=0,l=0;return lt(r,a,l,i.length,o),await ln(i.length,s,async c=>{const d=i[c],u=o[d],m=await As(t,u,n);o[d]=m,a+=1,m.status==="complete"&&(l+=1),lt(r,a,l,i.length,o)}),o}function Ss(t,e){const n=`[${t}] `,r=Array.from(n);if(r.length+1>wt)return null;const s=Array.from(e);if(r.length+s.length<=wt)return`${n}${e}`;const o=wt-r.length-1;return`${n}${s.slice(0,o).join("")}…`}async function cn(t,e,n){const r=await n.createSubtask(t,e.summary);if(r.kind==="rejected")return{status:"create-rejected",service:e.service,summary:e.summary,message:r.message};if(r.kind==="unknown")return{status:"create-unknown",service:e.service,summary:e.summary,message:r.message};const s=await n.updateCopiedFields(r.key,t);return s.kind==="failed"?{status:"created-incomplete",service:e.service,summary:e.summary,issueKey:r.key,message:s.message}:{status:"complete",service:e.service,summary:e.summary,issueKey:r.key}}async function As(t,e,n){if(e.status==="create-rejected")return cn(t,{service:e.service,summary:e.summary},n);if(e.status==="created-incomplete"){const r=await n.updateCopiedFields(e.issueKey,t);return r.kind==="failed"?{...e,message:r.message}:{status:"complete",service:e.service,summary:e.summary,issueKey:e.issueKey}}return e}async function ln(t,e,n){let r=0;const s=Math.min(t,Math.max(1,Math.floor(e))),o=Array.from({length:s},async()=>{for(;r<t;){const i=r;r+=1,await n(i)}});await Promise.all(o)}function lt(t,e,n,r,s){t?.({settled:e,successful:n,total:r,results:[...s]})}function _s(t){return t.map(e=>{if(!e)throw new Error("Batch worker finished without a result.");return e})}const p="jira-swimlane-blocker-highlighter-copy-to-subtask-dialog",ge=`${p}-title`,ws=`
  #${p} {
    align-items: flex-start !important;
    background: rgba(9, 30, 66, 0.54) !important;
    box-sizing: border-box !important;
    display: flex !important;
    inset: 0 !important;
    justify-content: center !important;
    overflow-y: auto !important;
    padding: 64px 20px 20px !important;
    position: fixed !important;
    z-index: 10000 !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__panel {
    background: #fff !important;
    border-radius: 6px !important;
    box-shadow: 0 12px 32px rgba(9, 30, 66, 0.28) !important;
    box-sizing: border-box !important;
    color: #172b4d !important;
    font: 14px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    max-width: 640px !important;
    padding: 20px !important;
    width: 100% !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__title {
    color: #172b4d !important;
    font: 600 20px/1.25 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    margin: 0 0 16px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__label {
    display: block !important;
    font-weight: 600 !important;
    margin-bottom: 6px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__services {
    background: #fff !important;
    border: 1px solid #dfe1e6 !important;
    border-radius: 3px !important;
    box-sizing: border-box !important;
    color: #172b4d !important;
    display: block !important;
    font: inherit !important;
    min-height: 112px !important;
    padding: 8px !important;
    resize: vertical !important;
    width: 100% !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__meta,
  #${p} .jsh-copy-to-subtask-dialog__duplicates {
    color: #5e6c84 !important;
    margin-top: 6px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__validation,
  #${p} .jsh-copy-to-subtask-dialog__result-error {
    color: #bf2600 !important;
    margin-top: 6px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__preview {
    margin: 16px 0 !important;
    max-height: 220px !important;
    overflow-y: auto !important;
    padding-left: 22px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__progress {
    font-weight: 600 !important;
    margin: 16px 0 !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__results {
    display: grid !important;
    gap: 10px !important;
    margin-top: 14px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__result {
    border-top: 1px solid #dfe1e6 !important;
    padding-top: 10px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__result-service {
    font-weight: 600 !important;
    margin-right: 8px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__result-summary,
  #${p} .jsh-copy-to-subtask-dialog__result-status {
    margin-top: 4px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__footer {
    display: flex !important;
    gap: 8px !important;
    justify-content: flex-end !important;
    margin-top: 18px !important;
  }

  #${p} button {
    border: 1px solid #dfe1e6 !important;
    border-radius: 3px !important;
    cursor: pointer !important;
    font: 600 14px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    min-height: 32px !important;
    padding: 8px 12px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__submit,
  #${p} .jsh-copy-to-subtask-dialog__retry {
    background: #0052cc !important;
    border-color: #0052cc !important;
    color: #fff !important;
  }

  #${p} button:disabled,
  #${p} textarea:disabled {
    cursor: not-allowed !important;
    opacity: 0.65 !important;
  }
`,$t=new WeakMap;function ks(t){const e=t.root.getElementById(p);if(e){e.querySelector(".jsh-copy-to-subtask-dialog__services")?.focus();return}const n=Cs(t.root);let r=!1;const s=(c=!1)=>{r&&!c||(t.root.removeEventListener("keydown",o),$t.delete(n.overlay),n.overlay.remove(),t.trigger.isConnected&&t.trigger.focus())},o=c=>{c.key==="Escape"&&s()},i=c=>{Ls(n,c)},a=c=>{r=!1,Rs(n,t,c,s,async()=>{r=!0,$s(n,{settled:0,successful:0,total:dn(c)});const d=await Es(t.source,c,t.api,i);a(d)})},l=async()=>{const c=an(t.source.summary,n.textarea.value);if(c.errors.length>0){rt(n,t.source.summary);return}r=!0,n.textarea.disabled=!0,n.cancel.disabled=!0,n.submit.disabled=!0;try{const d=await bs(t.source,c.drafts,t.api,i);if(!n.overlay.isConnected)return;if(d.length===1&&d[0]?.status==="complete"){const u=d[0].issueKey;r=!1,s(),t.openImpl(new URL(`/browse/${encodeURIComponent(u)}`,t.jiraBaseUrl).toString(),"_blank","noopener,noreferrer");return}a(d)}catch(d){r=!1,n.textarea.disabled=!1,n.cancel.disabled=!1,n.validation.textContent=d instanceof Error?d.message:String(d),rt(n,t.source.summary)}};n.textarea.addEventListener("input",()=>rt(n,t.source.summary)),n.cancel.addEventListener("click",()=>s()),n.submit.addEventListener("click",c=>{c.preventDefault(),l()}),n.overlay.addEventListener("click",c=>{c.target===n.overlay&&s()}),t.root.addEventListener("keydown",o),$t.set(n.overlay,()=>s(!0)),t.root.body.append(n.overlay),rt(n,t.source.summary),n.textarea.focus()}function xs(t){const e=t.getElementById(p);if(!e)return;const n=$t.get(e);n?n():e.remove()}function Ts(t){return t instanceof Element?!!t.closest(`#${p}`):!!t.parentElement?.closest(`#${p}`)}function Cs(t){const e=t.createElement("div");e.id=p,e.setAttribute("role","dialog"),e.setAttribute("aria-modal","true"),e.setAttribute("aria-labelledby",ge);const n=t.createElement("div");n.className="jsh-copy-to-subtask-dialog__panel";const r=t.createElement("h2");r.id=ge,r.className="jsh-copy-to-subtask-dialog__title",r.textContent="Копировать в подзадачи";const s=t.createElement("label");s.className="jsh-copy-to-subtask-dialog__label",s.htmlFor=`${p}-services`,s.textContent="Сервисы — по одному на строку";const o=t.createElement("textarea");o.id=s.htmlFor,o.className="jsh-copy-to-subtask-dialog__services",o.placeholder="Оставьте пустым, чтобы создать одну обычную подзадачу";const i=t.createElement("div");i.className="jsh-copy-to-subtask-dialog__meta";const a=t.createElement("div");a.className="jsh-copy-to-subtask-dialog__duplicates";const l=t.createElement("div");l.className="jsh-copy-to-subtask-dialog__validation",l.setAttribute("role","alert");const c=t.createElement("ul");c.className="jsh-copy-to-subtask-dialog__preview";const d=t.createElement("div");d.className="jsh-copy-to-subtask-dialog__footer";const u=t.createElement("button");u.type="button",u.className="jsh-copy-to-subtask-dialog__cancel",u.textContent="Отмена";const m=t.createElement("button");return m.type="button",m.className="jsh-copy-to-subtask-dialog__submit",d.append(u,m),n.append(r,s,o,i,a,l,c,d),e.append(n),{overlay:e,panel:n,title:r,textarea:o,count:i,duplicates:a,validation:l,preview:c,cancel:u,submit:m}}function rt(t,e){const n=an(e,t.textarea.value),r=on(t.textarea.value),s=r.services.length||1;t.count.textContent=`Уникальных сервисов: ${r.services.length}`,t.duplicates.textContent=n.duplicates.length>0?`Дубли пропущены: ${n.duplicates.join(", ")}`:"",t.validation.textContent=n.errors.join(" "),t.submit.disabled=n.errors.length>0,t.submit.textContent=Is(s),t.preview.replaceChildren(...n.drafts.map(o=>{const i=t.preview.ownerDocument.createElement("li");return i.className="jsh-copy-to-subtask-dialog__preview-item",i.textContent=o.summary,i}))}function Is(t){const e=t%100,n=t%10,r=n===1&&e!==11?"подзадачу":n>=2&&n<=4&&(e<12||e>14)?"подзадачи":"подзадач";return`Создать ${t} ${r}`}function Ls(t,e){let n=t.panel.querySelector(".jsh-copy-to-subtask-dialog__progress");n||(n=t.panel.ownerDocument.createElement("div"),n.className="jsh-copy-to-subtask-dialog__progress",n.setAttribute("role","status"),t.preview.insertAdjacentElement("afterend",n)),n.textContent=un(e)}function $s(t,e){const n=t.panel.ownerDocument.createElement("div");n.className="jsh-copy-to-subtask-dialog__progress",n.setAttribute("role","status"),n.textContent=un(e),t.panel.replaceChildren(t.title,n)}function un(t){return`Обработано ${t.settled} из ${t.total} · успешно ${t.successful}`}function Rs(t,e,n,r,s){const o=t.panel.ownerDocument,i=o.createElement("div");i.className="jsh-copy-to-subtask-dialog__results";for(const c of n)i.append(js(o,e,c));const a=o.createElement("div");if(a.className="jsh-copy-to-subtask-dialog__footer",dn(n)>0){const c=o.createElement("button");c.type="button",c.className="jsh-copy-to-subtask-dialog__retry",c.textContent="Повторить ошибки",c.addEventListener("click",()=>{s()}),a.append(c)}const l=o.createElement("button");l.type="button",l.className="jsh-copy-to-subtask-dialog__close",l.textContent="Закрыть",l.addEventListener("click",()=>r()),a.append(l),t.panel.replaceChildren(t.title,i,a)}function js(t,e,n){const r=t.createElement("div");r.className="jsh-copy-to-subtask-dialog__result",r.dataset.status=n.status;const s=t.createElement("span");if(s.className="jsh-copy-to-subtask-dialog__result-service",s.textContent=n.service??e.source.key,r.append(s),"issueKey"in n){const a=t.createElement("a");a.href=new URL(`/browse/${encodeURIComponent(n.issueKey)}`,e.jiraBaseUrl).toString(),a.target="_blank",a.rel="noopener noreferrer",a.textContent=n.issueKey,r.append(a)}const o=t.createElement("div");o.className="jsh-copy-to-subtask-dialog__result-summary",o.textContent=n.summary;const i=t.createElement("div");if(i.className="jsh-copy-to-subtask-dialog__result-status",i.textContent=Ms(n),r.append(o,i),n.status!=="complete"){const a=t.createElement("div");a.className="jsh-copy-to-subtask-dialog__result-error",a.textContent=n.status==="create-unknown"?`${n.message} Результат неизвестен: повтор может создать дубль; проверьте подзадачи родителя.`:n.message,r.append(a)}return r}function Ms(t){switch(t.status){case"complete":return"Создано";case"created-incomplete":return"Создано, но не все поля перенесены";case"create-rejected":return"Не создано";case"create-unknown":return"Результат создания неизвестен"}}function dn(t){return t.filter(e=>e.status==="created-incomplete"||e.status==="create-rejected").length}const vs="Подзадача",Ns="summary,description,labels,components,project,issuetype",Os=3e4,Bs=(t,e)=>fetch(t,e);class fn extends Error{}function qs(t,e=Bs,n=Os){return{loadSourceIssue:r=>Ds(t,r,e),createSubtask:(r,s)=>Ps(t,r,s,e,n),updateCopiedFields:(r,s)=>Fs(t,r,s,e,n)}}async function Ds(t,e,n){try{const r=new URL(`/rest/api/2/issue/${encodeURIComponent(e)}`,t);r.searchParams.set("fields",Ns);const s=await n(r.toString(),{credentials:"same-origin",headers:{Accept:"application/json"}});return s.ok?Ks(await s.json(),e):null}catch{return null}}async function Ps(t,e,n,r,s){try{const o=await mn(r,new URL("/rest/api/2/issue",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:Us(e,n)})},s);if(!o.ok){const l=await hn(o);return o.status>=400&&o.status<500&&o.status!==408?{kind:"rejected",message:l}:{kind:"unknown",message:l}}const i=await o.json().catch(()=>null),a=R(i)&&typeof i.key=="string"?i.key:"";return a?{kind:"created",key:a}:{kind:"unknown",message:"Jira created the subtask but did not return its key."}}catch(o){return{kind:"unknown",message:pn(o,s)}}}function Us(t,e){const n={project:t.project.id?{id:t.project.id}:{key:t.project.key},parent:{key:t.key},issuetype:{name:vs},summary:e};return"description"in t&&(n.description=t.description),n}async function Fs(t,e,n,r,s){const o={};if(n.labels&&(o.labels=n.labels),n.components&&n.components.length>0&&(o.components=n.components),Object.keys(o).length===0)return{kind:"updated"};try{const i=await mn(r,new URL(`/rest/api/2/issue/${encodeURIComponent(e)}`,t).toString(),{method:"PUT",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:o})},s);return i.ok?{kind:"updated"}:{kind:"failed",message:await hn(i)}}catch(i){return{kind:"failed",message:pn(i,s)}}}async function mn(t,e,n,r){const s=new AbortController,o=window.setTimeout(()=>s.abort(),r);try{return await t(e,{...n,signal:s.signal})}catch(i){throw s.signal.aborted?new fn:i}finally{window.clearTimeout(o)}}function pn(t,e){return t instanceof fn?`Jira request timed out after ${e} ms.`:t instanceof Error?t.message:String(t)}function Ks(t,e){if(!R(t)||!R(t.fields))return null;const n=typeof t.key=="string"?t.key:e,r=t.fields,s=Hs(r.project),o=zs(r.issuetype),i=typeof r.summary=="string"?r.summary:"";if(!s||!o||!i)return null;const a={key:n,project:s,issueTypeName:o,summary:i};"description"in r&&(a.description=r.description);const l=Gs(r.labels);l&&(a.labels=l);const c=Vs(r.components);return c&&(a.components=c),a}function Hs(t){if(!R(t))return null;const e=typeof t.id=="string"?t.id:"",n=typeof t.key=="string"?t.key:"";return!e&&!n?null:{...e?{id:e}:{},...n?{key:n}:{}}}function zs(t){return R(t)&&typeof t.name=="string"?t.name:""}function Gs(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):null}function Vs(t){if(!Array.isArray(t))return null;const e=t.flatMap(n=>!R(n)||typeof n.id!="string"||!n.id?[]:[{id:n.id}]);return e.length>0?e:null}async function hn(t){const e=`Jira request failed: ${t.status} ${t.statusText}`.trim(),n=await t.text().catch(()=>"");if(!n)return e;try{const r=JSON.parse(n),s=Ys(r);return s.length>0?s.join(" "):n}catch{return n}}function Ys(t){if(!R(t))return[];const e=Array.isArray(t.errorMessages)?t.errorMessages.filter(r=>typeof r=="string"):[],n=R(t.errors)?Object.entries(t.errors).flatMap(([r,s])=>typeof s=="string"?[`${r}: ${s}`]:[]):[];return[...e,...n]}function R(t){return typeof t=="object"&&t!==null}const x="jira-swimlane-blocker-highlighter-copy-to-subtask",ye="jira-swimlane-blocker-highlighter-copy-to-subtask-style",Ws="SLR",Js=new Set(["Задача","Ошибка","Техдолг"]),Zs=/\/browse\/(SLR-\d+)\/?$/i,gn="Копировать в подзадачи",Qs=(t,e)=>fetch(t,e),be=new WeakMap;function yn(t=document){if(t.getElementById(ye))return;const e=t.createElement("style");e.id=ye,e.textContent=`
    #${x} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 8px !important;
      margin-left: 8px !important;
      vertical-align: middle !important;
    }

    #${x} .jsh-copy-to-subtask__button {
      align-items: center !important;
      background: #f4f5f7 !important;
      border: 1px solid #dfe1e6 !important;
      border-radius: 3px !important;
      box-sizing: border-box !important;
      color: #172b4d !important;
      cursor: pointer !important;
      display: inline-flex !important;
      font: 600 12px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      min-height: 24px !important;
      padding: 4px 10px !important;
      white-space: nowrap !important;
    }

    #${x} .jsh-copy-to-subtask__button:hover,
    #${x} .jsh-copy-to-subtask__button:focus {
      background: #ebecf0 !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    ${ws}
  `,t.documentElement.append(e)}async function Xs(t,e,n={}){const r=bn(t),s=ro(r);if(!s)return Rt(t),!1;const o=n.fetchImpl??Qs,i=qs(e,o,n.timeoutMs),a=await to(e,s,o,i);if(!a||!no(a))return Rt(t),!1;yn(r);const l=so(r),c=oo(r,l),d=n.openImpl??r.defaultView?.open.bind(r.defaultView)??window.open.bind(window);return c.textContent=gn,c.onclick=u=>{u.preventDefault(),u.stopPropagation(),ks({root:r,source:a,jiraBaseUrl:e,api:i,openImpl:d,trigger:c})},io(r,l),!0}function Rt(t){const e=bn(t);xs(e),e.getElementById(x)?.remove()}function Ee(t){return Ts(t)?!0:t instanceof Element?!!t.closest(`#${x}`):!!t.parentElement?.closest(`#${x}`)}function to(t,e,n,r){const s=`${eo(t)}|${e}`,o=be.get(n);if(o?.cacheKey===s)return o.request;const i=r.loadSourceIssue(e);return be.set(n,{cacheKey:s,request:i}),i}function eo(t){try{return new URL(t).origin}catch{return t}}function no(t){return t.project.key===Ws&&Js.has(t.issueTypeName)}function ro(t){const e=t.defaultView?.location.href??window.location.href;try{return new URL(e).pathname.match(Zs)?.[1]?.toUpperCase()??null}catch{return null}}function so(t){const e=t.getElementById(x);if(e)return e;const n=t.createElement("span");return n.id=x,n}function oo(t,e){const n=e.querySelector(".jsh-copy-to-subtask__button");if(n)return n;const r=t.createElement("button");return r.className="jsh-copy-to-subtask__button",r.type="button",r.textContent=gn,r.setAttribute("aria-label","Создать одну или несколько подзадач из этой задачи"),e.append(r),r}function io(t,e){const n=ao(t);if(n){e.parentElement!==n&&n.append(e);return}const r=t.querySelector("#summary-val, h1");r?.parentElement&&e.parentElement!==r.parentElement&&r.insertAdjacentElement("afterend",e)}function ao(t){return t.querySelector(["#opsbar-opsbar-admin","#opsbar-opsbar-transitions","#opsbar-jira\\.issue\\.tools",".aui-toolbar2-primary",".command-bar",".issue-header-actions"].join(","))}function bn(t){return t instanceof Document?t:t.ownerDocument??document}const et="data-jsh-parent-link",N="jira-swimlane-blocker-highlighter__parent-link",Se="jira-swimlane-blocker-highlighter-parent-link-style",En="data-jsh-parent-link-created",Sn="data-jsh-parent-link-original-href",An="data-jsh-parent-link-original-title",_n="data-jsh-parent-link-original-aria-label",wn="data-jsh-parent-link-original-target",kn="data-jsh-parent-link-original-rel",xn="__jsh_missing__",co=".ghx-parent-group[data-issue-key]",lo=".ghx-parent-stub",Tn=".ghx-key",uo=".ghx-subtask-group",fo=".ghx-parent-group",Ae=".js-detailview",mo=/\b[A-Z][A-Z0-9]+-\d+\b/,_e=new WeakSet;function Cn(t=document){if(t.getElementById(Se))return;const e=t.createElement("style");e.id=Se,e.textContent=`
    .${N} {
      color: #0052cc !important;
      cursor: pointer !important;
      text-decoration: none !important;
    }

    .${N}:hover,
    .${N}:focus {
      text-decoration: underline !important;
    }

    .${N} .ghx-key {
      color: inherit !important;
      cursor: pointer !important;
    }
  `,t.documentElement.append(e)}function po(t,e){Cn(Co(t));let n=0,r=0;for(const s of Array.from(t.querySelectorAll(co))){if(!Io(s))continue;const o=J(s.getAttribute("data-issue-key"));if(!o)continue;const i=So(s,o);i&&(n+=1,Ao(i,o,To(o,e))&&(r+=1))}return{scanned:n,linked:r}}function ho(t){for(const e of Array.from(t.querySelectorAll(`a[${et}]`))){if(e.getAttribute(En)==="true"){wo(e);continue}ko(e)}}function go(t=document){_e.has(t)||(_e.add(t),t.addEventListener("click",yo,!0))}function yo(t){if(t.defaultPrevented||t.button!==0||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey)return;const e=t.target;if(!(e instanceof Element))return;const n=e.closest(`a[${et}="true"]`);if(!n)return;const r=n.closest(fo),s=J(r?.getAttribute("data-issue-key")??null)??J(n.querySelector(Tn)?.textContent??n.textContent);if(!s)return;const o=bo(n,r,s);o&&(t.preventDefault(),t.stopPropagation(),Eo(o))}function bo(t,e,n){const r=t.closest(Ae);if(r&&J(r.getAttribute("data-issue-key"))===n)return r;const s=`${Ae}[data-issue-key="${n}"], .ghx-issue[data-issue-key="${n}"]`,o=e?.querySelector(s);return o||(t.ownerDocument??document).querySelector(s)}function Eo(t){t.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))}function So(t,e){const n=t.querySelector(lo);if(!n)return null;for(const r of Array.from(n.querySelectorAll(Tn))){if(r.closest(uo))continue;if(J(xo(r))===e)return r}return null}function Ao(t,e,n){const r=t instanceof HTMLAnchorElement?t:t.closest("a");if(r instanceof HTMLAnchorElement)return _o(r,e,n),!0;const o=(t.ownerDocument??document).createElement("a");return _(o,et,"true"),_(o,En,"true"),In(o,e,n),t.replaceWith(o),o.append(t),!0}function _o(t,e,n){z(t,"href",Sn),z(t,"title",An),z(t,"aria-label",_n),z(t,"target",wn),z(t,"rel",kn),_(t,et,"true"),In(t,e,n)}function In(t,e,n){t.classList.contains(N)||t.classList.add(N),_(t,"href",n),_(t,"target","_blank"),_(t,"rel","noopener noreferrer"),_(t,"title",`Открыть родительскую задачу ${e}`),_(t,"aria-label",`Открыть родительскую задачу ${e}`)}function wo(t){const e=t.parentNode;if(e){for(;t.firstChild;)e.insertBefore(t.firstChild,t);t.remove()}}function ko(t){t.classList.remove(N),G(t,"href",Sn),G(t,"title",An),G(t,"aria-label",_n),G(t,"target",wn),G(t,"rel",kn),jt(t,et)}function z(t,e,n){t.hasAttribute(n)||_(t,n,t.hasAttribute(e)?t.getAttribute(e)??"":xn)}function G(t,e,n){if(!t.hasAttribute(n))return;const r=t.getAttribute(n);r===xn?jt(t,e):_(t,e,r??""),jt(t,n)}function xo(t){const e=t instanceof HTMLAnchorElement?t.href:"";return[t.getAttribute("data-issue-key"),e,t.textContent].filter(Boolean).join(" ")}function J(t){return t?.trim().match(mo)?.[0]??null}function To(t,e){return new URL(`/browse/${t}`,e).toString()}function Co(t){return t instanceof Document?t:t.ownerDocument??document}function Io(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function _(t,e,n){t.getAttribute(e)!==n&&t.setAttribute(e,n)}function jt(t,e){t.hasAttribute(e)&&t.removeAttribute(e)}const Lo=6e4,$o=[".ghx-swimlane","[data-swimlane-id]","[data-testid*='swimlane']","[class*='swimlane']"].join(","),Ro=".ghx-swimlane-header, [data-testid*='swimlane-header'], header",Ln=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),jo=/\b([A-Z][A-Z0-9]+-\d+)\b/,Mo=/\/browse\/([A-Z][A-Z0-9]+-\d+)(?:[/?#]|$)/,vo=(t,e)=>fetch(t,e),Mt=new WeakMap,vt=new WeakMap;function $n(t){if(!t)return null;const e=Array.from(t.querySelectorAll(Ro)).find(n=>!No(n,t));if(!e)return null;for(const n of[t,e,...Array.from(e.querySelectorAll("[data-issue-key]"))]){const r=kt(n.getAttribute("data-issue-key"));if(r)return r}for(const n of Array.from(e.querySelectorAll(".ghx-key")))for(const r of[n.getAttribute("data-issue-key"),n.getAttribute("title"),n.getAttribute("aria-label"),n.textContent]){const s=kt(r);if(s)return s}for(const n of Array.from(e.querySelectorAll("a[href]"))){const r=n.getAttribute("href")?.match(Mo);if(r?.[1])return r[1]}return kt(e.textContent)}function No(t,e){let n=t.parentElement;for(;n&&n!==e;){if(n.matches(Ln))return!0;n=n.parentElement}return!1}function Oo(t,e,n=vo){const r=Bo(t);if(r.length===0)return Promise.resolve([]);const s=new Map,o=[],i=[];for(const a of r){const l=Uo(e,a,n);if(l){s.set(a,l);continue}const c=Po(e,a,n);if(c){i.push(c);continue}o.push(a)}return o.length>0&&i.push(...qo(o,e,n)),Promise.all(i).then(a=>{const l=new Map(a.map(c=>[c.key,c.labels]));return r.map(c=>({key:c,labels:s.get(c)??l.get(c)??[]}))})}function Bo(t){const e=new Set;for(const n of Array.from(t.querySelectorAll($o))){if(!zo(n)||!n.querySelector(Ln))continue;const r=$n(n);r&&e.add(r)}return Array.from(e)}function qo(t,e,n){let r=vt.get(n);r||(r=new Map,vt.set(n,r));const s=Do(t,e,n);return t.map(o=>{const i=s.then(a=>{const l=a.issues.find(c=>c.key===o)??{key:o,labels:[]};return a.cacheable&&Fo(e,l.key,l.labels,n),l}).finally(()=>{const a=Z(e,o);r?.get(a)===i&&r.delete(a)});return r.set(Z(e,o),i),i})}async function Do(t,e,n){const r=()=>t.map(s=>({key:s,labels:[]}));try{const s=await n(new URL("/rest/api/2/search",e).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${t.map(Ho).join(",")})`,fields:["labels"],maxResults:t.length})});if(!s.ok)return{issues:r(),cacheable:!1};const o=await s.json();if(!Nt(o)||!Array.isArray(o.issues))return{issues:r(),cacheable:!1};const i=new Map;for(const a of o.issues)!Nt(a)||typeof a.key!="string"||!t.includes(a.key)||i.set(a.key,Ko(a.fields));return{issues:t.map(a=>({key:a,labels:i.get(a)??[]})),cacheable:!0}}catch{return{issues:r(),cacheable:!1}}}function Po(t,e,n){return vt.get(n)?.get(Z(t,e))}function Uo(t,e,n){const r=Mt.get(n),s=Z(t,e),o=r?.get(s);if(o){if(o.expiresAt<=Date.now()){r?.delete(s);return}return[...o.labels]}}function Fo(t,e,n,r){let s=Mt.get(r);s||(s=new Map,Mt.set(r,s)),s.set(Z(t,e),{labels:[...n],expiresAt:Date.now()+Lo})}function Z(t,e){try{return`${new URL(t).origin}|${e}`}catch{return`${t.replace(/\/+$/,"")}|${e}`}}function Ko(t){return!Nt(t)||!Array.isArray(t.labels)?[]:t.labels.filter(e=>typeof e=="string")}function kt(t){return t?.match(jo)?.[1]??null}function Ho(t){return`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`}function zo(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function Nt(t){return typeof t=="object"&&t!==null}const T="jira-swimlane-blocker-highlighter__title",C="jira-swimlane-int1c-highlighter__title",we="jira-swimlane-blocker-highlighter-style",Go=[".ghx-swimlane","[data-swimlane-id]","[data-testid*='swimlane']","[class*='swimlane']"].join(","),Rn=[".ghx-swimlane-header .ghx-swimlane-name",".ghx-swimlane-header .ghx-name",".ghx-swimlane-name","[data-testid*='swimlane'] h1","[data-testid*='swimlane'] h2","[data-testid*='swimlane'] h3","header h1","header h2","header h3"],Vo=Rn.join(","),Yo=[...Rn,".ghx-swimlane-header .ghx-heading"].join(","),jn=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Wo=[".ghx-flagged",".ghx-issue-flagged",".ghx-card-flagged","[data-flagged='true']","[data-impediment='true']"].join(","),Jo=[".ghx-flag",".ghx-flagged",".aui-iconfont-flag",".aui-icon-flag",".aui-iconfont-warning","[data-testid*='flag']","[data-testid*='impediment']","[title*='Flagged' i]","[title*='Impediment' i]","[aria-label*='Flagged' i]","[aria-label*='Impediment' i]","[data-tooltip*='Flagged' i]","[data-tooltip*='Impediment' i]","[data-original-title*='Flagged' i]","[data-original-title*='Impediment' i]"].join(","),Zo=["flagged","impediment","blocked","blocker","флаг","заблок","блокер"],Qo=new Set(["danny","d1ce","tribute","stub1c"]);function Xo(t=document){if(t.getElementById(we))return;const e=t.createElement("style");e.id=we,e.textContent=`
    .${T},
    .${C} {
      border-radius: 4px !important;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
      color: inherit !important;
      padding: 2px 6px !important;
      transition: background-color 120ms ease-in-out;
    }

    .${T} {
      background: var(--jira-swimlane-blocker-highlight, #ffd6d9) !important;
    }

    .${C} {
      background: var(--jira-swimlane-int1c-highlight, #d9eaff) !important;
    }

    .${T}.${C} {
      background: var(--jira-swimlane-blocker-highlight, #ffd6d9) !important;
      box-shadow: inset 0 -4px 0 var(--jira-swimlane-int1c-highlight, #d9eaff) !important;
      padding-bottom: 6px !important;
    }
  `,t.documentElement.append(e)}function ti(t,e){const n=Mn(t),r=new Set;let s=0;for(const o of n){const i=ri(o),a=Nn(o);!i.shouldHighlight||!a||(r.add(a),di(a,e),s+=1)}for(const o of Array.from(t.querySelectorAll(`.${T}`)))r.has(o)||On(o);return{scanned:n.length,highlighted:s}}function ei(t,e,n,r=[],s=[]){const o=Mn(t),i=new Map(e.map(u=>[u.key,u.labels])),a=new Map(r.map(u=>[u.key,u.names])),l=new Set(s.map(ke).filter(u=>u.length>0)),c=new Set;let d=0;for(const u of o){const m=Nn(u);if(!m||l.has(ke(ii(u,m))))continue;const b=$n(u);!(b&&i.get(b)?.includes("int1c"))&&!oi(u,a)||(c.add(m),fi(m,n),d+=1)}for(const u of Array.from(t.querySelectorAll(`.${C}`)))c.has(u)||Bn(u);return{scanned:o.length,highlighted:d}}function ni(t){const e=`.${T}, .${C}`;for(const n of Array.from(t.querySelectorAll(e)))On(n),Bn(n)}function ri(t){if(!t)return{visibleIssueCount:0,flaggedIssueCount:0,shouldHighlight:!1};const e=vn(t),n=e.filter(si).length;return{visibleIssueCount:e.length,flaggedIssueCount:n,shouldHighlight:e.length>0&&n===e.length}}function si(t){return ci(t,Wo)||li(t,Jo)?!0:Array.from(t.querySelectorAll("[title], [aria-label], [data-tooltip], [data-original-title]")).some(e=>ui(e))}function Mn(t){return Array.from(t.querySelectorAll(Go)).filter(e=>e.querySelector(jn))}function oi(t,e){return vn(t).some(n=>{const r=D(n);return!!(r&&e.get(r)?.some(s=>Qo.has(s.toLowerCase())))})}function vn(t){return Array.from(t.querySelectorAll(jn)).filter(ai)}function ke(t){return t.trim().toLowerCase()}function ii(t,e){const n=t.querySelector(Vo)?.textContent;return n||(e.innerText.split(/\r?\n/).map(s=>s.trim()).find(s=>s.length>0)??e.textContent??"")}function Nn(t){const e=t.querySelector(Yo);return e||(t.querySelector(".ghx-swimlane-header, header")??null)}function ai(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function ci(t,e){try{return t.matches(e)}catch{return!1}}function li(t,e){try{return t.querySelector(e)}catch{return null}}function ui(t){const e=[t.getAttribute("title"),t.getAttribute("aria-label"),t.getAttribute("data-tooltip"),t.getAttribute("data-original-title")].filter(Boolean).join(" ").toLowerCase();return Zo.some(n=>e.includes(n))}function di(t,e){t.classList.contains(T)||t.classList.add(T),t.style.getPropertyValue("--jira-swimlane-blocker-highlight")!==e&&t.style.setProperty("--jira-swimlane-blocker-highlight",e)}function fi(t,e){t.classList.contains(C)||t.classList.add(C),t.style.getPropertyValue("--jira-swimlane-int1c-highlight")!==e&&t.style.setProperty("--jira-swimlane-int1c-highlight",e)}function On(t){t.classList.contains(T)&&t.classList.remove(T),t.style.getPropertyValue("--jira-swimlane-blocker-highlight")&&t.style.removeProperty("--jira-swimlane-blocker-highlight")}function Bn(t){t.classList.contains(C)&&t.classList.remove(C),t.style.getPropertyValue("--jira-swimlane-int1c-highlight")&&t.style.removeProperty("--jira-swimlane-int1c-highlight")}const ut="jira-swimlane-blocker-highlighter__completed-todo-item",dt="jira-swimlane-blocker-highlighter__completed-todo",xe="jira-swimlane-blocker-highlighter-todo-visibility-style",mi=".ghx-issue .ghx-extra-field-row",pi=".ghx-extra-field",hi=".ghx-extra-field-content",qn="svg.checked",Dn="svg.unchecked";function gi(t=document){if(t.getElementById(xe))return;const e=t.createElement("style");e.id=xe,e.textContent=`
    .${dt},
    .${ut} {
      display: none !important;
    }
  `,t.documentElement.append(e)}function yi(t){const e=Array.from(t.querySelectorAll(mi));let n=0;for(const r of e){const s=r.querySelector(pi),o=!!s?.querySelector(qn),i=!!s?.querySelector(Dn),a=!!s?.querySelector("svg")&&Ai(s?.textContent)==="EMPTY",c=Ei(s).map(Si).filter(m=>m!==null),d=c.filter(m=>m==="open").length,u=a||(c.length>0?d===0:o&&!i);ft(r,dt,u),u&&(n+=1)}return{scanned:e.length,hidden:n}}function bi(t){for(const e of Array.from(t.querySelectorAll(`.${dt}`)))ft(e,dt,!1);for(const e of Array.from(t.querySelectorAll(`.${ut}`)))ft(e,ut,!1)}function Ei(t){const e=t?.querySelector(hi);return e?Array.from(e.children).filter(n=>n instanceof HTMLElement&&n.tagName==="DIV"):[]}function Si(t){const e=!!t.querySelector(qn),n=!!t.querySelector(Dn),r=e||n;return ft(t,ut,r&&e&&!n),r?n?"open":"closed":null}function ft(t,e,n){t.classList.contains(e)!==n&&t.classList.toggle(e,n)}function Ai(t){return(t??"").replace(/\s+/g," ").trim().toUpperCase()}const S="data-jsh-issue-components",w="data-jsh-issue-components-tooltip",Te="jira-swimlane-blocker-highlighter-issue-components-style",_i=6e4,xt=[".ghx-issue","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),wi="[data-issue-key], [data-issue-id]",ki=".ghx-extra-fields, .ghx-issue-content",xi=(t,e)=>fetch(t,e),Q=new WeakSet,Ot=new WeakMap,Bt=new WeakMap;function Ti(t,e,n=xi){const r=Array.from(new Set(Pn(t).filter(Bi).flatMap(a=>D(a)??[])));if(r.length===0)return Promise.resolve([]);const s=new Map,o=[],i=[];for(const a of r){const l=Mi(e,a,n);if(l){s.set(a,l);continue}const c=ji(e,a,n);if(c){i.push(c);continue}o.push(a)}return o.length===0&&i.length===0?Promise.resolve(r.map(a=>({key:a,names:s.get(a)??[]}))):(o.length>0&&i.push(...Ri(o,e,n)),Promise.all(i).then(a=>{const l=new Map(a.map(c=>[c.key,c.names]));return r.map(c=>({key:c,names:s.get(c)??l.get(c)??[]}))}))}function Ci(t=document){if(t.getElementById(Te))return;const e=t.createElement("style");e.id=Te,e.textContent=`
    [${S}]::after {
      box-sizing: border-box !important;
      clear: both !important;
      color: #000000 !important;
      content: attr(${S}) !important;
      display: inline-block !important;
      font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      margin-top: 4px !important;
      max-width: 100% !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap !important;
    }

    [${S}][${w}] {
      position: relative !important;
    }

    [${w}]:hover:not(:has(> *:hover))::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${w}) !important;
      display: block !important;
      font-size: 12px !important;
      font-weight: 600 !important;
      inset-inline-start: 0 !important;
      line-height: 1.25 !important;
      max-width: 360px !important;
      min-width: max-content !important;
      padding: 6px 8px !important;
      pointer-events: none !important;
      position: absolute !important;
      text-align: left !important;
      top: calc(100% + 6px) !important;
      transition-delay: 0ms !important;
      white-space: normal !important;
      z-index: 9999 !important;
    }
  `,t.documentElement.append(e)}function Ii(t,e){const n=new Map(e.map(r=>[r.key,r.names]));for(const r of Pn(t)){const s=D(r),o=s?n.get(s)??[]:[];qi(r,o)}}function Li(t){const e=`[${S}], [${w}]`;for(const n of Array.from(t.querySelectorAll(e)))Q.add(n),n.removeAttribute(S),n.removeAttribute(w)}function Ce(t){if(t instanceof Element)return Q.has(t)||!!t.closest(`[${S}]`);const e=t.parentElement;return!!(e&&(Q.has(e)||e.closest(`[${S}]`)))}function Pn(t){const e=Array.from(t.querySelectorAll(xt)),n=new Set(e),r=Array.from(t.querySelectorAll(wi)).filter(s=>!n.has(s)&&!s.closest(xt)&&!s.querySelector(xt));return[...e,...r]}async function $i(t,e,n){const r=()=>t.map(s=>({key:s,names:[]}));try{const s=await n(new URL("/rest/api/2/search",e).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${t.map(a=>`"${a}"`).join(",")})`,fields:["components"],maxResults:t.length})});if(!s.ok)return{issues:r(),cacheable:!1};const o=await s.json();if(!mt(o)||!Array.isArray(o.issues))return{issues:r(),cacheable:!1};const i=new Map;for(const a of o.issues)!mt(a)||typeof a.key!="string"||!t.includes(a.key)||i.set(a.key,Oi(a.fields));return{issues:t.map(a=>({key:a,names:i.get(a)??[]})),cacheable:!0}}catch{return{issues:r(),cacheable:!1}}}function Ri(t,e,n){let r=Bt.get(n);r||(r=new Map,Bt.set(n,r));const s=$i(t,e,n);return t.map(i=>{const a=s.then(l=>{const c=l.issues.find(d=>d.key===i)??{key:i,names:[]};return l.cacheable&&vi(e,c.key,c.names,n),c}).finally(()=>{const l=X(e,i);r.get(l)===a&&r.delete(l)});return r.set(X(e,i),a),a})}function ji(t,e,n){const r=Bt.get(n);if(r)return r.get(X(t,e))}function Mi(t,e,n){const r=Ot.get(n),s=X(t,e),o=r?.get(s);if(o){if(o.expiresAt<=Date.now()){r?.delete(s);return}return[...o.names]}}function vi(t,e,n,r){let s=Ot.get(r);s||(s=new Map,Ot.set(r,s)),s.set(X(t,e),{names:[...n],expiresAt:Date.now()+_i})}function X(t,e){return`${Ni(t)}|${e}`}function Ni(t){try{return new URL(t).origin}catch{return t.replace(/\/+$/,"")}}function Oi(t){return!mt(t)||!Array.isArray(t.components)?[]:t.components.flatMap(e=>{if(!mt(e)||typeof e.name!="string")return[];const n=e.name.trim();return n?[n]:[]})}function Bi(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function mt(t){return typeof t=="object"&&t!==null}function qi(t,e){const n=t.querySelector(ki)??t;for(const s of Di(t))(s!==n||e.length===0)&&(Q.add(s),s.removeAttribute(S),s.removeAttribute(w));if(e.length===0)return;const r=e.join(", ");Q.add(n),n.getAttribute(S)!==r&&n.setAttribute(S,r),n.getAttribute(w)!==r&&n.setAttribute(w,r)}function Di(t){const e=`[${S}], [${w}]`,n=Array.from(t.querySelectorAll(e));return t.hasAttribute(S)||t.hasAttribute(w)?[t,...n]:n}const Pi="SLR",Ui="Flagged",Ie="Impediment",Fi=5e3,Ki=/^\/browse\/(SLR-\d+)\/?$/,Hi=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),zi=(t,e)=>fetch(t,e),Le=new WeakMap,$e=new WeakMap,qt=new WeakMap,V=new Map;function Gi(t,e={}){const n=e.includeIssuePage??!0,r=e.includeBoardCards??!1,s=new Map;if(n){const o=e.locationHref??globalThis.location?.href??"",i=sa(o),a=i?aa(t,i,o):null;i&&a&&s.set(i,{key:i,shouldBeFlagged:a==="open",source:"issue-page"});for(const l of la(t))s.set(l.key,l)}if(r)for(const o of Array.from(t.querySelectorAll(Hi))){if(!ba(o))continue;const i=tt(D(o)),a=i?Un(o):null;if(!i||!a)continue;const l=s.get(i);s.set(i,{key:i,shouldBeFlagged:a==="open"||!!l?.shouldBeFlagged,source:l?.source??"board-card"})}return Array.from(s.values())}function Un(t){for(const e of Array.from(t.querySelectorAll("label[for]"))){if(!bt(e))continue;const n=e.getAttribute("for"),r=n?t.querySelector(`#${Et(`${n}-val`)}`):null,s=r?Ut(r):null;if(s)return s}for(const e of Array.from(t.querySelectorAll(".ghx-extra-field-row"))){if(!Ft(e)||!Hn(e))continue;const n=e.querySelector(".ghx-extra-field-content, .ghx-extra-field")??e,r=Ut(n);if(r)return r}return null}function Vi(t){if(!(t instanceof Element))return!1;const e=t.closest(".ghx-extra-field-row");return e&&Hn(e)?!0:da(t)}async function Re(t,e,n={}){const r=Gi(t,n),s=r.length;if(r.length===0)return{discovered:s,updated:0,skipped:0};const o=n.fetchImpl??zi,i=await Yi(e,o);if(!i)return{discovered:s,updated:0,skipped:s};const a=await Wi(e,r.map(d=>d.key),i,o);let l=0,c=0;for(const d of r){const u=a.get(d.key),m=ta(e,d.key);if(u===void 0||u===d.shouldBeFlagged&&!m){c+=1;continue}await na(e,d.key,i,d.shouldBeFlagged,o)?l+=1:c+=1}return{discovered:s,updated:l,skipped:c}}function Yi(t,e){const n=nt(t);let r=Le.get(e);r||(r=new Map,Le.set(e,r));const s=r.get(n);if(s)return s;const o=Qi(t,e).then(i=>(i===null&&r.delete(n),i));return r.set(n,o),o}async function Wi(t,e,n,r){const s=Array.from(new Set(e)).sort(),o=new Map,i=[];for(const l of s){const c=Zi(t,l,n,r);c===void 0?i.push(l):o.set(l,c)}if(i.length===0)return o;const a=await Ji(t,i,n,r);for(const[l,c]of a)o.set(l,c),Fn(t,l,n,c,r);return o}function Ji(t,e,n,r){const s=Array.from(new Set(e)).sort(),o=`${nt(t)}|${n}|${s.join(",")}`;let i=$e.get(r);i||(i=new Map,$e.set(r,i));const a=i.get(o);if(a)return a;const l=Xi(t,s,n,r).finally(()=>{i.get(o)===l&&i.delete(o)});return i.set(o,l),l}function Zi(t,e,n,r){const s=qt.get(r),o=Kn(t,e,n),i=s?.get(o);if(i){if(i.expiresAt<=Date.now()){s?.delete(o);return}return i.value}}function Fn(t,e,n,r,s){let o=qt.get(s);o||(o=new Map,qt.set(s,o)),o.set(Kn(t,e,n),{value:r,expiresAt:Date.now()+Fi})}function Kn(t,e,n){return`${nt(t)}|${n}|${e}`}async function Qi(t,e){try{const n=await e(new URL("/rest/api/2/field",t).toString(),{credentials:"same-origin",headers:{Accept:"application/json"}});if(!n.ok)return null;const r=await n.json();return Array.isArray(r)?r.find(o=>F(o)&&typeof o.id=="string"&&o.name===Ui)?.id??null:null}catch{return null}}async function Xi(t,e,n,r){try{const s=await r(new URL("/rest/api/2/search",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${e.map(a=>`"${a}"`).join(",")})`,fields:[n],maxResults:e.length})});if(!s.ok)return new Map;const o=await s.json(),i=new Map;if(!F(o)||!Array.isArray(o.issues))return i;for(const a of o.issues)!F(a)||typeof a.key!="string"||!e.includes(a.key)||!F(a.fields)||i.set(a.key,ea(a.fields[n]));return i}catch{return new Map}}function ta(t,e){return V.has(`${nt(t)}|${e}`)}function ea(t){return typeof t=="string"?t===Ie:Array.isArray(t)?t.some(e=>F(e)&&e.value===Ie):!1}async function na(t,e,n,r,s){const o=`${nt(t)}|${e}`;for(;;){const a=V.get(o);if(!a)break;if(a.shouldBeFlagged===r&&a.queuedShouldBeFlagged===void 0)return await a.promise.catch(()=>!1),!1;if(a.queuedShouldBeFlagged=r,await a.promise.catch(()=>!1),a.queuedShouldBeFlagged!==r||a.shouldBeFlagged===r)return!1}const i=ra(t,e,r,s).then(a=>(a&&Fn(t,e,n,r,s),a)).finally(()=>{V.get(o)?.promise===i&&V.delete(o)});return V.set(o,{shouldBeFlagged:r,promise:i}),i}async function ra(t,e,n,r){try{return(await r(new URL("/rest/greenhopper/1.0/xboard/issue/flag/flag.json",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json, text/javascript, */*; q=0.01","Content-Type":"application/json","X-Requested-With":"XMLHttpRequest"},body:JSON.stringify({issueKeys:[e],flag:n})})).ok}catch{return!1}}function nt(t){try{return new URL(t).origin}catch{return t.replace(/\/+$/,"")}}function sa(t){const e=t??globalThis.location?.href??"";try{const n=new URL(e);return tt(n.pathname.match(Ki)?.[1]??n.searchParams.get("selectedIssue"))}catch{return tt(e.match(/\/browse\/(SLR-\d+)\/?$/)?.[1]??ia(e))}}function oa(t){try{return new URL(t).searchParams.has("selectedIssue")}catch{return/[?&]selectedIssue=/i.test(t)}}function ia(t){const e=t.match(/[?&]selectedIssue=([^&#]+)/i)?.[1];if(!e)return null;try{return decodeURIComponent(e.replace(/\+/g," "))}catch{return e}}function tt(t){const e=t?.toUpperCase()??"";return new RegExp(`^${Pi}-\\d+$`).test(e)?e:null}function bt(t){const e=U(t.textContent),n=U(t.closest("[title]")?.getAttribute("title"));return e==="Block list"||n==="Block list"}function Hn(t){if(U(t.getAttribute("title"))==="Block list")return!0;const e=".ghx-extra-field-name, .ghx-extra-field-label, .ghx-label, .name, strong, label";for(const n of Array.from(t.querySelectorAll(e))){if(fa(t,n))continue;const r=U(n.textContent),s=U(n.getAttribute("title"));if(r==="Block list"||s==="Block list")return!0}return!1}function aa(t,e,n){return oa(n)?ca(t,e):Un(t)}function ca(t,e){for(const n of Array.from(t.querySelectorAll("label[for]"))){if(!bt(n))continue;const r=n.getAttribute("for"),s=r?t.querySelector(`#${Et(`${r}-val`)}`):null,o=s?Dt(s,e):null;if(o)return o}return null}function la(t){const e=new Map;for(const n of Array.from(t.querySelectorAll(".o-checklist[data-checklist][data-checklist-context]"))){if(n.closest(".ghx-issue")||!Ft(n)||!ua(n))continue;const r=Pt(n),s=r?Dt(n,r):null;!r||!s||e.set(r,{key:r,shouldBeFlagged:s==="open",source:"issue-page"})}for(const n of Array.from(t.querySelectorAll("label[for]"))){if(!bt(n))continue;const r=n.getAttribute("for"),s=r?t.querySelector(`#${Et(`${r}-val`)}`):null;if(!s||s.closest(".ghx-issue")||!Ft(s))continue;const o=Pt(s),i=o?Dt(s,o):null;!o||!i||e.set(o,{key:o,shouldBeFlagged:i==="open",source:"issue-page"})}return Array.from(e.values())}function ua(t){return U(t.textContent).startsWith("Block list")}function da(t){const e=t.getRootNode(),n=ma(e)?e:t.ownerDocument;for(const r of Array.from(n.querySelectorAll("label[for]"))){if(!bt(r))continue;const s=r.getAttribute("for"),o=s?n.querySelector(`#${Et(`${s}-val`)}`):null;if(o&&(o===t||o.contains(t)))return!0}return!1}function fa(t,e){const n=e.closest(".ghx-extra-field, .ghx-extra-field-content, .o-checklist");return!!(n&&t.contains(n))}function ma(t){return"querySelectorAll"in t}function U(t){return(t??"").replace(/:$/,"").trim().replace(/\s+/g," ")}function Dt(t,e){const n=Pt(t);return tt(n)!==e?null:Ut(t)}function Pt(t){const e=t instanceof HTMLElement&&t.matches(".o-checklist[data-checklist-context]")?t:t.querySelector(".o-checklist[data-checklist-context]");return e?tt(pa(e)):null}function pa(t){const e=t.getAttribute("data-checklist-context");if(!e)return null;try{const n=JSON.parse(e);return F(n)&&typeof n.issueKey=="string"?n.issueKey:null}catch{return null}}function Ut(t){const n=(t instanceof HTMLElement&&t.matches(".o-checklist[data-checklist]")?t:t.querySelector(".o-checklist[data-checklist]"))?.getAttribute("data-checklist");if(n){const r=ha(n);if(r.isValid)return r.state}return ga(t)}function ha(t){let e;try{e=JSON.parse(t)}catch{return{isValid:!1,state:null}}if(!Array.isArray(e))return{isValid:!1,state:null};const n=e.filter(ya).filter(r=>r.isHeader!==!0);return n.length===0?{isValid:!0,state:null}:{isValid:!0,state:n.some(r=>r.checked!==!0)?"open":"closed"}}function ga(t){let e=!1;for(const n of Array.from(t.querySelectorAll(".o-checklist-item"))){const r=!!n.querySelector("svg.unchecked"),s=!!n.querySelector("svg.checked");if(r)return"open";s&&(e=!0)}return e?"closed":null}function ya(t){return!!t&&typeof t=="object"}function F(t){return!!t&&typeof t=="object"}function ba(t){for(let e=t;e;e=e.parentElement)if(e.hidden||e.getAttribute("aria-hidden")==="true"||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden")||e.style.display==="none"||e.style.visibility==="hidden")return!1;return!0}function Ft(t){return!(t.hidden||t.getAttribute("aria-hidden")==="true"||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden")||t.style.display==="none"||t.style.visibility==="hidden")}function Et(t){return globalThis.CSS?.escape?globalThis.CSS.escape(t):t.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g,"\\$1")}const Kt="jiraSwimlaneBlockerHighlighter.settings",pt="#ffd6d9",ht="#d9eaff",Wt=13,Ea=1,Sa=52,je="__jiraSwimlaneBlockerHighlighterLoaded";let j={boards:[],highlightColor:pt,int1cHighlightColor:ht,ganttHistoryMonths:Wt},Tt=null,Ct=null,st=0,ot=0,It=0;const Me=window;Me[je]||(Me[je]=!0,Aa());async function Aa(){j=await Ta(),Xo(document),Cn(document),go(document),Oe(document),nn(document),yn(document),gi(document),Ci(document),zn(),Gn(),_a()}function zn(){Xs(document,window.location.origin).catch(()=>{Rt(document)}),Re(document,window.location.origin,{includeIssuePage:!0,includeBoardCards:!1}).catch(()=>{});const t=Jn(window.location.href,j);if(!t){st+=1,ot+=1,It+=1,ni(document),ho(document),cr(document),en(document),rn(document),bi(document),Li(document);return}const e=++st;ti(document,j.highlightColor||pt);const n=++It,r=Oo(document,window.location.origin).catch(()=>[]),s=++ot,o=Ti(document,window.location.origin).catch(()=>[]);o.then(i=>{s===ot&&Ii(document,i)}),Promise.all([r,o]).then(([i,a])=>{n===It&&s===ot&&ei(document,i,j.int1cHighlightColor||ht,a,t.excludedInt1cSwimlaneNames)}),po(document,window.location.origin),yi(document),Re(document,window.location.origin,{includeIssuePage:!1,includeBoardCards:!0}).catch(()=>{}),ar(document,window.location.origin,t.boardId).then(i=>{e===st&&(ue(document,{changedIssues:i.summaryIssues,finalizedIssues:i.finalizedIssues}),pe(document,t,window.location.origin,j.ganttHistoryMonths))}).catch(()=>{e===st&&(ue(document,{changedIssues:[],finalizedIssues:[]}),pe(document,t,window.location.origin,j.ganttHistoryMonths))})}function Gn(){if(!document.body){document.addEventListener("DOMContentLoaded",Gn,{once:!0});return}Tt?.disconnect(),Tt=new MutationObserver(t=>{t.some(wa)&&Vn()}),Tt.observe(document.body,{attributes:!0,childList:!0,subtree:!0,attributeFilter:["class","style","hidden","aria-hidden","title","aria-label","data-tooltip","data-original-title","data-checklist","data-issue-key"]})}function _a(){chrome.storage.onChanged.addListener((t,e)=>{e!=="sync"||!t[Kt]||(j=Yn(t[Kt].newValue),Vn(0))})}function Vn(t=80){Ct===null&&(Ct=window.setTimeout(()=>{Ct=null,zn()},t))}function wa(t){return ka(t)?!1:t.type==="childList"?t.addedNodes.length>0||t.removedNodes.length>0:t.type==="attributes"&&t.target instanceof Element?Vi(t.target)?!0:!!xa(t.target):!1}function ka(t){if(ae(t.target)||Ee(t.target)||Ce(t.target))return!0;const e=[...Array.from(t.addedNodes),...Array.from(t.removedNodes)];return e.length>0&&e.every(n=>ae(n)||Ee(n)||Ce(n))}function xa(t){return t.closest(".ghx-issue, [data-issue-key], [data-issue-id], .ghx-swimlane, [data-swimlane-id]")}async function Ta(){const t=await Ca(Kt);return Yn(t)}function Ca(t){return new Promise(e=>{chrome.storage.sync.get(t,n=>{e(n[t])})})}function Yn(t){return Wn(t)?{highlightColor:ve(t.highlightColor)?t.highlightColor:pt,int1cHighlightColor:ve(t.int1cHighlightColor)?t.int1cHighlightColor:ht,ganttHistoryMonths:$a(t.ganttHistoryMonths??t.ganttHistoryWeeks),boards:Array.isArray(t.boards)?t.boards.flatMap(Ia):[]}:{boards:[],highlightColor:pt,int1cHighlightColor:ht,ganttHistoryMonths:Wt}}function Ia(t){if(!Wn(t))return[];const e=it(t.id),n=it(t.name),r=it(t.boardUrl),s=it(t.boardId);return!e||!r||!/^\d+$/.test(s)?[]:[{id:e,name:n||`Board ${s}`,boardUrl:r,boardId:s,enabled:!!t.enabled,excludedInt1cSwimlaneNames:La(t.excludedInt1cSwimlaneNames)}]}function La(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(n=>{if(typeof n!="string")return[];const r=n.trim(),s=r.toLowerCase();return!r||e.has(s)?[]:(e.add(s),[r])})}function Wn(t){return typeof t=="object"&&t!==null}function it(t){return typeof t=="string"?t.trim():""}function ve(t){return typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t)}function $a(t){const e=typeof t=="number"?t:typeof t=="string"?Number(t.trim()):NaN;return!Number.isInteger(e)||e<Ea||e>Sa?Wt:e}
//# sourceMappingURL=content.js.map
