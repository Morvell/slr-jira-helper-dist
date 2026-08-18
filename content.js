(function(){"use strict";function De(e,t){const n=wt(e);if(!n)return null;for(const r of t.boards){if(!r.enabled)continue;const i=wt(Pr(r.boardUrl));if(!(!i||i.origin!==n.origin)&&Ur(n,r.boardId))return r}return null}function Ur(e,t){const n=t.trim();if(!n)return!1;if(e.searchParams.get("rapidView")===n||e.searchParams.get("boardId")===n)return!0;const r=qr(n);return new RegExp(`(?:^|/)(?:boards?|rapidView)/?${r}(?:/|$)`,"i").test(e.pathname)}function wt(e){try{return new URL(e)}catch{return null}}function Pr(e){return/^https?:\/\//i.test(e)?e:`https://${e}`}function qr(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Ue="jira-swimlane-blocker-highlighter__status-moved-chip",_t="jira-swimlane-blocker-highlighter__assignee-moved-chip",Hr="jira-swimlane-blocker-highlighter-status-movement-overlay",kt="jira-swimlane-blocker-highlighter-status-movement-style",v="data-jsh-status-moved",O="data-jsh-assignee-moved",J="data-jsh-assignee-moved-tooltip",V="data-jsh-status-moved-original-aria-label",P="data-jsh-status-moved-tooltip",ye=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Fr=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(","),Kr=/\b[A-Z][A-Z0-9]+-\d+\b/,xt="→ 24h",Tt="@ 24h",Gr="Без исполнителя",Vr=1440*60*1e3,Ct=50,It=new Map,Pe=new Map,Lt=new Map,qe=new Map,ce={ids:new Set,names:new Set,signature:"none"};function Rt(e=document){if(Nt(e),e.getElementById(kt))return;const t=e.createElement("style");t.id=kt,t.textContent=`
    [${v}="true"]::after {
      align-items: center !important;
      background: #e3fcef !important;
      border: 1px solid #abf5d1 !important;
      border-radius: 3px !important;
      color: #006644 !important;
      content: "${xt}" !important;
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

    [${v}="true"][${P}] {
      position: relative !important;
    }

    [${v}="true"][${P}]:hover::before,
    [${v}="true"][${P}]:focus::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${P}) !important;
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

    [${O}="true"]:not([${v}="true"])::after {
      align-items: center !important;
      background: #deebff !important;
      border: 1px solid #b3d4ff !important;
      border-radius: 3px !important;
      color: #0747a6 !important;
      content: "${Tt}" !important;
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

    [${v}="true"][${O}="true"]::after {
      content: "${xt}  ${Tt}" !important;
    }

    [${O}="true"][${J}]:not([${v}="true"]) {
      position: relative !important;
    }

    [${O}="true"][${J}]:not([${v}="true"]):hover::before,
    [${O}="true"][${J}]:not([${v}="true"]):focus::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${J}) !important;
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
  `,e.documentElement.append(t)}async function zr(e,t,n={},r={}){const i=typeof n=="string"?n.trim():"",s=typeof n=="string"?r:n??{},o=s.now??new Date,a=Yr(o),l=Qr(e,t),c=new Set(l.map(u=>u.card)),g=Array.from(new Set(l.map(u=>u.key))),f=s.fetchImpl??fetch.bind(globalThis),A=i&&g.length>0?await ci(t,i,f):ce,_=await si(g,t,a,A,f);let x=0;const I=new Map,B=new Map,G=new Map;Rt(Dt(e)),Zr(e,c);for(const u of l){const b=_.get(u.key),C=b?.moved===!0;u.transition=b?.transition??null,u.assigneeTransition=b?.assigneeTransition??null,C&&u.keyElement?(Xr(u),x+=1):vt(u.card),ti(u),ii(u),C&&!I.has(u.key)&&I.set(u.key,{key:u.key,summary:b.summary||u.summary||u.key,href:u.href,transition:b.transition}),(C||u.assigneeTransition)&&!B.has(u.key)&&B.set(u.key,{key:u.key,summary:b?.summary||u.summary||u.key,href:u.href,transition:u.transition,assigneeTransition:u.assigneeTransition}),b?.finalized&&u.transition&&!G.has(u.key)&&G.set(u.key,{key:u.key,summary:b.summary||u.summary||u.key,href:u.href,transition:u.transition})}return{scanned:l.length,marked:x,movedIssues:Array.from(I.values()),summaryIssues:Array.from(B.values()),finalizedIssues:Array.from(G.values())}}function Wr(e){for(const t of Array.from(e.querySelectorAll(`.${Ue}`)))t.remove();be(e);for(const t of Array.from(e.querySelectorAll(`[${O}]`)))Ee(t);for(const t of Array.from(e.querySelectorAll(`[${v}]`)))Se(t);Nt(Dt(e))}function Yr(e=new Date){const t=new Date(e.getTime()-Vr);for(;ki(t);)t.setDate(t.getDate()-1);return t}function Q(e){const t=le(e.getAttribute("data-issue-key"));if(t)return t;const n=Ke(e),r=n?le(Ut(n)):null;return r||le(e.textContent)}function Jr(e,t,n=ce){const r=z(e.changelog)?e.changelog:null,i=Array.isArray(r?.histories)?r.histories:[];let s=!1,o=-1/0,a=-1/0,l=null,c="",g=null;for(const f of i){if(!z(f))continue;const A=typeof f.created=="string"?new Date(f.created):null;if(!A||Number.isNaN(A.getTime())||A<t)continue;const _=Array.isArray(f.items)?f.items:[],x=A.getTime();for(const I of _)if(z(I)){if(Si(I)){s=!0,x>=o&&(o=x,l=yi(I),c=Ft(I.to));continue}Ei(I)&&x>=a&&(a=x,g=Ai(I))}}return{statusChanged:s,statusTransition:l,assigneeTransition:g,finalized:l?bi(c,l.to,n):!1}}function Qr(e,t){const n=[];for(const r of Array.from(e.querySelectorAll(ye)).filter(wi)){const i=Q(r);if(!i){ei(r);continue}n.push({card:r,key:i,keyElement:Ke(r,i),href:pi(r,i,t),summary:hi(r,i),transition:null,assigneeTransition:null})}return n}function Xr(e){for(const t of Array.from(e.card.querySelectorAll(`[${v}]`)))t!==e.keyElement&&Se(t);e.keyElement&&X(e.keyElement,v,"true"),ri(e),Mt(e.card)}function Zr(e,t){for(const n of Array.from(e.querySelectorAll(`.${Ue}, .${_t}`))){const r=n.closest(ye);(!r||!t.has(r))&&n.remove()}for(const n of Array.from(e.querySelectorAll(`[${O}]`))){const r=n.closest(ye);(!r||!t.has(r))&&Ee(n)}for(const n of Array.from(e.querySelectorAll(`[${v}]`))){const r=n.closest(ye);(!r||!t.has(r))&&Se(n)}}function ei(e){be(e),$t(e),vt(e)}function vt(e){Mt(e);for(const t of Array.from(e.querySelectorAll(`[${v}]`)))Se(t)}function ti(e){if(!e.keyElement||!e.assigneeTransition){be(e.card),$t(e.card);return}const t=Ot(e.assigneeTransition);be(e.card),ni(e),He(e.keyElement,"aria-label",V),X(e.keyElement,O,"true"),X(e.keyElement,J,t)}function be(e){for(const t of Array.from(e.querySelectorAll(`.${_t}`)))t.remove()}function $t(e){for(const t of Array.from(e.querySelectorAll(`[${O}]`)))Ee(t)}function ni(e){for(const t of Array.from(e.card.querySelectorAll(`[${O}]`)))t!==e.keyElement&&Ee(t)}function ri(e){if(!e.keyElement||!e.transition){jt(e.keyElement);return}const t=Bt(e.transition);He(e.keyElement,"aria-label",V),X(e.keyElement,P,t)}function ii(e){if(!e.keyElement)return;const t=[e.transition&&e.keyElement.hasAttribute(P)?Bt(e.transition):null,e.assigneeTransition&&e.keyElement.hasAttribute(J)?Ot(e.assigneeTransition):null].filter(n=>!!n);if(t.length===0){e.keyElement.hasAttribute(V)&&Fe(e.keyElement,"aria-label",V);return}He(e.keyElement,"aria-label",V),X(e.keyElement,"aria-label",`${e.key}: ${t.join("; ")}`)}function Se(e){Z(e,v),jt(e)}function Ee(e){Z(e,O),Z(e,J),!e.hasAttribute(P)&&e.hasAttribute(V)&&Fe(e,"aria-label",V)}function jt(e){!e||!e.hasAttribute(P)||(Fe(e,"aria-label",V),Z(e,P))}function He(e,t,n){e.hasAttribute(n)||X(e,n,e.getAttribute(t)??"")}function Fe(e,t,n){if(!e.hasAttribute(n)){Z(e,t);return}const r=e.getAttribute(n)??"";r?X(e,t,r):Z(e,t),Z(e,n)}function X(e,t,n){e.getAttribute(t)!==n&&e.setAttribute(t,n)}function Z(e,t){e.hasAttribute(t)&&e.removeAttribute(t)}function Bt(e){return`${e.from} → ${e.to}`}function Ot(e){return`Исполнитель: ${e.from} → ${e.to}`}function Mt(e){for(const t of Array.from(e.querySelectorAll(`.${Ue}`)))t.remove()}function Nt(e){e.getElementById(Hr)?.remove()}function Dt(e){return e instanceof Document?e:e.ownerDocument??document}async function si(e,t,n,r,i=fetch.bind(globalThis)){const s=new Map,o=[],a=[];for(const l of e){const c=Vt(t,l,r.signature),g=It.get(c);if(g){s.set(l,g.movement);continue}const f=Pe.get(c);if(f){a.push([l,f]);continue}o.push(l)}for(const l of _i(o)){const c=oi(l,t,n,r,i);for(const g of l){const f=Vt(t,g,r.signature),A=c.then(_=>{const x=_.get(g)??{moved:!1,finalized:!1,summary:"",transition:null,assigneeTransition:null};return It.set(f,{movement:x}),x}).finally(()=>{Pe.delete(f)});Pe.set(f,A),a.push([g,A])}}for(const[l,c]of a)s.set(l,await c);return s}async function oi(e,t,n,r,i){const s=new Map;if(e.length===0)return s;try{const o=await i(ai(t,e),{credentials:"same-origin",headers:{Accept:"application/json"}});if(!o.ok)return s;const a=await o.json(),l=Array.isArray(a.issues)?a.issues:[];for(const c of l){if(!z(c))continue;const g=le(c.key);if(!g)continue;const f=Jr(c,n,r);s.set(g,{moved:f.statusChanged,finalized:f.finalized,transition:f.statusTransition,summary:gi(c),assigneeTransition:f.assigneeTransition})}}catch{return s}return s}function ai(e,t){const n=new URL("/rest/api/2/search",e);return n.searchParams.set("jql",`key in (${t.map(r=>`"${r}"`).join(",")})`),n.searchParams.set("fields","summary"),n.searchParams.set("expand","changelog"),n.searchParams.set("maxResults",String(t.length)),n.toString()}async function ci(e,t,n){const r=ui(e,t),i=Lt.get(r);if(i)return i.lookup;const s=qe.get(r);if(s)return s;const o=li(e,t,n).then(a=>(Lt.set(r,{lookup:a}),a)).finally(()=>{qe.delete(r)});return qe.set(r,o),o}async function li(e,t,n){try{const r=await n(di(e,t),{credentials:"same-origin",headers:{Accept:"application/json"}});return r.ok?fi(await r.json()):ce}catch{return ce}}function ui(e,t){try{return`${new URL(e).origin}:${t}`}catch{return`${e}:${t}`}}function di(e,t){return new URL(`/rest/greenhopper/1.0/rapidviewconfig/editmodel.json?rapidViewId=${encodeURIComponent(t)}`,e).toString()}function fi(e){const t=z(e.rapidListConfig)?e.rapidListConfig:null,i=(Array.isArray(t?.mappedColumns)?t.mappedColumns:[]).filter(l=>z(l)&&l.isKanPlanColumn!==!0).at(-1),s=Array.isArray(i?.mappedStatuses)?i.mappedStatuses:[],o=new Set,a=new Set;for(const l of s){if(!z(l))continue;const c=Ft(l.id),g=Kt(l.name);c&&o.add(c),g&&a.add(g)}return mi(o,a)}function mi(e,t){if(e.size===0&&t.size===0)return ce;const n=Array.from(e).sort(),r=Array.from(t).sort();return{ids:e,names:t,signature:JSON.stringify({ids:n,names:r})}}function Ke(e,t){for(const n of Array.from(e.querySelectorAll(Fr))){const r=le(Ut(n));if(r&&(!t||r===t))return n}return null}function Ut(e){const t=e instanceof HTMLAnchorElement?e.href:"";return[e.getAttribute("data-issue-key"),t,e.textContent].filter(Boolean).join(" ")}function pi(e,t,n){const r=Ke(e,t),i=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(i)try{return new URL(i,n).toString()}catch{return i}return new URL(`/browse/${t}`,n).toString()}function hi(e,t){const n=e.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=Gt(n?.textContent,t);return r||Gt(e.getAttribute("title")||e.getAttribute("aria-label")||e.textContent,t)}function gi(e){const t=z(e.fields)?e.fields:null;return typeof t?.summary=="string"?t.summary.trim():""}function yi(e){const t=ee(e.fromString),n=ee(e.toString);return!t||!n?null:{from:t,to:n}}function bi(e,t,n){return n.ids.size===0&&n.names.size===0?!1:e&&n.ids.size>0?n.ids.has(e):n.names.has(Kt(t))}function Si(e){return Pt(e)==="status"||qt(e)==="status"}function Ei(e){const t=Pt(e),n=qt(e);return t==="assignee"||n==="assignee"||n==="исполнитель"}function Pt(e){return ee(e.fieldId).toLowerCase()}function qt(e){return ee(e.field).toLowerCase()}function Ai(e){return{from:Ht(e.fromString),to:Ht(e.toString)}}function Ht(e){return ee(e)||Gr}function ee(e){return typeof e=="string"?e.trim():""}function Ft(e){return typeof e=="number"&&Number.isFinite(e)?String(e):ee(e)}function Kt(e){return ee(e).replace(/\s+/g," ").toLowerCase()}function Gt(e,t){return typeof e!="string"?"":e.replace(t,"").replace(/\s+/g," ").trim()}function le(e){return typeof e!="string"?null:e.match(Kr)?.[0]??null}function wi(e){let t=e;for(;t;){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&(t.style.display==="none"||t.style.visibility==="hidden")||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden"))return!1;t=t.parentElement}return!0}function _i(e){const t=[];for(let n=0;n<e.length;n+=Ct)t.push(e.slice(n,n+Ct));return t}function Vt(e,t,n){try{return`${new URL(e).origin}:${t}:${n}`}catch{return`${e}:${t}:${n}`}}function ki(e){const t=e.getDay();return t===0||t===6}function z(e){return typeof e=="object"&&e!==null}const ie="jira-swimlane-blocker-highlighter-controls",zt="jira-swimlane-blocker-highlighter-controls-style",Wt=/панель\s+kanban/i,xi=["h1","h2","h3","h4","[role='heading']",".ghx-heading",".subnavigator-title",".aui-page-header-main h1",".aui-page-header-main h2"].join(","),Ti="#ghx-controls-work, .ghx-controls-work",Ci=".ghx-controls-filters, .js-quickfilter-selector",Ii="#js-work-quickfilters",Li="#subnav-title";function Yt(e){for(const t of Array.from(e.querySelectorAll(xi)))if(Wt.test(Xt(t.textContent))&&Zt(t))return t;return null}function Ge(e,t,n){Ri(e);const r=vi(e);if(!r)return null;const i=$i(e);t.dataset.jshBoardControlOrder=String(n),ji(e,r,i);const s=Array.from(i.children).find(o=>Mi(o)>n);return(t.parentElement!==i||s&&s!==t.nextElementSibling)&&i.insertBefore(t,s??null),i}function Jt(e,t){const n=Ve(e),r=n.getElementById(t),i=n.getElementById(ie);r?.remove(),i&&i.children.length===0&&i.remove()}function Qt(e){return e instanceof Element?!!e.closest(`#${ie}`):!!e.parentElement?.closest(`#${ie}`)}function Ve(e){return e instanceof Document?e:e.ownerDocument??document}function Ri(e){if(e.getElementById(zt))return;const t=e.createElement("style");t.id=zt,t.textContent=`
    #${ie} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 8px !important;
      margin-right: 0 !important;
      vertical-align: middle !important;
      white-space: nowrap !important;
    }
  `,e.documentElement.append(t)}function vi(e){return e.querySelector(Ti)?.querySelector(Ci)??null}function $i(e){const t=e.getElementById(ie);if(t)return t;const n=e.createElement("span");return n.id=ie,n}function ji(e,t,n){const r=Bi(e)??Oi(t);if(r.kind==="after"){if(n.parentElement===r.container&&n.previousElementSibling===r.previous)return;r.container.insertBefore(n,r.previous.nextSibling);return}n.parentElement===r.container&&n.nextSibling===r.before||r.container.insertBefore(n,r.before)}function Bi(e){const t=e.querySelector(Li);return!t?.parentElement||!Wt.test(Xt(t.textContent))||!Zt(t)?null:{kind:"after",container:t.parentElement,previous:t}}function Oi(e){const t=e.querySelector(Ii);return{kind:"before",container:e,before:t??e.firstChild}}function Mi(e){const t=Number(e.dataset.jshBoardControlOrder);return Number.isFinite(t)?t:Number.POSITIVE_INFINITY}function Xt(e){return(e??"").replace(/\s+/g," ").trim()}function Zt(e){let t=e;for(;t;){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&(t.style.display==="none"||t.style.visibility==="hidden")||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden"))return!1;t=t.parentElement}return!0}const R="jira-swimlane-blocker-highlighter-status-summary",en="jira-swimlane-blocker-highlighter-status-summary-style",tn=10;function Ni(e=document){if(e.getElementById(en))return;const t=e.createElement("style");t.id=en,t.textContent=`
    #${R} {
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 0 !important;
      position: relative !important;
      vertical-align: middle !important;
      z-index: 20 !important;
    }

    #${R} .jsh-status-summary__control {
      display: inline-flex !important;
      position: relative !important;
    }

    #${R} .jsh-status-summary__button {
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

    #${R} .jsh-status-summary__button--finalized {
      background: #e3fcef !important;
      color: #006644 !important;
    }

    #${R} .jsh-status-summary__button:hover,
    #${R} .jsh-status-summary__button:focus {
      background: #cce0ff !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    #${R} .jsh-status-summary__button--finalized:hover,
    #${R} .jsh-status-summary__button--finalized:focus {
      background: #abf5d1 !important;
    }

    #${R} .jsh-status-summary__menu {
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

    #${R} .jsh-status-summary__item {
      border-radius: 4px !important;
      color: #172b4d !important;
      display: block !important;
      overflow-wrap: anywhere !important;
      padding: 7px 8px !important;
      text-decoration: none !important;
      white-space: normal !important;
    }

    #${R} .jsh-status-summary__item:hover,
    #${R} .jsh-status-summary__item:focus {
      background: #f4f5f7 !important;
      outline: none !important;
    }

    #${R} .jsh-status-summary__key {
      color: #0052cc !important;
      font-weight: 700 !important;
    }

    #${R} .jsh-status-summary__empty {
      color: #5e6c84 !important;
      padding: 8px !important;
      white-space: nowrap !important;
    }
  `,e.documentElement.append(t)}function nn(e,t){const n=Ve(e);if(!Yt(e))return rn(e),!1;Ni(n);const i=Di(n),s=qi(t);if(i.dataset.jshStatusSummarySignature===s)return Ge(n,i,tn),!0;const o=i.querySelector(".jsh-status-summary__button--changed")?.getAttribute("aria-expanded")==="true",a=i.querySelector(".jsh-status-summary__button--finalized")?.getAttribute("aria-expanded")==="true";return i.dataset.jshStatusSummarySignature=s,i.replaceChildren(),i.append(sn(n,"changed",t.changedIssues,o),sn(n,"finalized",t.finalizedIssues,a)),Ge(n,i,tn),!0}function rn(e){Jt(e,R)}function Di(e){const t=e.getElementById(R);if(t)return t;const n=e.createElement("span");return n.id=R,n}function sn(e,t,n,r){const i=e.createElement("span"),s=`${R}-${t}-menu`;return i.className="jsh-status-summary__control",i.append(Ui(e,t,n.length,s,r),Hi(e,t,n,s,r)),i}function Ui(e,t,n,r,i){const s=e.createElement("button");return s.className=`jsh-status-summary__button jsh-status-summary__button--${t}`,s.type="button",s.textContent=t==="finalized"?`✓ ${n}`:String(n),s.setAttribute("aria-label",Pi(t,n)),s.setAttribute("aria-controls",r),s.setAttribute("aria-expanded",String(i)),s.addEventListener("click",o=>{o.preventDefault(),o.stopPropagation();const a=s.getAttribute("aria-expanded")!=="true",l=e.getElementById(r),c=s.closest(`#${R}`);for(const g of Array.from(c?.querySelectorAll(".jsh-status-summary__button")??[]))g!==s&&g.setAttribute("aria-expanded","false");for(const g of Array.from(c?.querySelectorAll(".jsh-status-summary__menu")??[]))g!==l&&g.toggleAttribute("hidden",!0);s.setAttribute("aria-expanded",String(a)),l&&l.toggleAttribute("hidden",!a)}),s}function Pi(e,t){return e==="finalized"?`Задачи, перешедшие в финальный статус за рабочие сутки: ${t}`:`Задачи с изменениями за рабочие сутки: ${t}`}function qi(e){return JSON.stringify({changedIssues:e.changedIssues.map(t=>({key:t.key,summary:t.summary,href:t.href,transitionFrom:t.transition?.from??"",transitionTo:t.transition?.to??"",assigneeFrom:t.assigneeTransition?.from??"",assigneeTo:t.assigneeTransition?.to??""})),finalizedIssues:e.finalizedIssues.map(t=>({key:t.key,summary:t.summary,href:t.href,transitionFrom:t.transition.from,transitionTo:t.transition.to}))})}function Hi(e,t,n,r,i){const s=e.createElement("div");if(s.className=`jsh-status-summary__menu jsh-status-summary__menu--${t}`,s.id=r,s.setAttribute("role","menu"),s.toggleAttribute("hidden",!i),n.length===0){const o=e.createElement("div");return o.className="jsh-status-summary__empty",o.textContent=t==="finalized"?"Нет задач, перешедших в финальный статус":"Нет задач с изменениями",s.append(o),s}for(const o of n)s.append(Fi(e,o));return s}function Fi(e,t){const n=e.createElement("a"),r=e.createElement("span"),i=e.createElement("span"),s=e.createElement("span"),o=[];n.className="jsh-status-summary__item",n.href=t.href,n.setAttribute("role","menuitem"),r.className="jsh-status-summary__key",r.textContent=t.key,i.textContent=` - ${t.summary||t.key}`,n.append(r,i),t.transition&&o.push(`${t.transition.from} → ${t.transition.to}`);const a="assigneeTransition"in t?t.assigneeTransition:null;return a&&o.push(`Исполнитель: ${a.from} → ${a.to}`),o.length>0&&(s.textContent=` (${o.join("; ")})`,n.append(s)),n}const Ki=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Gi=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(",");function Vi(e,t){const n=new Map;for(const r of Array.from(e.querySelectorAll(Ki)).filter(Xi)){const i=Q(r);!i||n.has(i)||n.set(i,{key:i,href:Yi(r,i,t),summary:Ji(r,i)})}return Array.from(n.values())}function zi(e,t,n,r,i=new Date){return{id:Wi(i),boardId:e.boardId,boardName:e.name,jiraBaseUrl:t,createdAt:i.toISOString(),historyMonths:r,issues:n}}function Wi(e){const t=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():Math.random().toString(36).slice(2,10);return`gantt-${e.getTime()}-${t}`}function Yi(e,t,n){const r=Qi(e,t),i=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(i)try{return new URL(i,n).toString()}catch{return i}return new URL(`/browse/${t}`,n).toString()}function Ji(e,t){const n=e.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=on(n?.textContent,t);return r||on(e.getAttribute("title")||e.getAttribute("aria-label")||e.textContent,t)||t}function Qi(e,t){for(const n of Array.from(e.querySelectorAll(Gi)))if(Q(n)===t)return n;return null}function on(e,t){return typeof e!="string"?"":e.replace(t,"").replace(/\s+/g," ").trim()}function Xi(e){let t=e;for(;t;){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&(t.style.display==="none"||t.style.visibility==="hidden")||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden"))return!1;t=t.parentElement}return!0}const te="jira-swimlane-blocker-highlighter-gantt-button",an="jira-swimlane-blocker-highlighter-gantt-button-style",Zi=20;function cn(e=document){if(e.getElementById(an))return;const t=e.createElement("style");t.id=an,t.textContent=`
    #${te} {
      display: inline-flex !important;
      margin-left: 0 !important;
      position: relative !important;
      vertical-align: middle !important;
      z-index: 20 !important;
    }

    #${te} .jsh-gantt-button {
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

    #${te} .jsh-gantt-button:hover,
    #${te} .jsh-gantt-button:focus {
      background: #ebecf0 !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }
  `,e.documentElement.append(t)}function ln(e,t,n,r){const i=Ve(e);if(!Yt(e))return un(e),!1;cn(i);const o=ts(i),a=ns(i,o);return a.onclick=l=>{l.preventDefault(),l.stopPropagation(),es(i,t,n,r,a)},Ge(i,o,Zi),!0}function un(e){Jt(e,te)}async function es(e,t,n,r,i){const s=zi(t,n,Vi(e,n),r);i.disabled=!0;try{await chrome.runtime.sendMessage({type:"open-gantt",snapshot:s})}finally{i.disabled=!1}}function ts(e){const t=e.getElementById(te);if(t)return t;const n=e.createElement("span");return n.id=te,n}function ns(e,t){const n=t.querySelector(".jsh-gantt-button");if(n)return n;const r=e.createElement("button");return r.className="jsh-gantt-button",r.type="button",r.textContent="Gantt",r.setAttribute("aria-label","Open Gantt forecast report"),t.replaceChildren(r),r}const dn=10,ze=255,fn=3;function mn(e){const t=[],n=[],r=new Set;for(const i of e.split(/\r?\n/)){const s=i.trim();if(!s)continue;const o=s.toLocaleLowerCase();if(r.has(o)){n.push(s);continue}r.add(o),t.push(s)}return{services:t,duplicates:n}}function pn(e,t){const{services:n,duplicates:r}=mn(t);if(n.length===0)return{drafts:[{service:null,summary:e}],duplicates:r,errors:[]};if(n.length>dn)return{drafts:[],duplicates:r,errors:[`Можно указать не более ${dn} уникальных сервисов.`]};const i=[],s=[];for(const o of n){const a=ss(o,e);if(a===null){s.push(`Префикс сервиса «${o}» не помещается в summary Jira.`);continue}i.push({service:o,summary:a})}return{drafts:s.length>0?[]:i,duplicates:r,errors:s}}async function rs(e,t,n,r,i,s=fn){const o=t.map(()=>null);let a=0,l=0;return Ae(i,a,l,t.length,o),await yn(t.length,s,async c=>{const g=await hn(e,t[c],n,r);o[c]=g,a+=1,g.status==="complete"&&(l+=1),Ae(i,a,l,t.length,o)}),as(o)}async function is(e,t,n,r,i,s=fn){const o=[...t],a=t.flatMap((g,f)=>g.status==="created-incomplete"||g.status==="create-rejected"?[f]:[]);let l=0,c=0;return Ae(i,l,c,a.length,o),await yn(a.length,s,async g=>{const f=a[g],A=o[f],_=await os(e,A,n,r);o[f]=_,l+=1,_.status==="complete"&&(c+=1),Ae(i,l,c,a.length,o)}),o}function ss(e,t){const n=`[${e}] `,r=Array.from(n);if(r.length+1>ze)return null;const i=Array.from(t);if(r.length+i.length<=ze)return`${n}${t}`;const s=ze-r.length-1;return`${n}${i.slice(0,s).join("")}…`}async function hn(e,t,n,r){const i=await n.createSubtask(e,t.summary);if(i.kind==="rejected")return{status:"create-rejected",service:t.service,summary:t.summary,message:i.message};if(i.kind==="unknown")return{status:"create-unknown",service:t.service,summary:t.summary,message:i.message};const s=await gn(e,i.key,n,r);return Object.keys(s).length>0?{status:"created-incomplete",service:t.service,summary:t.summary,issueKey:i.key,failures:s}:{status:"complete",service:t.service,summary:t.summary,issueKey:i.key}}async function os(e,t,n,r){if(t.status==="create-rejected")return hn(e,{service:t.service,summary:t.summary},n,r);if(t.status==="created-incomplete"){const i=await gn(e,t.issueKey,n,r,t.failures);return Object.keys(i).length>0?{...t,failures:i}:{status:"complete",service:t.service,summary:t.summary,issueKey:t.issueKey}}return t}async function gn(e,t,n,r,i){const s={};if(!i||i.copiedFields){const o=await n.updateCopiedFields(t,e);o.kind==="failed"&&(s.copiedFields=o.message)}if(r.copyAssignee&&(!i||i.assignee)){const o=await n.updateAssignee(t,e.assignee);o.kind==="failed"&&(s.assignee=o.message)}return s}async function yn(e,t,n){let r=0;const i=Math.min(e,Math.max(1,Math.floor(t))),s=Array.from({length:i},async()=>{for(;r<e;){const o=r;r+=1,await n(o)}});await Promise.all(s)}function Ae(e,t,n,r,i){e?.({settled:t,successful:n,total:r,results:[...i]})}function as(e){return e.map(t=>{if(!t)throw new Error("Batch worker finished without a result.");return t})}const k="jira-swimlane-blocker-highlighter-copy-to-subtask-dialog",bn=`${k}-title`,cs=`
  #${k} {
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

  #${k} .jsh-copy-to-subtask-dialog__panel {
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

  #${k} .jsh-copy-to-subtask-dialog__title {
    color: #172b4d !important;
    font: 600 20px/1.25 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    margin: 0 0 16px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__label {
    display: block !important;
    font-weight: 600 !important;
    margin-bottom: 6px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__services {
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

  #${k} .jsh-copy-to-subtask-dialog__meta,
  #${k} .jsh-copy-to-subtask-dialog__duplicates {
    color: #5e6c84 !important;
    margin-top: 6px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__validation,
  #${k} .jsh-copy-to-subtask-dialog__result-error {
    color: #bf2600 !important;
    margin-top: 6px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__assignee {
    align-items: center !important;
    display: flex !important;
    gap: 8px !important;
    margin-top: 14px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__copy-assignee {
    margin: 0 !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__preview {
    margin: 16px 0 !important;
    max-height: 220px !important;
    overflow-y: auto !important;
    padding-left: 22px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__progress {
    font-weight: 600 !important;
    margin: 16px 0 !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__results {
    display: grid !important;
    gap: 10px !important;
    margin-top: 14px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__result {
    border-top: 1px solid #dfe1e6 !important;
    padding-top: 10px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__result-service {
    font-weight: 600 !important;
    margin-right: 8px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__result-summary,
  #${k} .jsh-copy-to-subtask-dialog__result-status {
    margin-top: 4px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__footer {
    display: flex !important;
    gap: 8px !important;
    justify-content: flex-end !important;
    margin-top: 18px !important;
  }

  #${k} button {
    border: 1px solid #dfe1e6 !important;
    border-radius: 3px !important;
    cursor: pointer !important;
    font: 600 14px/1 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    min-height: 32px !important;
    padding: 8px 12px !important;
  }

  #${k} .jsh-copy-to-subtask-dialog__submit,
  #${k} .jsh-copy-to-subtask-dialog__retry {
    background: #0052cc !important;
    border-color: #0052cc !important;
    color: #fff !important;
  }

  #${k} button:disabled,
  #${k} input:disabled,
  #${k} textarea:disabled {
    cursor: not-allowed !important;
    opacity: 0.65 !important;
  }
`,We=new WeakMap;function ls(e){const t=e.root.getElementById(k);if(t){t.querySelector(".jsh-copy-to-subtask-dialog__services")?.focus();return}const n=fs(e.root,e.source);let r=!1;const i=(c=!1)=>{r&&!c||(e.root.removeEventListener("keydown",s),We.delete(n.overlay),n.overlay.remove(),e.trigger.isConnected&&e.trigger.focus())},s=c=>{c.key==="Escape"&&i()},o=c=>{ps(n,c)},a=(c,g)=>{r=!1,gs(n,e,c,i,async()=>{r=!0,hs(n,{settled:0,successful:0,total:En(c)});const f=await is(e.source,c,e.api,g,o);a(f,g)})},l=async()=>{const c=pn(e.source.summary,n.textarea.value);if(c.errors.length>0){we(n,e.source.summary);return}r=!0,n.textarea.disabled=!0,n.copyAssignee.disabled=!0,n.cancel.disabled=!0,n.submit.disabled=!0;const g={copyAssignee:n.copyAssignee.checked};try{const f=await rs(e.source,c.drafts,e.api,g,o);if(!n.overlay.isConnected)return;if(f.length===1&&f[0]?.status==="complete"){const A=f[0].issueKey;r=!1,i(),e.openImpl(new URL(`/browse/${encodeURIComponent(A)}`,e.jiraBaseUrl).toString(),"_blank","noopener,noreferrer");return}a(f,g)}catch(f){r=!1,n.textarea.disabled=!1,n.copyAssignee.disabled=!1,n.cancel.disabled=!1,n.validation.textContent=f instanceof Error?f.message:String(f),we(n,e.source.summary)}};n.textarea.addEventListener("input",()=>we(n,e.source.summary)),n.cancel.addEventListener("click",()=>i()),n.submit.addEventListener("click",c=>{c.preventDefault(),l()}),n.overlay.addEventListener("click",c=>{c.target===n.overlay&&i()}),e.root.addEventListener("keydown",s),We.set(n.overlay,()=>i(!0)),e.root.body.append(n.overlay),we(n,e.source.summary),n.textarea.focus()}function us(e){const t=e.getElementById(k);if(!t)return;const n=We.get(t);n?n():t.remove()}function ds(e){return e instanceof Element?!!e.closest(`#${k}`):!!e.parentElement?.closest(`#${k}`)}function fs(e,t){const n=e.createElement("div");n.id=k,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby",bn);const r=e.createElement("div");r.className="jsh-copy-to-subtask-dialog__panel";const i=e.createElement("h2");i.id=bn,i.className="jsh-copy-to-subtask-dialog__title",i.textContent="Копировать в подзадачи";const s=e.createElement("label");s.className="jsh-copy-to-subtask-dialog__label",s.htmlFor=`${k}-services`,s.textContent="Сервисы — по одному на строку";const o=e.createElement("textarea");o.id=s.htmlFor,o.className="jsh-copy-to-subtask-dialog__services",o.placeholder="Оставьте пустым, чтобы создать одну обычную подзадачу";const a=e.createElement("div");a.className="jsh-copy-to-subtask-dialog__meta";const l=e.createElement("div");l.className="jsh-copy-to-subtask-dialog__duplicates";const c=e.createElement("div");c.className="jsh-copy-to-subtask-dialog__validation",c.setAttribute("role","alert");const g=e.createElement("label");g.className="jsh-copy-to-subtask-dialog__assignee";const f=e.createElement("input");f.type="checkbox",f.className="jsh-copy-to-subtask-dialog__copy-assignee",f.checked=!0;const A=e.createElement("span");A.textContent=t.assignee?`Копировать исполнителя: ${t.assignee.displayName}`:"Оставить подзадачи без исполнителя",g.append(f,A);const _=e.createElement("ul");_.className="jsh-copy-to-subtask-dialog__preview";const x=e.createElement("div");x.className="jsh-copy-to-subtask-dialog__footer";const I=e.createElement("button");I.type="button",I.className="jsh-copy-to-subtask-dialog__cancel",I.textContent="Отмена";const B=e.createElement("button");return B.type="button",B.className="jsh-copy-to-subtask-dialog__submit",x.append(I,B),r.append(i,s,o,a,l,c,g,_,x),n.append(r),{overlay:n,panel:r,title:i,textarea:o,copyAssignee:f,count:a,duplicates:l,validation:c,preview:_,cancel:I,submit:B}}function we(e,t){const n=pn(t,e.textarea.value),r=mn(e.textarea.value),i=r.services.length||1;e.count.textContent=`Уникальных сервисов: ${r.services.length}`,e.duplicates.textContent=n.duplicates.length>0?`Дубли пропущены: ${n.duplicates.join(", ")}`:"",e.validation.textContent=n.errors.join(" "),e.submit.disabled=n.errors.length>0,e.submit.textContent=ms(i),e.preview.replaceChildren(...n.drafts.map(s=>{const o=e.preview.ownerDocument.createElement("li");return o.className="jsh-copy-to-subtask-dialog__preview-item",o.textContent=s.summary,o}))}function ms(e){const t=e%100,n=e%10,r=n===1&&t!==11?"подзадачу":n>=2&&n<=4&&(t<12||t>14)?"подзадачи":"подзадач";return`Создать ${e} ${r}`}function ps(e,t){let n=e.panel.querySelector(".jsh-copy-to-subtask-dialog__progress");n||(n=e.panel.ownerDocument.createElement("div"),n.className="jsh-copy-to-subtask-dialog__progress",n.setAttribute("role","status"),e.preview.insertAdjacentElement("afterend",n)),n.textContent=Sn(t)}function hs(e,t){const n=e.panel.ownerDocument.createElement("div");n.className="jsh-copy-to-subtask-dialog__progress",n.setAttribute("role","status"),n.textContent=Sn(t),e.panel.replaceChildren(e.title,n)}function Sn(e){return`Обработано ${e.settled} из ${e.total} · успешно ${e.successful}`}function gs(e,t,n,r,i){const s=e.panel.ownerDocument,o=s.createElement("div");o.className="jsh-copy-to-subtask-dialog__results";for(const c of n)o.append(ys(s,t,c));const a=s.createElement("div");if(a.className="jsh-copy-to-subtask-dialog__footer",En(n)>0){const c=s.createElement("button");c.type="button",c.className="jsh-copy-to-subtask-dialog__retry",c.textContent="Повторить ошибки",c.addEventListener("click",()=>{i()}),a.append(c)}const l=s.createElement("button");l.type="button",l.className="jsh-copy-to-subtask-dialog__close",l.textContent="Закрыть",l.addEventListener("click",()=>r()),a.append(l),e.panel.replaceChildren(e.title,o,a)}function ys(e,t,n){const r=e.createElement("div");r.className="jsh-copy-to-subtask-dialog__result",r.dataset.status=n.status;const i=e.createElement("span");if(i.className="jsh-copy-to-subtask-dialog__result-service",i.textContent=n.service??t.source.key,r.append(i),"issueKey"in n){const a=e.createElement("a");a.href=new URL(`/browse/${encodeURIComponent(n.issueKey)}`,t.jiraBaseUrl).toString(),a.target="_blank",a.rel="noopener noreferrer",a.textContent=n.issueKey,r.append(a)}const s=e.createElement("div");s.className="jsh-copy-to-subtask-dialog__result-summary",s.textContent=n.summary;const o=e.createElement("div");if(o.className="jsh-copy-to-subtask-dialog__result-status",o.textContent=bs(n),r.append(s,o),n.status==="created-incomplete")n.failures.copiedFields&&r.append(Ye(e,`Не удалось скопировать поля: ${n.failures.copiedFields}`)),n.failures.assignee&&r.append(Ye(e,`Не удалось скопировать исполнителя: ${n.failures.assignee}`));else if(n.status!=="complete"){const a=n.status==="create-unknown"?`${n.message} Результат неизвестен: повтор может создать дубль; проверьте подзадачи родителя.`:n.message;r.append(Ye(e,a))}return r}function Ye(e,t){const n=e.createElement("div");return n.className="jsh-copy-to-subtask-dialog__result-error",n.textContent=t,n}function bs(e){switch(e.status){case"complete":return"Создано";case"created-incomplete":return"Создано, но не все данные перенесены";case"create-rejected":return"Не создано";case"create-unknown":return"Результат создания неизвестен"}}function En(e){return e.filter(t=>t.status==="created-incomplete"||t.status==="create-rejected").length}const Ss="Подзадача",Es="summary,description,labels,components,project,issuetype,assignee",As=3e4,ws=(e,t)=>fetch(e,t);class An extends Error{}function _s(e,t=ws,n=As){return{loadSourceIssue:r=>ks(e,r,t),createSubtask:(r,i)=>xs(e,r,i,t,n),updateCopiedFields:(r,i)=>Cs(e,r,i,t,n),updateAssignee:(r,i)=>Is(e,r,i,t,n)}}async function ks(e,t,n){try{const r=new URL(`/rest/api/2/issue/${encodeURIComponent(t)}`,e);r.searchParams.set("fields",Es);const i=await n(r.toString(),{credentials:"same-origin",headers:{Accept:"application/json"}});return i.ok?Ls(await i.json(),t):null}catch{return null}}async function xs(e,t,n,r,i){try{const s=await Je(r,new URL("/rest/api/2/issue",e).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:Ts(t,n)})},i);if(!s.ok){const l=await Xe(s);return s.status>=400&&s.status<500&&s.status!==408?{kind:"rejected",message:l}:{kind:"unknown",message:l}}const o=await s.json().catch(()=>null),a=q(o)&&typeof o.key=="string"?o.key:"";return a?{kind:"created",key:a}:{kind:"unknown",message:"Jira created the subtask but did not return its key."}}catch(s){return{kind:"unknown",message:Qe(s,i)}}}function Ts(e,t){const n={project:e.project.id?{id:e.project.id}:{key:e.project.key},parent:{key:e.key},issuetype:{name:Ss},summary:t};return"description"in e&&(n.description=e.description),n}async function Cs(e,t,n,r,i){const s={};if(n.labels&&(s.labels=n.labels),n.components&&n.components.length>0&&(s.components=n.components),Object.keys(s).length===0)return{kind:"updated"};try{const o=await Je(r,new URL(`/rest/api/2/issue/${encodeURIComponent(t)}`,e).toString(),{method:"PUT",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:s})},i);return o.ok?{kind:"updated"}:{kind:"failed",message:await Xe(o)}}catch(o){return{kind:"failed",message:Qe(o,i)}}}async function Is(e,t,n,r,i){try{const s=await Je(r,new URL(`/rest/api/2/issue/${encodeURIComponent(t)}/assignee`,e).toString(),{method:"PUT",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({name:n?.name??null})},i);return s.ok?{kind:"updated"}:{kind:"failed",message:await Xe(s)}}catch(s){return{kind:"failed",message:Qe(s,i)}}}async function Je(e,t,n,r){const i=new AbortController,s=window.setTimeout(()=>i.abort(),r);try{return await e(t,{...n,signal:i.signal})}catch(o){throw i.signal.aborted?new An:o}finally{window.clearTimeout(s)}}function Qe(e,t){return e instanceof An?`Jira request timed out after ${t} ms.`:e instanceof Error?e.message:String(e)}function Ls(e,t){if(!q(e)||!q(e.fields))return null;const n=typeof e.key=="string"?e.key:t,r=e.fields,i=Rs(r.project),s=vs(r.issuetype),o=typeof r.summary=="string"?r.summary:"";if(!i||!s||!o||!("assignee"in r))return null;const a=$s(r.assignee);if(a===void 0)return null;const l={key:n,project:i,issueTypeName:s,summary:o,assignee:a};"description"in r&&(l.description=r.description);const c=js(r.labels);c&&(l.labels=c);const g=Bs(r.components);return g&&(l.components=g),l}function Rs(e){if(!q(e))return null;const t=typeof e.id=="string"?e.id:"",n=typeof e.key=="string"?e.key:"";return!t&&!n?null:{...t?{id:t}:{},...n?{key:n}:{}}}function vs(e){return q(e)&&typeof e.name=="string"?e.name:""}function $s(e){if(e===null)return null;if(!(!q(e)||typeof e.name!="string"||!e.name))return{name:e.name,displayName:typeof e.displayName=="string"&&e.displayName?e.displayName:e.name}}function js(e){return Array.isArray(e)?e.filter(t=>typeof t=="string"):null}function Bs(e){if(!Array.isArray(e))return null;const t=e.flatMap(n=>!q(n)||typeof n.id!="string"||!n.id?[]:[{id:n.id}]);return t.length>0?t:null}async function Xe(e){const t=`Jira request failed: ${e.status} ${e.statusText}`.trim(),n=await e.text().catch(()=>"");if(!n)return t;try{const r=JSON.parse(n),i=Os(r);return i.length>0?i.join(" "):n}catch{return n}}function Os(e){if(!q(e))return[];const t=Array.isArray(e.errorMessages)?e.errorMessages.filter(r=>typeof r=="string"):[],n=q(e.errors)?Object.entries(e.errors).flatMap(([r,i])=>typeof i=="string"?[`${r}: ${i}`]:[]):[];return[...t,...n]}function q(e){return typeof e=="object"&&e!==null}const M="jira-swimlane-blocker-highlighter-copy-to-subtask",wn="jira-swimlane-blocker-highlighter-copy-to-subtask-style",Ms="SLR",Ns=new Set(["Задача","Ошибка","Техдолг"]),Ds=/\/browse\/(SLR-\d+)\/?$/i,Ze="Копировать в подзадачи",Us="Загрузка…",Ps="Не удалось обновить данные задачи",_e="data-jsh-loading-issue-key",_n="data-jsh-error-issue-key",qs=(e,t)=>fetch(e,t),kn=new WeakMap;function xn(e=document){if(e.getElementById(wn))return;const t=e.createElement("style");t.id=wn,t.textContent=`
    #${M} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 8px !important;
      margin-left: 8px !important;
      vertical-align: middle !important;
    }

    #${M} .jsh-copy-to-subtask__button {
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

    #${M} .jsh-copy-to-subtask__button:hover,
    #${M} .jsh-copy-to-subtask__button:focus {
      background: #ebecf0 !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    #${M} .jsh-copy-to-subtask__error {
      color: #bf2600 !important;
      font: 12px/1.3 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    }

    ${cs}
  `,e.documentElement.append(t)}async function Hs(e,t,n={}){const r=Ln(e),i=In(r);if(!i)return et(e),!1;const s=n.fetchImpl??qs,o=_s(t,s,n.timeoutMs),a=await Gs(t,i,s,o);if(!a||!Cn(a))return et(e),!1;xn(r);const l=zs(r),c=Ws(r,l),g=n.openImpl??r.defaultView?.open.bind(r.defaultView)??window.open.bind(window),f=c.getAttribute(_e);f&&f!==i&&(c.disabled=!1,c.removeAttribute(_e)),c.disabled||(c.textContent=Ze);const A=l.querySelector(".jsh-copy-to-subtask__error");return A&&A.getAttribute(_n)!==i&&A.remove(),c.onclick=async _=>{if(_.preventDefault(),_.stopPropagation(),c.disabled)return;Fs(l),c.disabled=!0,c.textContent=Us,c.setAttribute(_e,i);const x=await o.loadSourceIssue(i);if(!(In(r)!==i||!c.isConnected||c.closest(`#${M}`)!==l)){if(c.disabled=!1,c.textContent=Ze,c.removeAttribute(_e),!x||x.key!==i||!Cn(x)){Ks(r,l,i);return}ls({root:r,source:x,jiraBaseUrl:t,api:o,openImpl:g,trigger:c})}},Ys(r,l),!0}function Fs(e){e.querySelector(".jsh-copy-to-subtask__error")?.remove()}function Ks(e,t,n){const r=e.createElement("span");r.className="jsh-copy-to-subtask__error",r.setAttribute("role","alert"),r.setAttribute(_n,n),r.textContent=Ps,t.append(r)}function et(e){const t=Ln(e);us(t),t.getElementById(M)?.remove()}function Tn(e){return ds(e)?!0:e instanceof Element?!!e.closest(`#${M}`):!!e.parentElement?.closest(`#${M}`)}function Gs(e,t,n,r){const i=`${Vs(e)}|${t}`,s=kn.get(n);if(s?.cacheKey===i)return s.request;const o=r.loadSourceIssue(t);return kn.set(n,{cacheKey:i,request:o}),o}function Vs(e){try{return new URL(e).origin}catch{return e}}function Cn(e){return e.project.key===Ms&&Ns.has(e.issueTypeName)}function In(e){const t=e.defaultView?.location.href??window.location.href;try{return new URL(t).pathname.match(Ds)?.[1]?.toUpperCase()??null}catch{return null}}function zs(e){const t=e.getElementById(M);if(t)return t;const n=e.createElement("span");return n.id=M,n}function Ws(e,t){const n=t.querySelector(".jsh-copy-to-subtask__button");if(n)return n;const r=e.createElement("button");return r.className="jsh-copy-to-subtask__button",r.type="button",r.textContent=Ze,r.setAttribute("aria-label","Создать одну или несколько подзадач из этой задачи"),t.append(r),r}function Ys(e,t){const n=Js(e);if(n){t.parentElement!==n&&n.append(t);return}const r=e.querySelector("#summary-val, h1");r?.parentElement&&t.parentElement!==r.parentElement&&r.insertAdjacentElement("afterend",t)}function Js(e){return e.querySelector(["#opsbar-opsbar-admin","#opsbar-opsbar-transitions","#opsbar-jira\\.issue\\.tools",".aui-toolbar2-primary",".command-bar",".issue-header-actions"].join(","))}function Ln(e){return e instanceof Document?e:e.ownerDocument??document}const ue="data-jsh-parent-link",ne="jira-swimlane-blocker-highlighter__parent-link",Rn="jira-swimlane-blocker-highlighter-parent-link-style",vn="data-jsh-parent-link-created",$n="data-jsh-parent-link-original-href",jn="data-jsh-parent-link-original-title",Bn="data-jsh-parent-link-original-aria-label",On="data-jsh-parent-link-original-target",Mn="data-jsh-parent-link-original-rel",Nn="__jsh_missing__",Qs=".ghx-parent-group[data-issue-key]",Xs=".ghx-parent-stub",Dn=".ghx-key",Zs=".ghx-subtask-group",eo=".ghx-parent-group",Un=".js-detailview",to=/\b[A-Z][A-Z0-9]+-\d+\b/,Pn=new WeakSet;function qn(e=document){if(e.getElementById(Rn))return;const t=e.createElement("style");t.id=Rn,t.textContent=`
    .${ne} {
      color: #0052cc !important;
      cursor: pointer !important;
      text-decoration: none !important;
    }

    .${ne}:hover,
    .${ne}:focus {
      text-decoration: underline !important;
    }

    .${ne} .ghx-key {
      color: inherit !important;
      cursor: pointer !important;
    }
  `,e.documentElement.append(t)}function no(e,t){qn(go(e));let n=0,r=0;for(const i of Array.from(e.querySelectorAll(Qs))){if(!yo(i))continue;const s=me(i.getAttribute("data-issue-key"));if(!s)continue;const o=co(i,s);o&&(n+=1,lo(o,s,ho(s,t))&&(r+=1))}return{scanned:n,linked:r}}function ro(e){for(const t of Array.from(e.querySelectorAll(`a[${ue}]`))){if(t.getAttribute(vn)==="true"){fo(t);continue}mo(t)}}function io(e=document){Pn.has(e)||(Pn.add(e),e.addEventListener("click",so,!0))}function so(e){if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const t=e.target;if(!(t instanceof Element))return;const n=t.closest(`a[${ue}="true"]`);if(!n)return;const r=n.closest(eo),i=me(r?.getAttribute("data-issue-key")??null)??me(n.querySelector(Dn)?.textContent??n.textContent);if(!i)return;const s=oo(n,r,i);s&&(e.preventDefault(),e.stopPropagation(),ao(s))}function oo(e,t,n){const r=e.closest(Un);if(r&&me(r.getAttribute("data-issue-key"))===n)return r;const i=`${Un}[data-issue-key="${n}"], .ghx-issue[data-issue-key="${n}"]`,s=t?.querySelector(i);return s||(e.ownerDocument??document).querySelector(i)}function ao(e){e.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))}function co(e,t){const n=e.querySelector(Xs);if(!n)return null;for(const r of Array.from(n.querySelectorAll(Dn))){if(r.closest(Zs))continue;if(me(po(r))===t)return r}return null}function lo(e,t,n){const r=e instanceof HTMLAnchorElement?e:e.closest("a");if(r instanceof HTMLAnchorElement)return uo(r,t,n),!0;const s=(e.ownerDocument??document).createElement("a");return D(s,ue,"true"),D(s,vn,"true"),Hn(s,t,n),e.replaceWith(s),s.append(e),!0}function uo(e,t,n){de(e,"href",$n),de(e,"title",jn),de(e,"aria-label",Bn),de(e,"target",On),de(e,"rel",Mn),D(e,ue,"true"),Hn(e,t,n)}function Hn(e,t,n){e.classList.contains(ne)||e.classList.add(ne),D(e,"href",n),D(e,"target","_blank"),D(e,"rel","noopener noreferrer"),D(e,"title",`Открыть родительскую задачу ${t}`),D(e,"aria-label",`Открыть родительскую задачу ${t}`)}function fo(e){const t=e.parentNode;if(t){for(;e.firstChild;)t.insertBefore(e.firstChild,e);e.remove()}}function mo(e){e.classList.remove(ne),fe(e,"href",$n),fe(e,"title",jn),fe(e,"aria-label",Bn),fe(e,"target",On),fe(e,"rel",Mn),tt(e,ue)}function de(e,t,n){e.hasAttribute(n)||D(e,n,e.hasAttribute(t)?e.getAttribute(t)??"":Nn)}function fe(e,t,n){if(!e.hasAttribute(n))return;const r=e.getAttribute(n);r===Nn?tt(e,t):D(e,t,r??""),tt(e,n)}function po(e){const t=e instanceof HTMLAnchorElement?e.href:"";return[e.getAttribute("data-issue-key"),t,e.textContent].filter(Boolean).join(" ")}function me(e){return e?.trim().match(to)?.[0]??null}function ho(e,t){return new URL(`/browse/${e}`,t).toString()}function go(e){return e instanceof Document?e:e.ownerDocument??document}function yo(e){let t=e;for(;t;){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&(t.style.display==="none"||t.style.visibility==="hidden")||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden"))return!1;t=t.parentElement}return!0}function D(e,t,n){e.getAttribute(t)!==n&&e.setAttribute(t,n)}function tt(e,t){e.hasAttribute(t)&&e.removeAttribute(t)}const bo=[".ghx-flagged",".ghx-issue-flagged",".ghx-card-flagged","[data-flagged='true']","[data-impediment='true']"].join(","),So=[".ghx-flag",".ghx-flagged",".aui-iconfont-flag",".aui-icon-flag",".aui-iconfont-warning","[data-testid*='flag']","[data-testid*='impediment']","[title*='Flagged' i]","[title*='Impediment' i]","[aria-label*='Flagged' i]","[aria-label*='Impediment' i]","[data-tooltip*='Flagged' i]","[data-tooltip*='Impediment' i]","[data-original-title*='Flagged' i]","[data-original-title*='Impediment' i]"].join(","),Fn=[bo,So].join(","),Eo=[".ghx-issue[data-issue-key]","[data-testid*='issue-card'][data-issue-key]","[data-testid*='board-card'][data-issue-key]"].join(","),Ao=["flagged","impediment","blocked","blocker","флаг","заблок","блокер"];function wo(e){return _o(e,Fn)||ko(e,Fn)||Kn(e)?!0:Array.from(e.querySelectorAll("[title], [aria-label], [data-tooltip], [data-original-title]")).some(Kn)}function _o(e,t){try{return e.matches(t)}catch{return!1}}function ko(e,t){try{return e.querySelector(t)}catch{return null}}function Kn(e){const t=[e.getAttribute("title"),e.getAttribute("aria-label"),e.getAttribute("data-tooltip"),e.getAttribute("data-original-title")].filter(Boolean).join(" ").toLowerCase();return Ao.some(n=>t.includes(n))}const Gn=["class","title","aria-label","data-tooltip","data-original-title","data-flagged","data-impediment","data-testid"],xo=6e4,To=[".ghx-swimlane","[data-swimlane-id]","[data-testid*='swimlane']","[class*='swimlane']"].join(","),Co=".ghx-swimlane-header, [data-testid*='swimlane-header'], header",Vn=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Io=/\b([A-Z][A-Z0-9]+-\d+)\b/,Lo=/\/browse\/([A-Z][A-Z0-9]+-\d+)(?:[/?#]|$)/,Ro=(e,t)=>fetch(e,t),nt=new WeakMap,rt=new WeakMap;function zn(e){if(!e)return null;const t=Array.from(e.querySelectorAll(Co)).find(n=>!vo(n,e));if(!t)return null;for(const n of[e,t,...Array.from(t.querySelectorAll("[data-issue-key]"))]){const r=it(n.getAttribute("data-issue-key"));if(r)return r}for(const n of Array.from(t.querySelectorAll(".ghx-key")))for(const r of[n.getAttribute("data-issue-key"),n.getAttribute("title"),n.getAttribute("aria-label"),n.textContent]){const i=it(r);if(i)return i}for(const n of Array.from(t.querySelectorAll("a[href]"))){const r=n.getAttribute("href")?.match(Lo);if(r?.[1])return r[1]}return it(t.textContent)}function vo(e,t){let n=e.parentElement;for(;n&&n!==t;){if(n.matches(Vn))return!0;n=n.parentElement}return!1}function $o(e,t,n=Ro){const r=jo(e);if(r.length===0)return Promise.resolve([]);const i=new Map,s=[],o=[];for(const a of r){const l=No(t,a,n);if(l){i.set(a,l);continue}const c=Mo(t,a,n);if(c){o.push(c);continue}s.push(a)}return s.length>0&&o.push(...Bo(s,t,n)),Promise.all(o).then(a=>{const l=new Map(a.map(c=>[c.key,c.labels]));return r.map(c=>({key:c,labels:i.get(c)??l.get(c)??[]}))})}function jo(e){const t=new Set;for(const n of Array.from(e.querySelectorAll(To))){if(!qo(n)||!n.querySelector(Vn))continue;const r=zn(n);r&&t.add(r)}return Array.from(t)}function Bo(e,t,n){let r=rt.get(n);r||(r=new Map,rt.set(n,r));const i=Oo(e,t,n);return e.map(s=>{const o=i.then(a=>{const l=a.issues.find(c=>c.key===s)??{key:s,labels:[]};return a.cacheable&&Do(t,l.key,l.labels,n),l}).finally(()=>{const a=pe(t,s);r?.get(a)===o&&r.delete(a)});return r.set(pe(t,s),o),o})}async function Oo(e,t,n){const r=()=>e.map(i=>({key:i,labels:[]}));try{const i=await n(new URL("/rest/api/2/search",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${e.map(Po).join(",")})`,fields:["labels"],maxResults:e.length})});if(!i.ok)return{issues:r(),cacheable:!1};const s=await i.json();if(!st(s)||!Array.isArray(s.issues))return{issues:r(),cacheable:!1};const o=new Map;for(const a of s.issues)!st(a)||typeof a.key!="string"||!e.includes(a.key)||o.set(a.key,Uo(a.fields));return{issues:e.map(a=>({key:a,labels:o.get(a)??[]})),cacheable:!0}}catch{return{issues:r(),cacheable:!1}}}function Mo(e,t,n){return rt.get(n)?.get(pe(e,t))}function No(e,t,n){const r=nt.get(n),i=pe(e,t),s=r?.get(i);if(s){if(s.expiresAt<=Date.now()){r?.delete(i);return}return[...s.labels]}}function Do(e,t,n,r){let i=nt.get(r);i||(i=new Map,nt.set(r,i)),i.set(pe(e,t),{labels:[...n],expiresAt:Date.now()+xo})}function pe(e,t){try{return`${new URL(e).origin}|${t}`}catch{return`${e.replace(/\/+$/,"")}|${t}`}}function Uo(e){return!st(e)||!Array.isArray(e.labels)?[]:e.labels.filter(t=>typeof t=="string")}function it(e){return e?.match(Io)?.[1]??null}function Po(e){return`"${e.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`}function qo(e){let t=e;for(;t;){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&(t.style.display==="none"||t.style.visibility==="hidden")||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden"))return!1;t=t.parentElement}return!0}function st(e){return typeof e=="object"&&e!==null}const H="jira-swimlane-blocker-highlighter__title",F="jira-swimlane-int1c-highlighter__title",Wn="jira-swimlane-blocker-highlighter-style",Ho=[".ghx-swimlane","[data-swimlane-id]","[data-testid*='swimlane']","[class*='swimlane']"],Yn=[".ghx-swimlane-header .ghx-swimlane-name",".ghx-swimlane-header .ghx-name",".ghx-swimlane-name","[data-testid*='swimlane'] h1","[data-testid*='swimlane'] h2","[data-testid*='swimlane'] h3","header h1","header h2","header h3"],Fo=Yn.join(","),Ko=[...Yn,".ghx-swimlane-header .ghx-heading"].join(","),Jn=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Go=new Set(["danny","d1ce","tribute","stub1c"]);function Vo(e=document){if(e.getElementById(Wn))return;const t=e.createElement("style");t.id=Wn,t.textContent=`
    .${H},
    .${F} {
      border-radius: 4px !important;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
      color: inherit !important;
      padding: 2px 6px !important;
      transition: background-color 120ms ease-in-out;
    }

    .${H} {
      background: var(--jira-swimlane-blocker-highlight, #ffd6d9) !important;
    }

    .${F} {
      background: var(--jira-swimlane-int1c-highlight, #d9eaff) !important;
    }

    .${H}.${F} {
      background: var(--jira-swimlane-blocker-highlight, #ffd6d9) !important;
      box-shadow: inset 0 -4px 0 var(--jira-swimlane-int1c-highlight, #d9eaff) !important;
      padding-bottom: 6px !important;
    }
  `,e.documentElement.append(t)}function zo(e,t){const n=Qn(e),r=new Set;let i=0;for(const s of n){const o=Jo(s),a=er(s);!o.shouldHighlight||!a||(r.add(a),ta(a,t),i+=1)}for(const s of Array.from(e.querySelectorAll(`.${H}`)))r.has(s)||tr(s);return{scanned:n.length,highlighted:i}}function Wo(e,t,n,r=[],i=[]){const s=Qn(e),o=new Map(t.map(f=>[f.key,f.labels])),a=new Map(r.map(f=>[f.key,f.names])),l=new Set(i.map(Zn).filter(f=>f.length>0)),c=new Set;let g=0;for(const f of s){const A=er(f);if(!A||l.has(Zn(Zo(f,A))))continue;const _=zn(f);!(_&&o.get(_)?.includes("int1c"))&&!Xo(f,a)||(c.add(A),na(A,n),g+=1)}for(const f of Array.from(e.querySelectorAll(`.${F}`)))c.has(f)||nr(f);return{scanned:s.length,highlighted:g}}function Yo(e){const t=`.${H}, .${F}`;for(const n of Array.from(e.querySelectorAll(t)))tr(n),nr(n)}function Jo(e){if(!e)return{visibleIssueCount:0,flaggedIssueCount:0,shouldHighlight:!1};const t=Xn(e),n=t.filter(Qo).length;return{visibleIssueCount:t.length,flaggedIssueCount:n,shouldHighlight:t.length>0&&n===t.length}}function Qo(e){return wo(e)}function Qn(e){for(const t of Ho){const n=Array.from(e.querySelectorAll(t)).filter(r=>r.querySelector(Jn));if(n.length>0)return n}return[]}function Xo(e,t){return Xn(e).some(n=>{const r=Q(n);return!!(r&&t.get(r)?.some(i=>Go.has(i.toLowerCase())))})}function Xn(e){return Array.from(e.querySelectorAll(Jn)).filter(ea)}function Zn(e){return e.trim().toLowerCase()}function Zo(e,t){const n=e.querySelector(Fo)?.textContent;return n||(t.innerText.split(/\r?\n/).map(i=>i.trim()).find(i=>i.length>0)??t.textContent??"")}function er(e){const t=e.querySelector(Ko);return t||(e.querySelector(".ghx-swimlane-header, header")??null)}function ea(e){let t=e;for(;t;){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&(t.style.display==="none"||t.style.visibility==="hidden")||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden"))return!1;t=t.parentElement}return!0}function ta(e,t){e.classList.contains(H)||e.classList.add(H),e.style.getPropertyValue("--jira-swimlane-blocker-highlight")!==t&&e.style.setProperty("--jira-swimlane-blocker-highlight",t)}function na(e,t){e.classList.contains(F)||e.classList.add(F),e.style.getPropertyValue("--jira-swimlane-int1c-highlight")!==t&&e.style.setProperty("--jira-swimlane-int1c-highlight",t)}function tr(e){e.classList.contains(H)&&e.classList.remove(H),e.style.getPropertyValue("--jira-swimlane-blocker-highlight")&&e.style.removeProperty("--jira-swimlane-blocker-highlight")}function nr(e){e.classList.contains(F)&&e.classList.remove(F),e.style.getPropertyValue("--jira-swimlane-int1c-highlight")&&e.style.removeProperty("--jira-swimlane-int1c-highlight")}const ke="jira-swimlane-blocker-highlighter__completed-todo-item",xe="jira-swimlane-blocker-highlighter__completed-todo",rr="jira-swimlane-blocker-highlighter-todo-visibility-style",ra=".ghx-issue .ghx-extra-field-row",ia=".ghx-extra-field",sa=".ghx-extra-field-content",ir="svg.checked",sr="svg.unchecked";function oa(e=document){if(e.getElementById(rr))return;const t=e.createElement("style");t.id=rr,t.textContent=`
    .${xe},
    .${ke} {
      display: none !important;
    }
  `,e.documentElement.append(t)}function aa(e){const t=Array.from(e.querySelectorAll(ra));let n=0;for(const r of t){const i=r.querySelector(ia),s=!!i?.querySelector(ir),o=!!i?.querySelector(sr),a=!!i?.querySelector("svg")&&da(i?.textContent)==="EMPTY",c=la(i).map(ua).filter(A=>A!==null),g=c.filter(A=>A==="open").length,f=a||(c.length>0?g===0:s&&!o);Te(r,xe,f),f&&(n+=1)}return{scanned:t.length,hidden:n}}function ca(e){for(const t of Array.from(e.querySelectorAll(`.${xe}`)))Te(t,xe,!1);for(const t of Array.from(e.querySelectorAll(`.${ke}`)))Te(t,ke,!1)}function la(e){const t=e?.querySelector(sa);return t?Array.from(t.children).filter(n=>n instanceof HTMLElement&&n.tagName==="DIV"):[]}function ua(e){const t=!!e.querySelector(ir),n=!!e.querySelector(sr),r=t||n;return Te(e,ke,r&&t&&!n),r?n?"open":"closed":null}function Te(e,t,n){e.classList.contains(t)!==n&&e.classList.toggle(t,n)}function da(e){return(e??"").replace(/\s+/g," ").trim().toUpperCase()}const j="data-jsh-issue-components",U="data-jsh-issue-components-tooltip",or="jira-swimlane-blocker-highlighter-issue-components-style",fa=6e4,ot=[".ghx-issue","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),ma="[data-issue-key], [data-issue-id]",pa=".ghx-extra-fields, .ghx-issue-content",ha=(e,t)=>fetch(e,t),he=new WeakSet,at=new WeakMap,ct=new WeakMap;function ga(e,t,n=ha){const r=Array.from(new Set(cr(e).filter(Ca).flatMap(a=>Q(a)??[])));if(r.length===0)return Promise.resolve([]);const i=new Map,s=[],o=[];for(const a of r){const l=_a(t,a,n);if(l){i.set(a,l);continue}const c=wa(t,a,n);if(c){o.push(c);continue}s.push(a)}return s.length===0&&o.length===0?Promise.resolve(r.map(a=>({key:a,names:i.get(a)??[]}))):(s.length>0&&o.push(...Aa(s,t,n)),Promise.all(o).then(a=>{const l=new Map(a.map(c=>[c.key,c.names]));return r.map(c=>({key:c,names:i.get(c)??l.get(c)??[]}))}))}function ya(e=document){if(e.getElementById(or))return;const t=e.createElement("style");t.id=or,t.textContent=`
    [${j}]::after {
      box-sizing: border-box !important;
      clear: both !important;
      color: #000000 !important;
      content: attr(${j}) !important;
      display: inline-block !important;
      font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      margin-top: 4px !important;
      max-width: 100% !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap !important;
    }

    [${j}][${U}] {
      position: relative !important;
    }

    [${U}]:hover:not(:has(> *:hover))::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${U}) !important;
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
  `,e.documentElement.append(t)}function ba(e,t){const n=new Map(t.map(r=>[r.key,r.names]));for(const r of cr(e)){const i=Q(r),s=i?n.get(i)??[]:[];Ia(r,s)}}function Sa(e){const t=`[${j}], [${U}]`;for(const n of Array.from(e.querySelectorAll(t)))he.add(n),n.removeAttribute(j),n.removeAttribute(U)}function ar(e){if(e instanceof Element)return he.has(e)||!!e.closest(`[${j}]`);const t=e.parentElement;return!!(t&&(he.has(t)||t.closest(`[${j}]`)))}function cr(e){const t=Array.from(e.querySelectorAll(ot)),n=new Set(t),r=Array.from(e.querySelectorAll(ma)).filter(i=>!n.has(i)&&!i.closest(ot)&&!i.querySelector(ot));return[...t,...r]}async function Ea(e,t,n){const r=()=>e.map(i=>({key:i,names:[]}));try{const i=await n(new URL("/rest/api/2/search",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${e.map(a=>`"${a}"`).join(",")})`,fields:["components"],maxResults:e.length})});if(!i.ok)return{issues:r(),cacheable:!1};const s=await i.json();if(!Ce(s)||!Array.isArray(s.issues))return{issues:r(),cacheable:!1};const o=new Map;for(const a of s.issues)!Ce(a)||typeof a.key!="string"||!e.includes(a.key)||o.set(a.key,Ta(a.fields));return{issues:e.map(a=>({key:a,names:o.get(a)??[]})),cacheable:!0}}catch{return{issues:r(),cacheable:!1}}}function Aa(e,t,n){let r=ct.get(n);r||(r=new Map,ct.set(n,r));const i=Ea(e,t,n);return e.map(o=>{const a=i.then(l=>{const c=l.issues.find(g=>g.key===o)??{key:o,names:[]};return l.cacheable&&ka(t,c.key,c.names,n),c}).finally(()=>{const l=ge(t,o);r.get(l)===a&&r.delete(l)});return r.set(ge(t,o),a),a})}function wa(e,t,n){const r=ct.get(n);if(r)return r.get(ge(e,t))}function _a(e,t,n){const r=at.get(n),i=ge(e,t),s=r?.get(i);if(s){if(s.expiresAt<=Date.now()){r?.delete(i);return}return[...s.names]}}function ka(e,t,n,r){let i=at.get(r);i||(i=new Map,at.set(r,i)),i.set(ge(e,t),{names:[...n],expiresAt:Date.now()+fa})}function ge(e,t){return`${xa(e)}|${t}`}function xa(e){try{return new URL(e).origin}catch{return e.replace(/\/+$/,"")}}function Ta(e){return!Ce(e)||!Array.isArray(e.components)?[]:e.components.flatMap(t=>{if(!Ce(t)||typeof t.name!="string")return[];const n=t.name.trim();return n?[n]:[]})}function Ca(e){let t=e;for(;t;){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true"||t instanceof HTMLElement&&(t.style.display==="none"||t.style.visibility==="hidden")||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden"))return!1;t=t.parentElement}return!0}function Ce(e){return typeof e=="object"&&e!==null}function Ia(e,t){const n=e.querySelector(pa)??e;for(const i of La(e))(i!==n||t.length===0)&&(he.add(i),i.removeAttribute(j),i.removeAttribute(U));if(t.length===0)return;const r=t.join(", ");he.add(n),n.getAttribute(j)!==r&&n.setAttribute(j,r),n.getAttribute(U)!==r&&n.setAttribute(U,r)}function La(e){const t=`[${j}], [${U}]`,n=Array.from(e.querySelectorAll(t));return e.hasAttribute(j)||e.hasAttribute(U)?[e,...n]:n}const Ra="SLR",va=/^\/browse\/(SLR-\d+)\/?$/,lr=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),$a=".js-detailview",ur="#ghx-detail-view";function dr(e,t={}){const n=t.includeIssuePage??!0,r=t.includeBoardCards??!1,i=new Map;if(n){const s=t.locationHref??globalThis.location?.href??"",o=Ba(s),a=Ha(s),l=a?Pa(e,o):{detail:null,ambiguous:!1};if(l.ambiguous)return[];const c=l.detail??e,g=o?Na(c,o,s):null;o&&g&&i.set(o,{key:o,shouldBeFlagged:g==="open",source:"issue-page"});for(const f of Ua(e,{preferRenderedBoardPreviewState:a,selectedIssueKey:a?o:null,authoritativeBoardPreview:l.detail}))i.set(f.key,f)}if(r)for(const s of Array.from(e.querySelectorAll(lr))){if(!Ja(s))continue;const o=se(Q(s)),a=o?fr(s):null;if(!o||!a)continue;const l=i.get(o);l?.source!=="issue-page"&&i.set(o,{key:o,shouldBeFlagged:a==="open"||!!l?.shouldBeFlagged,source:l?.source??"board-card"})}return Array.from(i.values())}function fr(e){for(const t of Array.from(e.querySelectorAll("label[for]"))){if(!Ie(t))continue;const n=t.getAttribute("for"),r=n?e.querySelector(`#${ve(`${n}-val`)}`):null,i=r?dt(r):null;if(i)return i}for(const t of Array.from(e.querySelectorAll(".ghx-extra-field-row"))){if(!Re(t)||!mr(t))continue;const n=t.querySelector(".ghx-extra-field-content, .ghx-extra-field")??t,r=dt(n);if(r)return r}return null}function ja(e){if(!(e instanceof Element))return!1;const t=e.closest(".ghx-extra-field-row");if(t&&mr(t))return!0;const n=e.closest(".o-checklist[data-checklist-context]");return n&&pr(n)?!0:Fa(e)}function lt(e,t={}){if(!e.matches(".o-checklist[data-checklist][data-checklist-context]")||gr(e)||!Re(e)||!pr(e))return null;const n=Le(e),r=t.preferRenderedState?hr(e):null,i=n?r??ut(e,n):null;return n&&i?{key:n,shouldBeFlagged:i==="open",source:"issue-page"}:null}function Ba(e){const t=e??globalThis.location?.href??"";try{const n=new URL(t);return se(n.pathname.match(va)?.[1]??n.searchParams.get("selectedIssue"))}catch{return se(t.match(/\/browse\/(SLR-\d+)\/?$/)?.[1]??Ma(t))}}function Oa(e){try{return new URL(e).searchParams.has("selectedIssue")}catch{return/[?&]selectedIssue=/i.test(e)}}function Ma(e){const t=e.match(/[?&]selectedIssue=([^&#]+)/i)?.[1];if(!t)return null;try{return decodeURIComponent(t.replace(/\+/g," "))}catch{return t}}function se(e){const t=e?.toUpperCase()??"";return new RegExp(`^${Ra}-\\d+$`).test(t)?t:null}function Ie(e){const t=oe(e.textContent),n=oe(e.closest("[title]")?.getAttribute("title"));return t==="Block list"||n==="Block list"}function mr(e){if(oe(e.getAttribute("title"))==="Block list")return!0;const t=".ghx-extra-field-name, .ghx-extra-field-label, .ghx-label, .name, strong, label";for(const n of Array.from(e.querySelectorAll(t))){if(Ka(e,n))continue;const r=oe(n.textContent),i=oe(n.getAttribute("title"));if(r==="Block list"||i==="Block list")return!0}return!1}function Na(e,t,n){return Oa(n)?Da(e,t):fr(e)}function Da(e,t){for(const n of Array.from(e.querySelectorAll("label[for]"))){if(!Ie(n))continue;const r=n.getAttribute("for"),i=r?e.querySelector(`#${ve(`${r}-val`)}`):null,s=i?ut(i,t):null;if(s)return s}return null}function Ua(e,t){const n=new Map,r=new Set,i=t.authoritativeBoardPreview;for(const s of Array.from(e.querySelectorAll(".o-checklist[data-checklist][data-checklist-context]"))){const o=s.closest(ur);if(i&&o!==i)continue;const a=t.preferRenderedBoardPreviewState&&!!o,l=lt(s,{preferRenderedState:a});!l||t.selectedIssueKey&&l.key!==t.selectedIssueKey||r.has(l.key)&&!a||(a&&r.add(l.key),n.set(l.key,l))}for(const s of Array.from(e.querySelectorAll("label[for]"))){if(!Ie(s))continue;const o=s.getAttribute("for"),a=o?e.querySelector(`#${ve(`${o}-val`)}`):null;if(!a||gr(a)||!Re(a)||i&&!i.contains(a))continue;const l=Le(a),c=l?ut(a,l):null;!l||!c||n.has(l)||t.selectedIssueKey&&l!==t.selectedIssueKey||n.set(l,{key:l,shouldBeFlagged:c==="open",source:"issue-page"})}return Array.from(n.values())}function Pa(e,t){const n=Array.from(e.querySelectorAll(ur)).filter(Re),r=t?n.filter(i=>qa(i)===t):n;return r.length===1?{detail:r[0],ambiguous:!1}:r.length>1||t&&n.length>0?{detail:null,ambiguous:!0}:{detail:null,ambiguous:!1}}function qa(e){const t=e.querySelector("a#issuekey-val[href*='/browse/'],#issuekey-val .ghx-issue-details-link a[href*='/browse/'],#issuekey-val a[href*='/browse/']")?.getAttribute("href");return se(t?.match(/\/browse\/(SLR-\d+)(?=[/?#]|$)/i)?.[1])??Le(e)}function Ha(e){try{return/\/secure\/RapidBoard\.jspa$/i.test(new URL(e).pathname)}catch{return/\/secure\/RapidBoard\.jspa(?:[?#]|$)/i.test(e)}}function pr(e){return oe(e.textContent).startsWith("Block list")}function Fa(e){const t=e.getRootNode(),n=Ga(t)?t:e.ownerDocument;for(const r of Array.from(n.querySelectorAll("label[for]"))){if(!Ie(r))continue;const i=r.getAttribute("for"),s=i?n.querySelector(`#${ve(`${i}-val`)}`):null;if(s&&(s===e||s.contains(e)))return!0}return!1}function Ka(e,t){const n=t.closest(".ghx-extra-field, .ghx-extra-field-content, .o-checklist");return!!(n&&e.contains(n))}function Ga(e){return"querySelectorAll"in e}function oe(e){return(e??"").replace(/:$/,"").trim().replace(/\s+/g," ")}function ut(e,t){const n=Le(e);return se(n)!==t?null:dt(e)}function Le(e){const t=e instanceof HTMLElement&&e.matches(".o-checklist[data-checklist-context]")?e:e.querySelector(".o-checklist[data-checklist-context]");return t?se(Va(t)):null}function Va(e){const t=e.getAttribute("data-checklist-context");if(!t)return null;try{const n=JSON.parse(t);return Ya(n)&&typeof n.issueKey=="string"?n.issueKey:null}catch{return null}}function dt(e){const n=(e instanceof HTMLElement&&e.matches(".o-checklist[data-checklist]")?e:e.querySelector(".o-checklist[data-checklist]"))?.getAttribute("data-checklist");if(n){const r=za(n);if(r.isValid)return r.state}return hr(e)}function za(e){let t;try{t=JSON.parse(e)}catch{return{isValid:!1,state:null}}if(!Array.isArray(t))return{isValid:!1,state:null};if(t.length===0)return{isValid:!0,state:"closed"};const n=t.filter(Wa).filter(r=>r.isHeader!==!0);return n.length===0?{isValid:!0,state:null}:{isValid:!0,state:n.some(r=>r.checked!==!0)?"open":"closed"}}function hr(e){let t=!1;for(const n of Array.from(e.querySelectorAll(".o-checklist-item"))){const r=!!n.querySelector("svg.unchecked"),i=!!n.querySelector("svg.checked");if(r)return"open";i&&(t=!0)}return t?"closed":null}function Wa(e){return!!e&&typeof e=="object"}function Ya(e){return!!e&&typeof e=="object"}function Ja(e){for(let t=e;t;t=t.parentElement)if(t.hidden||t.getAttribute("aria-hidden")==="true"||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden")||t.style.display==="none"||t.style.visibility==="hidden")return!1;return!0}function gr(e){return!!(e.closest(lr)&&!e.closest($a))}function Re(e){for(let t=e;t;t=t.parentElement)if(t.hidden||t.getAttribute("aria-hidden")==="true"||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden")||t.style.display==="none"||t.style.visibility==="hidden")return!1;return!0}function ve(e){return globalThis.CSS?.escape?globalThis.CSS.escape(e):e.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g,"\\$1")}const Qa=8e3,Xa=[250,1e3,3e3],Za=5e3,yr="#ghx-detail-view",br=".o-checklist[data-checklist][data-checklist-context]",ec=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),tc=".js-detailview",nc="Flagged",Sr="Impediment";function rc(e){const t=e.fetchImpl??fetch,n=e.timeoutMs??Qa,r=e.retryDelaysMs??Xa,i=new Map,s=new Set,o=new Set;let a,l,c,g=!1;const f=new Set,A=new Map;let _=!1;function x(p,d){if(_||!d.includeBoardCards||!(p instanceof Node))return;const S=p instanceof Element?p:p.parentElement,m=S?.closest(yr),y=S?.closest(br);if(!m||!y||!m.contains(y))return;const w=lt(y,{preferRenderedState:!0}),h=sc(d.locationHref),E=oc(m);!w||!h&&!E||h!==null&&h!==w.key||E!==null&&E!==w.key||(A.clear(),A.set(w.key,{desiredBeforeInteraction:w.shouldBeFlagged,locationHref:d.locationHref,expiresAt:Date.now()+Za,detailView:m,checklist:y,dataChecklistBefore:y.getAttribute("data-checklist")??""}))}function I(p,d){if(_||!p.some(dc))return;const S=B(p,d),m=dr(e.root,{includeIssuePage:!0,includeBoardCards:!1,locationHref:d.locationHref});for(const y of m){if(S.has(y.key))continue;const w=i.get(y.key);if(g&&!f.has(y.key)){$(y.key,y.shouldBeFlagged);continue}if(g&&!w){$(y.key,y.shouldBeFlagged);continue}g&&w&&w.confirmed===void 0&&w.desired===y.shouldBeFlagged||T(y.key,y.shouldBeFlagged,d.locationHref)}}function B(p,d){const S=new Set;for(const[m,y]of A){if(y.expiresAt<Date.now()||!ac(y.locationHref,d.locationHref)||!y.detailView.isConnected||!Array.from(e.root.querySelectorAll(yr)).includes(y.detailView)){A.delete(m);continue}const w=ic(y.detailView,m);if(!w||!p.some(Y=>cc(Y,y.checklist,w.element)))continue;const h=w.element.getAttribute("data-checklist")??"",E=p.some(Y=>Y.type==="attributes"&&Y.attributeName==="data-checklist"&&(Y.target===y.checklist||Y.target===w.element)),L=w.target.shouldBeFlagged!==y.desiredBeforeInteraction;w.element===y.checklist&&h===y.dataChecklistBefore&&!E&&!L||(A.delete(m),S.add(m),L&&T(m,w.target.shouldBeFlagged,y.locationHref,!0))}return S}async function G(p){_||(g=!0,c=u(p),l||(l=b().finally(()=>{l=void 0})),await l)}function u(p){const d=dr(e.root,{includeIssuePage:!0,includeBoardCards:p.includeBoardCards,locationHref:p.locationHref});for(const S of d){const m=$(S.key,S.shouldBeFlagged);f.has(S.key)&&S.source==="issue-page"&&!(m.directContext?.notifyWhenQuiescent===!0&&m.directContext.revision===m.revision)&&(m.directContext={locationHref:p.locationHref,revision:m.revision,notifyWhenQuiescent:!1})}return d}async function b(){for(;!_&&c;){const p=c;c=void 0,await C(p)}}async function C(p){if(p.length===0)return;const S=p.map(h=>{const E=$(h.key,h.shouldBeFlagged);return{key:h.key,desired:h.shouldBeFlagged,revision:E.revision}}).filter(h=>{if(!f.has(h.key))return!0;const E=i.get(h.key);return!(E?.confirmed===h.desired||E?.inFlight||E?.retryTimer!==void 0||E?.suspendedRevision===h.revision)});if(S.length===0)return;const m=await Oc();if(!m||_)return;const y=await Nc(S.map(h=>h.key),m);if(!y||_)return;for(const h of S)y.has(h.key)&&f.add(h.key);const w=new Map([[!1,[]],[!0,[]]]);for(const h of S){const E=y.get(h.key),L=i.get(h.key);if(!(E===void 0||!L)){if(L.revision!==h.revision||L.desired!==h.desired||L.inFlight){N(h.key,L);continue}L.confirmed=E,E===L.desired&&(L.suspendedRevision=void 0),L.revision===h.revision&&L.desired===h.desired&&!L.inFlight&&L.retryTimer===void 0&&L.suspendedRevision!==L.revision&&E!==h.desired?w.get(h.desired)?.push(h.key):N(h.key,L)}}await Promise.all(Array.from(w,([h,E])=>E.length>0?At(E.sort(),h):Promise.resolve()))}function T(p,d,S,m=!1){const y=$(p,d,m);if(!m&&y.directContext?.notifyWhenQuiescent===!0&&y.directContext.revision===y.revision){N(p,y);return}y.directContext={locationHref:S,revision:y.revision,notifyWhenQuiescent:m},N(p,y)}function $(p,d,S=!1){let m=i.get(p);return m?((m.desired!==d||S)&&(m.desired=d,m.revision+=1,m.retryAttempt=0,m.suspendedRevision=void 0,m.retryTimer!==void 0&&(clearTimeout(m.retryTimer),m.retryTimer=void 0)),m):(m={desired:d,revision:1,inFlight:!1,retryAttempt:0},i.set(p,m),m)}function N(p,d){if(_||d.inFlight||d.retryTimer!==void 0||d.suspendedRevision===d.revision)return;if(d.confirmed===d.desired){Bc(p,d);return}const S=d.desired,m=d.revision,y=d.directContext?.revision===m?d.directContext.locationHref:void 0,w=new AbortController;d.inFlight=!0,d.inFlightDesired=S,d.abortController=w,Mr([p],S,w.signal).then(h=>{if(!_){if(d.inFlight=!1,d.inFlightDesired=void 0,d.abortController=void 0,h==="success"){d.confirmed=S,d.retryAttempt=0,d.suspendedRevision=void 0,Or(p,d,S,m,y),N(p,d);return}if(h==="retryable"&&(d.confirmed=void 0),d.desired!==S){d.retryAttempt=0,N(p,d);return}h==="retryable"?re(p,d):d.suspendedRevision=d.revision}})}function re(p,d){const S=r[d.retryAttempt];if(S===void 0||_){_||(d.suspendedRevision=d.revision);return}d.retryAttempt+=1,d.retryTimer=setTimeout(()=>{d.retryTimer=void 0,N(p,d)},S)}async function At(p,d){const S=p.flatMap(h=>{const E=i.get(h);return!E||E.inFlight||E.desired!==d?[]:(E.inFlight=!0,E.inFlightDesired=d,[{key:h,state:E,revision:E.revision,directLocationHref:E.directContext?.revision===E.revision?E.directContext.locationHref:void 0}])});if(S.length===0)return;const m=new AbortController;for(const{state:h}of S)h.abortController=m;const y=await Mr(S.map(({key:h})=>h),d,m.signal);if(_)return;const w=new Map([[!1,[]],[!0,[]]]);for(const{key:h,state:E,revision:L,directLocationHref:Y}of S)E.inFlight=!1,E.inFlightDesired=void 0,E.abortController=void 0,y==="retryable"&&(E.confirmed=void 0),y==="success"&&(E.confirmed=d,E.retryAttempt=0,E.suspendedRevision=void 0,Or(h,E,d,L,Y)),E.desired!==d?(E.retryAttempt=0,E.confirmed!==E.desired&&w.get(E.desired)?.push(h)):y==="retryable"?re(h,E):y==="permanent"&&(E.suspendedRevision=E.revision);await Promise.all(Array.from(w,([h,E])=>E.length>0?At(E.sort(),h):Promise.resolve()))}function Or(p,d,S,m,y){if(d.desired!==S)return;if(d.revision===m){if(!y)return;const h=d.directContext,E=h?.revision===m?h.locationHref:y;h?.revision===m&&(d.directContext=void 0),e.onDirectWriteConfirmed?.({key:p,flagged:S,revision:m,locationHref:E});return}const w=d.directContext;!w||w.revision!==d.revision||y===void 0&&!w.notifyWhenQuiescent||(d.directContext=void 0,e.onDirectWriteConfirmed?.({key:p,flagged:S,revision:w.revision,locationHref:w.locationHref}))}function Bc(p,d){const S=d.directContext;!S?.notifyWhenQuiescent||S.revision!==d.revision||d.confirmed!==d.desired||(d.directContext=void 0,e.onDirectWriteConfirmed?.({key:p,flagged:d.desired,revision:d.revision,locationHref:S.locationHref}))}async function Mr(p,d,S){try{const m=await Nr(new URL("/rest/greenhopper/1.0/xboard/issue/flag/flag.json",e.jiraBaseUrl).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json, text/javascript, */*; q=0.01","Content-Type":"application/json","X-Requested-With":"XMLHttpRequest"},body:JSON.stringify({issueKeys:p,flag:d}),signal:S},S);return m.ok?await uc(m):m.status===429||m.status>=500?"retryable":"permanent"}catch{return"retryable"}}function Oc(){if(a)return a;const p=Mc().then(d=>(d===null&&a===p&&(a=void 0),d));return a=p,p}async function Mc(){try{const p=await Dr(new URL("/rest/api/2/field",e.jiraBaseUrl).toString(),{credentials:"same-origin",headers:{Accept:"application/json"}});if(!p.ok)return null;const d=await p.json();return Array.isArray(d)?d.find(m=>W(m)&&typeof m.id=="string"&&m.name===nc)?.id??null:null}catch{return null}}async function Nc(p,d){const S=Array.from(new Set(p)).sort();try{const m=await Dr(new URL("/rest/api/2/search",e.jiraBaseUrl).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${S.map(h=>`"${h}"`).join(",")})`,fields:[d],maxResults:S.length})});if(!m.ok)return null;const y=await m.json();if(!W(y)||!Array.isArray(y.issues))return null;const w=new Map;for(const h of y.issues)W(h)&&typeof h.key=="string"&&S.includes(h.key)&&W(h.fields)&&w.set(h.key,lc(h.fields[d]));return w}catch{return null}}async function Nr(p,d={},S){const m=new AbortController,y=S??d.signal,w=()=>m.abort();y?.addEventListener("abort",w,{once:!0}),s.add(m);const h=setTimeout(()=>m.abort(),n);try{return await t(p,{...d,signal:m.signal})}finally{clearTimeout(h),y?.removeEventListener("abort",w),s.delete(m)}}async function Dr(p,d){for(let S=0;;S+=1){let m;try{const y=await Nr(p,d);if(y.status!==429&&y.status<500||(m=r[S],m===void 0))return y}catch(y){if(m=r[S],m===void 0)throw y}if(!await Dc(m))throw new DOMException("Controller disposed","AbortError")}}function Dc(p){return _?Promise.resolve(!1):new Promise(d=>{const S={timer:setTimeout(()=>{o.delete(S),d(!0)},p),resolve:d};o.add(S)})}function Uc(){_=!0,c=void 0;for(const p of i.values())p.abortController?.abort(),p.retryTimer!==void 0&&clearTimeout(p.retryTimer);for(const p of s)p.abort();for(const p of o)clearTimeout(p.timer),p.resolve(!1);o.clear(),s.clear(),A.clear(),i.clear()}return{handleDirectInteraction:x,handleMutations:I,reconcile:G,dispose:Uc}}function ic(e,t){for(const n of Array.from(e.querySelectorAll(br))){const r=lt(n,{preferRenderedState:!0});if(r?.key===t)return{element:n,target:r}}return null}function sc(e){try{return ft(new URL(e).searchParams.get("selectedIssue"))}catch{return ft(e.match(/[?&]selectedIssue=([^&#]+)/i)?.[1])}}function oc(e){const t=e.querySelector("#issuekey-val[href*='/browse/'], #issuekey-val a[href*='/browse/']");return ft(t?.textContent?.match(/SLR-\d+/i)?.[0]??t?.getAttribute("href")?.match(/SLR-\d+/i)?.[0])}function ft(e){if(!e)return null;let t=e;try{t=decodeURIComponent(e.replace(/\+/g," "))}catch{}const n=t.toUpperCase();return/^SLR-\d+$/.test(n)?n:null}function ac(e,t){try{const n=new URL(e),r=new URL(t);return n.hash="",r.hash="",n.href===r.href}catch{return e.replace(/#.*$/,"")===t.replace(/#.*$/,"")}}function cc(e,t,n){const r=new Set([t,n]);for(const i of r){if(e.target===i||i.contains(e.target))return!0;for(const s of[...Array.from(e.addedNodes),...Array.from(e.removedNodes)])if(s===i||i.contains(s)||s instanceof Element&&s.contains(i))return!0}return!1}function lc(e){return typeof e=="string"?e===Sr:Array.isArray(e)&&e.some(t=>W(t)&&t.value===Sr)}async function uc(e){if(e.status===204)return"success";let t;try{t=await e.json()}catch{return"success"}if(!W(t)||!W(t.success))return"success";const n=t.success.errors;return W(n)&&Object.keys(n).length>0?"permanent":"success"}function W(e){return typeof e=="object"&&e!==null}function dc(e){return mc(e).some(fc)}function fc(e){const t=e instanceof Element?e:e.parentElement;return!!(t&&(t.closest(tc)||!t.closest(ec))&&ja(t))}function mc(e){return[e.target,...Array.from(e.addedNodes),...Array.from(e.removedNodes)]}const pc=80,Er=5e3,hc=15e3,gc="jiraSwimlaneBlockerHighlighter.blockListFlagSetReload";function yc(e){let t=!1;const n=new Map,r=new Set,i=new Map,s=new Map;function o(u){if(t)return;const b=ae(u.key),C=Ar(u.locationHref),T=pt(u.locationHref),$=b?n.get(b)??0:0;if(!b||!!!(b&&(C===b||T&&C===null))||!Number.isInteger(u.revision)||u.revision<=$)return;n.set(b,u.revision),f(b),u.flagged||G(b);const re=e.getLocationHref();if(kr(re,e.root)===b){if(u.flagged&&wr(u.locationHref,b)&&wr(re,b)&&Sc(u.locationHref,re)){I(b)||(B(b),e.reload());return}if(T&&pt(re)){a({...u,key:b});return}e.requestSoftRefresh(b).catch(()=>{})}}function a(u){let b=i.get(u.key);b?b.latest=u:(b={latest:u},i.set(u.key,b)),b.timer!==void 0&&clearTimeout(b.timer),b.timer=setTimeout(()=>{b.timer=void 0,l(u.key,b)},e.coalesceMs??pc)}function l(u,b){if(t||i.get(u)!==b)return;if(!_(u)){A(u,b);return}const C={flagged:b.latest.flagged,revision:b.latest.revision},T=_r(e.root,u);if(T.length===0){g(u,C),A(u,b),e.requestSoftRefresh(u).catch(()=>{});return}for(const $ of T)$.classList.toggle("ghx-flagged",C.flagged);if(T.some($=>$.classList.contains("ghx-flagged")!==C.flagged)){A(u,b),e.requestSoftRefresh(u).catch(()=>{});return}g(u,C),A(u,b)}function c(u){if(t)return;const b=Gn;if(u.some(T=>T.type==="childList"||T.type==="attributes"&&b.includes(T.attributeName??"")))for(const[T,$]of s){if($.expiresAt<Date.now()||!_(T)){f(T);continue}for(const N of _r(e.root,T))N.classList.contains("ghx-flagged")!==$.flagged&&N.classList.toggle("ghx-flagged",$.flagged)}}function g(u,b){f(u);const C={...b,expiresAt:Date.now()+Er,timer:setTimeout(()=>{s.get(u)===C&&s.delete(u)},Er)};s.set(u,C)}function f(u){const b=s.get(u);b&&(clearTimeout(b.timer),s.delete(u))}function A(u,b){b.timer!==void 0&&(clearTimeout(b.timer),b.timer=void 0),i.get(u)===b&&i.delete(u)}function _(u){const b=e.getLocationHref();return pt(b)&&kr(b,e.root)===u}function x(){t=!0;for(const u of i.values())u.timer!==void 0&&clearTimeout(u.timer);i.clear();for(const u of s.values())clearTimeout(u.timer);s.clear()}function I(u){if(r.has(u))return!0;const b=mt(u);let C;try{C=sessionStorage.getItem(b)}catch{return!1}if(!C)return!1;let T;try{T=JSON.parse(C)}catch{return G(u),!1}return Tr(T)&&T.key===u&&T.flagged===!0&&typeof T.expiresAt=="number"&&T.expiresAt>=Date.now()?(r.add(u),!0):(G(u),!1)}function B(u){r.add(u);try{sessionStorage.setItem(mt(u),JSON.stringify({key:u,flagged:!0,expiresAt:Date.now()+hc}))}catch{}}function G(u){r.delete(u);try{sessionStorage.removeItem(mt(u))}catch{}}return{request:o,handleMutations:c,dispose:x}}async function bc(e){try{const t=await chrome.runtime.sendMessage({type:"refresh-jira-issue",issueKey:e});if(Tr(t)&&t.ok===!0&&Ec(t.result))return t.result}catch{}return"unsupported"}function Ar(e){try{const t=new URL(e);return ae(t.searchParams.get("selectedIssue")??t.pathname.match(/\/browse\/(SLR-\d+)(?=[/?#]|$)/i)?.[1])}catch{return null}}function wr(e,t){try{const n=new URL(e).pathname;return ae(n.match(/^\/browse\/(SLR-\d+)\/?$/i)?.[1])===t}catch{return!1}}function Sc(e,t){try{return new URL(e).href===new URL(t).href}catch{return!1}}function mt(e){return`${gc}.${e}`}function _r(e,t){return Array.from(e.querySelectorAll(Eo)).filter(n=>!n.closest("#ghx-detail-view")&&ae(n.getAttribute("data-issue-key"))===t&&xr(n))}function pt(e){try{return/\/secure\/RapidBoard\.jspa$/i.test(new URL(e).pathname)}catch{return!1}}function kr(e,t){const n=Ar(e);if(n)return n;for(const r of Array.from(t.querySelectorAll("#ghx-detail-view"))){if(!xr(r))continue;const i=r.querySelector("#issuekey-val .ghx-issue-details-link a[href*='/browse/'],#issuekey-val a[href*='/browse/']")?.href,s=ae(i?.match(/\/browse\/(SLR-\d+)(?=[/?#]|$)/i)?.[1]);if(s)return s}return ae(t.querySelector('meta[name="ajs-issue-key"]')?.content)}function xr(e){for(let t=e;t;t=t.parentElement)if(t.hidden||t.getAttribute("aria-hidden")==="true"||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden")||t.style.display==="none"||t.style.visibility==="hidden")return!1;return!0}function ae(e){if(typeof e!="string")return null;const t=e.trim().toUpperCase();return/^SLR-\d+$/.test(t)?t:null}function Ec(e){return e==="triggered"||e==="unsupported"||e==="issue-mismatch"}function Tr(e){return typeof e=="object"&&e!==null}const ht="jiraSwimlaneBlockerHighlighter.settings",$e="#ffd6d9",je="#d9eaff",gt=13,Ac=1,wc=52,Cr="__jiraSwimlaneBlockerHighlighterLoaded";let K={boards:[],highlightColor:$e,int1cHighlightColor:je,ganttHistoryMonths:gt},yt=null,bt=null,Be=0,Oe=0,St=0,Me=null,Et=null;const Ir=window;Ir[Cr]||(Ir[Cr]=!0,_c());async function _c(){K=await Lc(),Et=yc({root:document,requestSoftRefresh:bc,reload:()=>window.location.reload(),getLocationHref:()=>window.location.href}),Me=rc({root:document,jiraBaseUrl:window.location.origin,onDirectWriteConfirmed:e=>{Et?.request(e)}}),document.addEventListener("click",kc,!0),Vo(document),qn(document),io(document),Rt(document),cn(document),xn(document),oa(document),ya(document),Lr(),Rr(),xc()}function kc(e){e.isTrusted&&Me?.handleDirectInteraction(e.target,{includeBoardCards:!!De(window.location.href,K),locationHref:window.location.href})}function Lr(){Hs(document,window.location.origin).catch(()=>{et(document)});const e=De(window.location.href,K);if(Me?.reconcile({includeBoardCards:!!e,locationHref:window.location.href}).catch(()=>{}),!e){Be+=1,Oe+=1,St+=1,Yo(document),ro(document),Wr(document),rn(document),un(document),ca(document),Sa(document);return}const t=++Be;zo(document,K.highlightColor||$e);const n=++St,r=$o(document,window.location.origin).catch(()=>[]),i=++Oe,s=ga(document,window.location.origin).catch(()=>[]);s.then(o=>{i===Oe&&ba(document,o)}),Promise.all([r,s]).then(([o,a])=>{n===St&&i===Oe&&Wo(document,o,K.int1cHighlightColor||je,a,e.excludedInt1cSwimlaneNames)}),no(document,window.location.origin),aa(document),zr(document,window.location.origin,e.boardId).then(o=>{t===Be&&(nn(document,{changedIssues:o.summaryIssues,finalizedIssues:o.finalizedIssues}),ln(document,e,window.location.origin,K.ganttHistoryMonths))}).catch(()=>{t===Be&&(nn(document,{changedIssues:[],finalizedIssues:[]}),ln(document,e,window.location.origin,K.ganttHistoryMonths))})}function Rr(){if(!document.body){document.addEventListener("DOMContentLoaded",Rr,{once:!0});return}yt?.disconnect(),yt=new MutationObserver(e=>{Me?.handleMutations(e,{includeBoardCards:!!De(window.location.href,K),locationHref:window.location.href}),Et?.handleMutations(e),e.some(Tc)&&vr()}),yt.observe(document.body,{attributes:!0,childList:!0,subtree:!0,attributeFilter:["style","hidden","aria-hidden",...Gn,"data-checklist","data-checklist-context","data-issue-key"]})}function xc(){chrome.storage.onChanged.addListener((e,t)=>{t!=="sync"||!e[ht]||(K=$r(e[ht].newValue),vr(0))})}function vr(e=80){bt===null&&(bt=window.setTimeout(()=>{bt=null,Lr()},e))}function Tc(e){return Cc(e)?!1:e.type==="childList"?e.addedNodes.length>0||e.removedNodes.length>0:e.type==="attributes"&&e.target instanceof Element?!!Ic(e.target):!1}function Cc(e){if(Qt(e.target)||Tn(e.target)||ar(e.target))return!0;const t=[...Array.from(e.addedNodes),...Array.from(e.removedNodes)];return t.length>0&&t.every(n=>Qt(n)||Tn(n)||ar(n))}function Ic(e){return e.closest(".ghx-issue, [data-issue-key], [data-issue-id], .ghx-swimlane, [data-swimlane-id]")}async function Lc(){const e=await Rc(ht);return $r(e)}function Rc(e){return new Promise(t=>{chrome.storage.sync.get(e,n=>{t(n[e])})})}function $r(e){return jr(e)?{highlightColor:Br(e.highlightColor)?e.highlightColor:$e,int1cHighlightColor:Br(e.int1cHighlightColor)?e.int1cHighlightColor:je,ganttHistoryMonths:jc(e.ganttHistoryMonths??e.ganttHistoryWeeks),boards:Array.isArray(e.boards)?e.boards.flatMap(vc):[]}:{boards:[],highlightColor:$e,int1cHighlightColor:je,ganttHistoryMonths:gt}}function vc(e){if(!jr(e))return[];const t=Ne(e.id),n=Ne(e.name),r=Ne(e.boardUrl),i=Ne(e.boardId);return!t||!r||!/^\d+$/.test(i)?[]:[{id:t,name:n||`Board ${i}`,boardUrl:r,boardId:i,enabled:!!e.enabled,excludedInt1cSwimlaneNames:$c(e.excludedInt1cSwimlaneNames)}]}function $c(e){if(!Array.isArray(e))return[];const t=new Set;return e.flatMap(n=>{if(typeof n!="string")return[];const r=n.trim(),i=r.toLowerCase();return!r||t.has(i)?[]:(t.add(i),[r])})}function jr(e){return typeof e=="object"&&e!==null}function Ne(e){return typeof e=="string"?e.trim():""}function Br(e){return typeof e=="string"&&/^#[0-9a-f]{6}$/i.test(e)}function jc(e){const t=typeof e=="number"?e:typeof e=="string"?Number(e.trim()):NaN;return!Number.isInteger(t)||t<Ac||t>wc?gt:t}})();
//# sourceMappingURL=content.js.map
