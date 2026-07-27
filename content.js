function nr(t,e){const n=ne(t);if(!n)return null;for(const r of e.boards){if(!r.enabled)continue;const s=ne(sr(r.boardUrl));if(!(!s||s.origin!==n.origin)&&rr(n,r.boardId))return r}return null}function rr(t,e){const n=e.trim();if(!n)return!1;if(t.searchParams.get("rapidView")===n||t.searchParams.get("boardId")===n)return!0;const r=ir(n);return new RegExp(`(?:^|/)(?:boards?|rapidView)/?${r}(?:/|$)`,"i").test(t.pathname)}function ne(t){try{return new URL(t)}catch{return null}}function sr(t){return/^https?:\/\//i.test(t)?t:`https://${t}`}function ir(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Vt="jira-swimlane-blocker-highlighter__status-moved-chip",Ke="jira-swimlane-blocker-highlighter__assignee-moved-chip",or="jira-swimlane-blocker-highlighter-status-movement-overlay",re="jira-swimlane-blocker-highlighter-status-movement-style",E="data-jsh-status-moved",A="data-jsh-assignee-moved",N="data-jsh-assignee-moved-tooltip",R="data-jsh-status-moved-original-aria-label",T="data-jsh-status-moved-tooltip",ct=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),ar=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(","),cr=/\b[A-Z][A-Z0-9]+-\d+\b/,se="→ 24h",ie="@ 24h",lr="Без исполнителя",ur=1440*60*1e3,dr=60*1e3,fr=300*1e3,oe=50,ae=new Map,_t=new Map,ce=new Map,kt=new Map,W={ids:new Set,names:new Set,signature:"none"};function He(t=document){if(Ze(t),t.getElementById(re))return;const e=t.createElement("style");e.id=re,e.textContent=`
    [${E}="true"]::after {
      align-items: center !important;
      background: #e3fcef !important;
      border: 1px solid #abf5d1 !important;
      border-radius: 3px !important;
      color: #006644 !important;
      content: "${se}" !important;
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

    [${E}="true"][${T}] {
      position: relative !important;
    }

    [${E}="true"][${T}]:hover::before,
    [${E}="true"][${T}]:focus::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${T}) !important;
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

    [${A}="true"]:not([${E}="true"])::after {
      align-items: center !important;
      background: #deebff !important;
      border: 1px solid #b3d4ff !important;
      border-radius: 3px !important;
      color: #0747a6 !important;
      content: "${ie}" !important;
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

    [${E}="true"][${A}="true"]::after {
      content: "${se}  ${ie}" !important;
    }

    [${A}="true"][${N}]:not([${E}="true"]) {
      position: relative !important;
    }

    [${A}="true"][${N}]:not([${E}="true"]):hover::before,
    [${A}="true"][${N}]:not([${E}="true"]):focus::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${N}) !important;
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
  `,t.documentElement.append(e)}async function mr(t,e,n={},r={}){const s=typeof n=="string"?n.trim():"",i=typeof n=="string"?r:n??{},o=i.now??new Date,a=gr(o),l=yr(t,e),c=new Set(l.map(m=>m.card)),d=Array.from(new Set(l.map(m=>m.key))),u=i.fetchImpl??fetch.bind(globalThis),f=s&&d.length>0?await Ir(e,s,o,u):W,g=await xr(d,e,a,o,f,u);let h=0;const y=new Map,k=new Map,U=new Map;He(Qe(t)),Er(t,c);for(const m of l){const $=g.get(m.key),At=$?.moved===!0;m.transition=$?.transition??null,m.assigneeTransition=$?.assigneeTransition??null,At&&m.keyElement?(br(m),h+=1):ze(m.card),Ar(m),wr(m),At&&!y.has(m.key)&&y.set(m.key,{key:m.key,summary:$.summary||m.summary||m.key,href:m.href,transition:$.transition}),(At||m.assigneeTransition)&&!k.has(m.key)&&k.set(m.key,{key:m.key,summary:$?.summary||m.summary||m.key,href:m.href,transition:m.transition,assigneeTransition:m.assigneeTransition}),$?.finalized&&m.transition&&!U.has(m.key)&&U.set(m.key,{key:m.key,summary:$.summary||m.summary||m.key,href:m.href,transition:m.transition})}return{scanned:l.length,marked:h,movedIssues:Array.from(y.values()),summaryIssues:Array.from(k.values()),finalizedIssues:Array.from(U.values())}}function pr(t){for(const e of Array.from(t.querySelectorAll(`.${Vt}`)))e.remove();lt(t);for(const e of Array.from(t.querySelectorAll(`[${A}]`)))bt(e);for(const e of Array.from(t.querySelectorAll(`[${E}]`)))yt(e);Ze(Qe(t))}function gr(t=new Date){const e=new Date(t.getTime()-ur);for(;zr(e);)e.setDate(e.getDate()-1);return e}function P(t){const e=Y(t.getAttribute("data-issue-key"));if(e)return e;const n=Jt(t),r=n?Y(Xe(n)):null;return r||Y(t.textContent)}function hr(t,e,n=W){const r=j(t.changelog)?t.changelog:null,s=Array.isArray(r?.histories)?r.histories:[];let i=!1,o=-1/0,a=-1/0,l=null,c="",d=null;for(const u of s){if(!j(u))continue;const f=typeof u.created=="string"?new Date(u.created):null;if(!f||Number.isNaN(f.getTime())||f<e)continue;const g=Array.isArray(u.items)?u.items:[],h=f.getTime();for(const y of g)if(j(y)){if(Dr(y)){i=!0,h>=o&&(o=h,l=Br(y),c=nn(y.to));continue}Pr(y)&&h>=a&&(a=h,d=Ur(y))}}return{statusChanged:i,statusTransition:l,assigneeTransition:d,finalized:l?qr(c,l.to,n):!1}}function yr(t,e){const n=[];for(const r of Array.from(t.querySelectorAll(ct)).filter(Fr)){const s=P(r);if(!s){Sr(r);continue}n.push({card:r,key:s,keyElement:Jt(r,s),href:Nr(r,s,e),summary:vr(r,s),transition:null,assigneeTransition:null})}return n}function br(t){for(const e of Array.from(t.card.querySelectorAll(`[${E}]`)))e!==t.keyElement&&yt(e);t.keyElement&&q(t.keyElement,E,"true"),kr(t),Je(t.card)}function Er(t,e){for(const n of Array.from(t.querySelectorAll(`.${Vt}, .${Ke}`))){const r=n.closest(ct);(!r||!e.has(r))&&n.remove()}for(const n of Array.from(t.querySelectorAll(`[${A}]`))){const r=n.closest(ct);(!r||!e.has(r))&&bt(n)}for(const n of Array.from(t.querySelectorAll(`[${E}]`))){const r=n.closest(ct);(!r||!e.has(r))&&yt(n)}}function Sr(t){lt(t),Ge(t),ze(t)}function ze(t){Je(t);for(const e of Array.from(t.querySelectorAll(`[${E}]`)))yt(e)}function Ar(t){if(!t.keyElement||!t.assigneeTransition){lt(t.card),Ge(t.card);return}const e=We(t.assigneeTransition);lt(t.card),_r(t),Yt(t.keyElement,"aria-label",R),q(t.keyElement,A,"true"),q(t.keyElement,N,e)}function lt(t){for(const e of Array.from(t.querySelectorAll(`.${Ke}`)))e.remove()}function Ge(t){for(const e of Array.from(t.querySelectorAll(`[${A}]`)))bt(e)}function _r(t){for(const e of Array.from(t.card.querySelectorAll(`[${A}]`)))e!==t.keyElement&&bt(e)}function kr(t){if(!t.keyElement||!t.transition){Ve(t.keyElement);return}const e=Ye(t.transition);Yt(t.keyElement,"aria-label",R),q(t.keyElement,T,e)}function wr(t){if(!t.keyElement)return;const e=[t.transition&&t.keyElement.hasAttribute(T)?Ye(t.transition):null,t.assigneeTransition&&t.keyElement.hasAttribute(N)?We(t.assigneeTransition):null].filter(n=>!!n);if(e.length===0){t.keyElement.hasAttribute(R)&&Wt(t.keyElement,"aria-label",R);return}Yt(t.keyElement,"aria-label",R),q(t.keyElement,"aria-label",`${t.key}: ${e.join("; ")}`)}function yt(t){B(t,E),Ve(t)}function bt(t){B(t,A),B(t,N),!t.hasAttribute(T)&&t.hasAttribute(R)&&Wt(t,"aria-label",R)}function Ve(t){!t||!t.hasAttribute(T)||(Wt(t,"aria-label",R),B(t,T))}function Yt(t,e,n){t.hasAttribute(n)||q(t,n,t.getAttribute(e)??"")}function Wt(t,e,n){if(!t.hasAttribute(n)){B(t,e);return}const r=t.getAttribute(n)??"";r?q(t,e,r):B(t,e),B(t,n)}function q(t,e,n){t.getAttribute(e)!==n&&t.setAttribute(e,n)}function B(t,e){t.hasAttribute(e)&&t.removeAttribute(e)}function Ye(t){return`${t.from} → ${t.to}`}function We(t){return`Исполнитель: ${t.from} → ${t.to}`}function Je(t){for(const e of Array.from(t.querySelectorAll(`.${Vt}`)))e.remove()}function Ze(t){t.getElementById(or)?.remove()}function Qe(t){return t instanceof Document?t:t.ownerDocument??document}async function xr(t,e,n,r,s,i=fetch.bind(globalThis)){const o=new Map,a=[],l=[],c=Hr(n),d=r.getTime();for(const u of t){const f=de(u,c,s.signature),g=ae.get(f);if(g&&g.expiresAt>d){o.set(u,g.movement);continue}const h=_t.get(f);if(h){l.push([u,h]);continue}a.push(u)}for(const u of Kr(a)){const f=Tr(u,e,n,s,i);for(const g of u){const h=de(g,c,s.signature),y=f.then(k=>{const U=k.get(g)??{moved:!1,finalized:!1,summary:"",transition:null,assigneeTransition:null};return ae.set(h,{expiresAt:d+dr,movement:U}),U}).finally(()=>{_t.delete(h)});_t.set(h,y),l.push([g,y])}}for(const[u,f]of l)o.set(u,await f);return o}async function Tr(t,e,n,r,s){const i=new Map;if(t.length===0)return i;try{const o=await s(Cr(e,t),{credentials:"same-origin",headers:{Accept:"application/json"}});if(!o.ok)return i;const a=await o.json(),l=Array.isArray(a.issues)?a.issues:[];for(const c of l){if(!j(c))continue;const d=Y(c.key);if(!d)continue;const u=hr(c,n,r);i.set(d,{moved:u.statusChanged,finalized:u.finalized,transition:u.statusTransition,summary:Or(c),assigneeTransition:u.assigneeTransition})}}catch{return i}return i}function Cr(t,e){const n=new URL("/rest/api/2/search",t);return n.searchParams.set("jql",`key in (${e.map(r=>`"${r}"`).join(",")})`),n.searchParams.set("fields","summary"),n.searchParams.set("expand","changelog"),n.searchParams.set("maxResults",String(e.length)),n.toString()}async function Ir(t,e,n,r){const s=$r(t,e),i=n.getTime(),o=ce.get(s);if(o&&o.expiresAt>i)return o.lookup;const a=kt.get(s);if(a)return a;const l=Lr(t,e,r).then(c=>(ce.set(s,{expiresAt:i+fr,lookup:c}),c)).finally(()=>{kt.delete(s)});return kt.set(s,l),l}async function Lr(t,e,n){try{const r=await n(Rr(t,e),{credentials:"same-origin",headers:{Accept:"application/json"}});return r.ok?jr(await r.json()):W}catch{return W}}function $r(t,e){try{return`${new URL(t).origin}:${e}`}catch{return`${t}:${e}`}}function Rr(t,e){return new URL(`/rest/greenhopper/1.0/rapidviewconfig/editmodel.json?rapidViewId=${encodeURIComponent(e)}`,t).toString()}function jr(t){const e=j(t.rapidListConfig)?t.rapidListConfig:null,s=(Array.isArray(e?.mappedColumns)?e.mappedColumns:[]).filter(l=>j(l)&&l.isKanPlanColumn!==!0).at(-1),i=Array.isArray(s?.mappedStatuses)?s.mappedStatuses:[],o=new Set,a=new Set;for(const l of i){if(!j(l))continue;const c=nn(l.id),d=rn(l.name);c&&o.add(c),d&&a.add(d)}return Mr(o,a)}function Mr(t,e){if(t.size===0&&e.size===0)return W;const n=Array.from(t).sort(),r=Array.from(e).sort();return{ids:t,names:e,signature:JSON.stringify({ids:n,names:r})}}function Jt(t,e){for(const n of Array.from(t.querySelectorAll(ar))){const r=Y(Xe(n));if(r&&(!e||r===e))return n}return null}function Xe(t){const e=t instanceof HTMLAnchorElement?t.href:"";return[t.getAttribute("data-issue-key"),e,t.textContent].filter(Boolean).join(" ")}function Nr(t,e,n){const r=Jt(t,e),s=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(s)try{return new URL(s,n).toString()}catch{return s}return new URL(`/browse/${e}`,n).toString()}function vr(t,e){const n=t.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=ue(n?.textContent,e);return r||ue(t.getAttribute("title")||t.getAttribute("aria-label")||t.textContent,e)}function Or(t){const e=j(t.fields)?t.fields:null;return typeof e?.summary=="string"?e.summary.trim():""}function Br(t){const e=D(t.fromString),n=D(t.toString);return!e||!n?null:{from:e,to:n}}function qr(t,e,n){return n.ids.size===0&&n.names.size===0?!1:t&&n.ids.size>0?n.ids.has(t):n.names.has(rn(e))}function Dr(t){return tn(t)==="status"||en(t)==="status"}function Pr(t){const e=tn(t),n=en(t);return e==="assignee"||n==="assignee"||n==="исполнитель"}function tn(t){return D(t.fieldId).toLowerCase()}function en(t){return D(t.field).toLowerCase()}function Ur(t){return{from:le(t.fromString),to:le(t.toString)}}function le(t){return D(t)||lr}function D(t){return typeof t=="string"?t.trim():""}function nn(t){return typeof t=="number"&&Number.isFinite(t)?String(t):D(t)}function rn(t){return D(t).replace(/\s+/g," ").toLowerCase()}function ue(t,e){return typeof t!="string"?"":t.replace(e,"").replace(/\s+/g," ").trim()}function Y(t){return typeof t!="string"?null:t.match(cr)?.[0]??null}function Fr(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function Kr(t){const e=[];for(let n=0;n<t.length;n+=oe)e.push(t.slice(n,n+oe));return e}function Hr(t){return Math.floor(t.getTime()/6e4)}function de(t,e,n){return`${t}:${e}:${n}`}function zr(t){const e=t.getDay();return e===0||e===6}function j(t){return typeof t=="object"&&t!==null}const H="jira-swimlane-blocker-highlighter-controls",fe="jira-swimlane-blocker-highlighter-controls-style",sn=/панель\s+kanban/i,Gr=["h1","h2","h3","h4","[role='heading']",".ghx-heading",".subnavigator-title",".aui-page-header-main h1",".aui-page-header-main h2"].join(","),Vr="#ghx-controls-work, .ghx-controls-work",Yr=".ghx-controls-filters, .js-quickfilter-selector",Wr="#js-work-quickfilters",Jr="#subnav-title";function on(t){for(const e of Array.from(t.querySelectorAll(Gr)))if(sn.test(cn(e.textContent))&&ln(e))return e;return null}function Rt(t,e,n){Zr(t);const r=Qr(t);if(!r)return null;const s=Xr(t);e.dataset.jshBoardControlOrder=String(n),ts(t,r,s);const i=Array.from(s.children).find(o=>rs(o)>n);return(e.parentElement!==s||i&&i!==e.nextElementSibling)&&s.insertBefore(e,i??null),s}function an(t,e){const n=Zt(t),r=n.getElementById(e),s=n.getElementById(H);r?.remove(),s&&s.children.length===0&&s.remove()}function me(t){return t instanceof Element?!!t.closest(`#${H}`):!!t.parentElement?.closest(`#${H}`)}function Zt(t){return t instanceof Document?t:t.ownerDocument??document}function Zr(t){if(t.getElementById(fe))return;const e=t.createElement("style");e.id=fe,e.textContent=`
    #${H} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 8px !important;
      margin-right: 0 !important;
      vertical-align: middle !important;
      white-space: nowrap !important;
    }
  `,t.documentElement.append(e)}function Qr(t){return t.querySelector(Vr)?.querySelector(Yr)??null}function Xr(t){const e=t.getElementById(H);if(e)return e;const n=t.createElement("span");return n.id=H,n}function ts(t,e,n){const r=es(t)??ns(e);if(r.kind==="after"){if(n.parentElement===r.container&&n.previousElementSibling===r.previous)return;r.container.insertBefore(n,r.previous.nextSibling);return}n.parentElement===r.container&&n.nextSibling===r.before||r.container.insertBefore(n,r.before)}function es(t){const e=t.querySelector(Jr);return!e?.parentElement||!sn.test(cn(e.textContent))||!ln(e)?null:{kind:"after",container:e.parentElement,previous:e}}function ns(t){const e=t.querySelector(Wr);return{kind:"before",container:t,before:e??t.firstChild}}function rs(t){const e=Number(t.dataset.jshBoardControlOrder);return Number.isFinite(e)?e:Number.POSITIVE_INFINITY}function cn(t){return(t??"").replace(/\s+/g," ").trim()}function ln(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}const b="jira-swimlane-blocker-highlighter-status-summary",pe="jira-swimlane-blocker-highlighter-status-summary-style",ge=10;function ss(t=document){if(t.getElementById(pe))return;const e=t.createElement("style");e.id=pe,e.textContent=`
    #${b} {
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 0 !important;
      position: relative !important;
      vertical-align: middle !important;
      z-index: 20 !important;
    }

    #${b} .jsh-status-summary__control {
      display: inline-flex !important;
      position: relative !important;
    }

    #${b} .jsh-status-summary__button {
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

    #${b} .jsh-status-summary__button--finalized {
      background: #e3fcef !important;
      color: #006644 !important;
    }

    #${b} .jsh-status-summary__button:hover,
    #${b} .jsh-status-summary__button:focus {
      background: #cce0ff !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    #${b} .jsh-status-summary__button--finalized:hover,
    #${b} .jsh-status-summary__button--finalized:focus {
      background: #abf5d1 !important;
    }

    #${b} .jsh-status-summary__menu {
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

    #${b} .jsh-status-summary__item {
      border-radius: 4px !important;
      color: #172b4d !important;
      display: block !important;
      overflow-wrap: anywhere !important;
      padding: 7px 8px !important;
      text-decoration: none !important;
      white-space: normal !important;
    }

    #${b} .jsh-status-summary__item:hover,
    #${b} .jsh-status-summary__item:focus {
      background: #f4f5f7 !important;
      outline: none !important;
    }

    #${b} .jsh-status-summary__key {
      color: #0052cc !important;
      font-weight: 700 !important;
    }

    #${b} .jsh-status-summary__empty {
      color: #5e6c84 !important;
      padding: 8px !important;
      white-space: nowrap !important;
    }
  `,t.documentElement.append(e)}function he(t,e){const n=Zt(t);if(!on(t))return un(t),!1;ss(n);const s=is(n),i=cs(e);if(s.dataset.jshStatusSummarySignature===i)return Rt(n,s,ge),!0;const o=s.querySelector(".jsh-status-summary__button--changed")?.getAttribute("aria-expanded")==="true",a=s.querySelector(".jsh-status-summary__button--finalized")?.getAttribute("aria-expanded")==="true";return s.dataset.jshStatusSummarySignature=i,s.replaceChildren(),s.append(ye(n,"changed",e.changedIssues,o),ye(n,"finalized",e.finalizedIssues,a)),Rt(n,s,ge),!0}function un(t){an(t,b)}function is(t){const e=t.getElementById(b);if(e)return e;const n=t.createElement("span");return n.id=b,n}function ye(t,e,n,r){const s=t.createElement("span"),i=`${b}-${e}-menu`;return s.className="jsh-status-summary__control",s.append(os(t,e,n.length,i,r),ls(t,e,n,i,r)),s}function os(t,e,n,r,s){const i=t.createElement("button");return i.className=`jsh-status-summary__button jsh-status-summary__button--${e}`,i.type="button",i.textContent=e==="finalized"?`✓ ${n}`:String(n),i.setAttribute("aria-label",as(e,n)),i.setAttribute("aria-controls",r),i.setAttribute("aria-expanded",String(s)),i.addEventListener("click",o=>{o.preventDefault(),o.stopPropagation();const a=i.getAttribute("aria-expanded")!=="true",l=t.getElementById(r),c=i.closest(`#${b}`);for(const d of Array.from(c?.querySelectorAll(".jsh-status-summary__button")??[]))d!==i&&d.setAttribute("aria-expanded","false");for(const d of Array.from(c?.querySelectorAll(".jsh-status-summary__menu")??[]))d!==l&&d.toggleAttribute("hidden",!0);i.setAttribute("aria-expanded",String(a)),l&&l.toggleAttribute("hidden",!a)}),i}function as(t,e){return t==="finalized"?`Задачи, перешедшие в финальный статус за рабочие сутки: ${e}`:`Задачи с изменениями за рабочие сутки: ${e}`}function cs(t){return JSON.stringify({changedIssues:t.changedIssues.map(e=>({key:e.key,summary:e.summary,href:e.href,transitionFrom:e.transition?.from??"",transitionTo:e.transition?.to??"",assigneeFrom:e.assigneeTransition?.from??"",assigneeTo:e.assigneeTransition?.to??""})),finalizedIssues:t.finalizedIssues.map(e=>({key:e.key,summary:e.summary,href:e.href,transitionFrom:e.transition.from,transitionTo:e.transition.to}))})}function ls(t,e,n,r,s){const i=t.createElement("div");if(i.className=`jsh-status-summary__menu jsh-status-summary__menu--${e}`,i.id=r,i.setAttribute("role","menu"),i.toggleAttribute("hidden",!s),n.length===0){const o=t.createElement("div");return o.className="jsh-status-summary__empty",o.textContent=e==="finalized"?"Нет задач, перешедших в финальный статус":"Нет задач с изменениями",i.append(o),i}for(const o of n)i.append(us(t,o));return i}function us(t,e){const n=t.createElement("a"),r=t.createElement("span"),s=t.createElement("span"),i=t.createElement("span"),o=[];n.className="jsh-status-summary__item",n.href=e.href,n.setAttribute("role","menuitem"),r.className="jsh-status-summary__key",r.textContent=e.key,s.textContent=` - ${e.summary||e.key}`,n.append(r,s),e.transition&&o.push(`${e.transition.from} → ${e.transition.to}`);const a="assigneeTransition"in e?e.assigneeTransition:null;return a&&o.push(`Исполнитель: ${a.from} → ${a.to}`),o.length>0&&(i.textContent=` (${o.join("; ")})`,n.append(i)),n}const ds=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),fs=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(",");function ms(t,e){const n=new Map;for(const r of Array.from(t.querySelectorAll(ds)).filter(Es)){const s=P(r);!s||n.has(s)||n.set(s,{key:s,href:hs(r,s,e),summary:ys(r,s)})}return Array.from(n.values())}function ps(t,e,n,r,s=new Date){return{id:gs(s),boardId:t.boardId,boardName:t.name,jiraBaseUrl:e,createdAt:s.toISOString(),historyMonths:r,issues:n}}function gs(t){const e=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():Math.random().toString(36).slice(2,10);return`gantt-${t.getTime()}-${e}`}function hs(t,e,n){const r=bs(t,e),s=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(s)try{return new URL(s,n).toString()}catch{return s}return new URL(`/browse/${e}`,n).toString()}function ys(t,e){const n=t.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=be(n?.textContent,e);return r||be(t.getAttribute("title")||t.getAttribute("aria-label")||t.textContent,e)||e}function bs(t,e){for(const n of Array.from(t.querySelectorAll(fs)))if(P(n)===e)return n;return null}function be(t,e){return typeof t!="string"?"":t.replace(e,"").replace(/\s+/g," ").trim()}function Es(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}const v="jira-swimlane-blocker-highlighter-gantt-button",Ee="jira-swimlane-blocker-highlighter-gantt-button-style",Ss=20;function dn(t=document){if(t.getElementById(Ee))return;const e=t.createElement("style");e.id=Ee,e.textContent=`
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
  `,t.documentElement.append(e)}function Se(t,e,n,r){const s=Zt(t);if(!on(t))return fn(t),!1;dn(s);const o=_s(s),a=ks(s,o);return a.onclick=l=>{l.preventDefault(),l.stopPropagation(),As(s,e,n,r,a)},Rt(s,o,Ss),!0}function fn(t){an(t,v)}async function As(t,e,n,r,s){const i=ps(e,n,ms(t,n),r);s.disabled=!0;try{await chrome.runtime.sendMessage({type:"open-gantt",snapshot:i})}finally{s.disabled=!1}}function _s(t){const e=t.getElementById(v);if(e)return e;const n=t.createElement("span");return n.id=v,n}function ks(t,e){const n=e.querySelector(".jsh-gantt-button");if(n)return n;const r=t.createElement("button");return r.className="jsh-gantt-button",r.type="button",r.textContent="Gantt",r.setAttribute("aria-label","Open Gantt forecast report"),e.replaceChildren(r),r}const Ae=10,wt=255,mn=3;function pn(t){const e=[],n=[],r=new Set;for(const s of t.split(/\r?\n/)){const i=s.trim();if(!i)continue;const o=i.toLocaleLowerCase();if(r.has(o)){n.push(i);continue}r.add(o),e.push(i)}return{services:e,duplicates:n}}function gn(t,e){const{services:n,duplicates:r}=pn(e);if(n.length===0)return{drafts:[{service:null,summary:t}],duplicates:r,errors:[]};if(n.length>Ae)return{drafts:[],duplicates:r,errors:[`Можно указать не более ${Ae} уникальных сервисов.`]};const s=[],i=[];for(const o of n){const a=Ts(o,t);if(a===null){i.push(`Префикс сервиса «${o}» не помещается в summary Jira.`);continue}s.push({service:o,summary:a})}return{drafts:i.length>0?[]:s,duplicates:r,errors:i}}async function ws(t,e,n,r,s,i=mn){const o=e.map(()=>null);let a=0,l=0;return ut(s,a,l,e.length,o),await bn(e.length,i,async c=>{const d=await hn(t,e[c],n,r);o[c]=d,a+=1,d.status==="complete"&&(l+=1),ut(s,a,l,e.length,o)}),Is(o)}async function xs(t,e,n,r,s,i=mn){const o=[...e],a=e.flatMap((d,u)=>d.status==="created-incomplete"||d.status==="create-rejected"?[u]:[]);let l=0,c=0;return ut(s,l,c,a.length,o),await bn(a.length,i,async d=>{const u=a[d],f=o[u],g=await Cs(t,f,n,r);o[u]=g,l+=1,g.status==="complete"&&(c+=1),ut(s,l,c,a.length,o)}),o}function Ts(t,e){const n=`[${t}] `,r=Array.from(n);if(r.length+1>wt)return null;const s=Array.from(e);if(r.length+s.length<=wt)return`${n}${e}`;const i=wt-r.length-1;return`${n}${s.slice(0,i).join("")}…`}async function hn(t,e,n,r){const s=await n.createSubtask(t,e.summary);if(s.kind==="rejected")return{status:"create-rejected",service:e.service,summary:e.summary,message:s.message};if(s.kind==="unknown")return{status:"create-unknown",service:e.service,summary:e.summary,message:s.message};const i=await yn(t,s.key,n,r);return Object.keys(i).length>0?{status:"created-incomplete",service:e.service,summary:e.summary,issueKey:s.key,failures:i}:{status:"complete",service:e.service,summary:e.summary,issueKey:s.key}}async function Cs(t,e,n,r){if(e.status==="create-rejected")return hn(t,{service:e.service,summary:e.summary},n,r);if(e.status==="created-incomplete"){const s=await yn(t,e.issueKey,n,r,e.failures);return Object.keys(s).length>0?{...e,failures:s}:{status:"complete",service:e.service,summary:e.summary,issueKey:e.issueKey}}return e}async function yn(t,e,n,r,s){const i={};if(!s||s.copiedFields){const o=await n.updateCopiedFields(e,t);o.kind==="failed"&&(i.copiedFields=o.message)}if(r.copyAssignee&&(!s||s.assignee)){const o=await n.updateAssignee(e,t.assignee);o.kind==="failed"&&(i.assignee=o.message)}return i}async function bn(t,e,n){let r=0;const s=Math.min(t,Math.max(1,Math.floor(e))),i=Array.from({length:s},async()=>{for(;r<t;){const o=r;r+=1,await n(o)}});await Promise.all(i)}function ut(t,e,n,r,s){t?.({settled:e,successful:n,total:r,results:[...s]})}function Is(t){return t.map(e=>{if(!e)throw new Error("Batch worker finished without a result.");return e})}const p="jira-swimlane-blocker-highlighter-copy-to-subtask-dialog",_e=`${p}-title`,Ls=`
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

  #${p} .jsh-copy-to-subtask-dialog__assignee {
    align-items: center !important;
    display: flex !important;
    gap: 8px !important;
    margin-top: 14px !important;
  }

  #${p} .jsh-copy-to-subtask-dialog__copy-assignee {
    margin: 0 !important;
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
  #${p} input:disabled,
  #${p} textarea:disabled {
    cursor: not-allowed !important;
    opacity: 0.65 !important;
  }
`,jt=new WeakMap;function $s(t){const e=t.root.getElementById(p);if(e){e.querySelector(".jsh-copy-to-subtask-dialog__services")?.focus();return}const n=Ms(t.root,t.source);let r=!1;const s=(c=!1)=>{r&&!c||(t.root.removeEventListener("keydown",i),jt.delete(n.overlay),n.overlay.remove(),t.trigger.isConnected&&t.trigger.focus())},i=c=>{c.key==="Escape"&&s()},o=c=>{vs(n,c)},a=(c,d)=>{r=!1,Bs(n,t,c,s,async()=>{r=!0,Os(n,{settled:0,successful:0,total:Sn(c)});const u=await xs(t.source,c,t.api,d,o);a(u,d)})},l=async()=>{const c=gn(t.source.summary,n.textarea.value);if(c.errors.length>0){rt(n,t.source.summary);return}r=!0,n.textarea.disabled=!0,n.copyAssignee.disabled=!0,n.cancel.disabled=!0,n.submit.disabled=!0;const d={copyAssignee:n.copyAssignee.checked};try{const u=await ws(t.source,c.drafts,t.api,d,o);if(!n.overlay.isConnected)return;if(u.length===1&&u[0]?.status==="complete"){const f=u[0].issueKey;r=!1,s(),t.openImpl(new URL(`/browse/${encodeURIComponent(f)}`,t.jiraBaseUrl).toString(),"_blank","noopener,noreferrer");return}a(u,d)}catch(u){r=!1,n.textarea.disabled=!1,n.copyAssignee.disabled=!1,n.cancel.disabled=!1,n.validation.textContent=u instanceof Error?u.message:String(u),rt(n,t.source.summary)}};n.textarea.addEventListener("input",()=>rt(n,t.source.summary)),n.cancel.addEventListener("click",()=>s()),n.submit.addEventListener("click",c=>{c.preventDefault(),l()}),n.overlay.addEventListener("click",c=>{c.target===n.overlay&&s()}),t.root.addEventListener("keydown",i),jt.set(n.overlay,()=>s(!0)),t.root.body.append(n.overlay),rt(n,t.source.summary),n.textarea.focus()}function Rs(t){const e=t.getElementById(p);if(!e)return;const n=jt.get(e);n?n():e.remove()}function js(t){return t instanceof Element?!!t.closest(`#${p}`):!!t.parentElement?.closest(`#${p}`)}function Ms(t,e){const n=t.createElement("div");n.id=p,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby",_e);const r=t.createElement("div");r.className="jsh-copy-to-subtask-dialog__panel";const s=t.createElement("h2");s.id=_e,s.className="jsh-copy-to-subtask-dialog__title",s.textContent="Копировать в подзадачи";const i=t.createElement("label");i.className="jsh-copy-to-subtask-dialog__label",i.htmlFor=`${p}-services`,i.textContent="Сервисы — по одному на строку";const o=t.createElement("textarea");o.id=i.htmlFor,o.className="jsh-copy-to-subtask-dialog__services",o.placeholder="Оставьте пустым, чтобы создать одну обычную подзадачу";const a=t.createElement("div");a.className="jsh-copy-to-subtask-dialog__meta";const l=t.createElement("div");l.className="jsh-copy-to-subtask-dialog__duplicates";const c=t.createElement("div");c.className="jsh-copy-to-subtask-dialog__validation",c.setAttribute("role","alert");const d=t.createElement("label");d.className="jsh-copy-to-subtask-dialog__assignee";const u=t.createElement("input");u.type="checkbox",u.className="jsh-copy-to-subtask-dialog__copy-assignee",u.checked=!0;const f=t.createElement("span");f.textContent=e.assignee?`Копировать исполнителя: ${e.assignee.displayName}`:"Оставить подзадачи без исполнителя",d.append(u,f);const g=t.createElement("ul");g.className="jsh-copy-to-subtask-dialog__preview";const h=t.createElement("div");h.className="jsh-copy-to-subtask-dialog__footer";const y=t.createElement("button");y.type="button",y.className="jsh-copy-to-subtask-dialog__cancel",y.textContent="Отмена";const k=t.createElement("button");return k.type="button",k.className="jsh-copy-to-subtask-dialog__submit",h.append(y,k),r.append(s,i,o,a,l,c,d,g,h),n.append(r),{overlay:n,panel:r,title:s,textarea:o,copyAssignee:u,count:a,duplicates:l,validation:c,preview:g,cancel:y,submit:k}}function rt(t,e){const n=gn(e,t.textarea.value),r=pn(t.textarea.value),s=r.services.length||1;t.count.textContent=`Уникальных сервисов: ${r.services.length}`,t.duplicates.textContent=n.duplicates.length>0?`Дубли пропущены: ${n.duplicates.join(", ")}`:"",t.validation.textContent=n.errors.join(" "),t.submit.disabled=n.errors.length>0,t.submit.textContent=Ns(s),t.preview.replaceChildren(...n.drafts.map(i=>{const o=t.preview.ownerDocument.createElement("li");return o.className="jsh-copy-to-subtask-dialog__preview-item",o.textContent=i.summary,o}))}function Ns(t){const e=t%100,n=t%10,r=n===1&&e!==11?"подзадачу":n>=2&&n<=4&&(e<12||e>14)?"подзадачи":"подзадач";return`Создать ${t} ${r}`}function vs(t,e){let n=t.panel.querySelector(".jsh-copy-to-subtask-dialog__progress");n||(n=t.panel.ownerDocument.createElement("div"),n.className="jsh-copy-to-subtask-dialog__progress",n.setAttribute("role","status"),t.preview.insertAdjacentElement("afterend",n)),n.textContent=En(e)}function Os(t,e){const n=t.panel.ownerDocument.createElement("div");n.className="jsh-copy-to-subtask-dialog__progress",n.setAttribute("role","status"),n.textContent=En(e),t.panel.replaceChildren(t.title,n)}function En(t){return`Обработано ${t.settled} из ${t.total} · успешно ${t.successful}`}function Bs(t,e,n,r,s){const i=t.panel.ownerDocument,o=i.createElement("div");o.className="jsh-copy-to-subtask-dialog__results";for(const c of n)o.append(qs(i,e,c));const a=i.createElement("div");if(a.className="jsh-copy-to-subtask-dialog__footer",Sn(n)>0){const c=i.createElement("button");c.type="button",c.className="jsh-copy-to-subtask-dialog__retry",c.textContent="Повторить ошибки",c.addEventListener("click",()=>{s()}),a.append(c)}const l=i.createElement("button");l.type="button",l.className="jsh-copy-to-subtask-dialog__close",l.textContent="Закрыть",l.addEventListener("click",()=>r()),a.append(l),t.panel.replaceChildren(t.title,o,a)}function qs(t,e,n){const r=t.createElement("div");r.className="jsh-copy-to-subtask-dialog__result",r.dataset.status=n.status;const s=t.createElement("span");if(s.className="jsh-copy-to-subtask-dialog__result-service",s.textContent=n.service??e.source.key,r.append(s),"issueKey"in n){const a=t.createElement("a");a.href=new URL(`/browse/${encodeURIComponent(n.issueKey)}`,e.jiraBaseUrl).toString(),a.target="_blank",a.rel="noopener noreferrer",a.textContent=n.issueKey,r.append(a)}const i=t.createElement("div");i.className="jsh-copy-to-subtask-dialog__result-summary",i.textContent=n.summary;const o=t.createElement("div");if(o.className="jsh-copy-to-subtask-dialog__result-status",o.textContent=Ds(n),r.append(i,o),n.status==="created-incomplete")n.failures.copiedFields&&r.append(xt(t,`Не удалось скопировать поля: ${n.failures.copiedFields}`)),n.failures.assignee&&r.append(xt(t,`Не удалось скопировать исполнителя: ${n.failures.assignee}`));else if(n.status!=="complete"){const a=n.status==="create-unknown"?`${n.message} Результат неизвестен: повтор может создать дубль; проверьте подзадачи родителя.`:n.message;r.append(xt(t,a))}return r}function xt(t,e){const n=t.createElement("div");return n.className="jsh-copy-to-subtask-dialog__result-error",n.textContent=e,n}function Ds(t){switch(t.status){case"complete":return"Создано";case"created-incomplete":return"Создано, но не все данные перенесены";case"create-rejected":return"Не создано";case"create-unknown":return"Результат создания неизвестен"}}function Sn(t){return t.filter(e=>e.status==="created-incomplete"||e.status==="create-rejected").length}const Ps="Подзадача",Us="summary,description,labels,components,project,issuetype,assignee",Fs=3e4,Ks=(t,e)=>fetch(t,e);class An extends Error{}function Hs(t,e=Ks,n=Fs){return{loadSourceIssue:r=>zs(t,r,e),createSubtask:(r,s)=>Gs(t,r,s,e,n),updateCopiedFields:(r,s)=>Ys(t,r,s,e,n),updateAssignee:(r,s)=>Ws(t,r,s,e,n)}}async function zs(t,e,n){try{const r=new URL(`/rest/api/2/issue/${encodeURIComponent(e)}`,t);r.searchParams.set("fields",Us);const s=await n(r.toString(),{credentials:"same-origin",headers:{Accept:"application/json"}});return s.ok?Js(await s.json(),e):null}catch{return null}}async function Gs(t,e,n,r,s){try{const i=await Qt(r,new URL("/rest/api/2/issue",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:Vs(e,n)})},s);if(!i.ok){const l=await te(i);return i.status>=400&&i.status<500&&i.status!==408?{kind:"rejected",message:l}:{kind:"unknown",message:l}}const o=await i.json().catch(()=>null),a=L(o)&&typeof o.key=="string"?o.key:"";return a?{kind:"created",key:a}:{kind:"unknown",message:"Jira created the subtask but did not return its key."}}catch(i){return{kind:"unknown",message:Xt(i,s)}}}function Vs(t,e){const n={project:t.project.id?{id:t.project.id}:{key:t.project.key},parent:{key:t.key},issuetype:{name:Ps},summary:e};return"description"in t&&(n.description=t.description),n}async function Ys(t,e,n,r,s){const i={};if(n.labels&&(i.labels=n.labels),n.components&&n.components.length>0&&(i.components=n.components),Object.keys(i).length===0)return{kind:"updated"};try{const o=await Qt(r,new URL(`/rest/api/2/issue/${encodeURIComponent(e)}`,t).toString(),{method:"PUT",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:i})},s);return o.ok?{kind:"updated"}:{kind:"failed",message:await te(o)}}catch(o){return{kind:"failed",message:Xt(o,s)}}}async function Ws(t,e,n,r,s){try{const i=await Qt(r,new URL(`/rest/api/2/issue/${encodeURIComponent(e)}/assignee`,t).toString(),{method:"PUT",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({name:n?.name??null})},s);return i.ok?{kind:"updated"}:{kind:"failed",message:await te(i)}}catch(i){return{kind:"failed",message:Xt(i,s)}}}async function Qt(t,e,n,r){const s=new AbortController,i=window.setTimeout(()=>s.abort(),r);try{return await t(e,{...n,signal:s.signal})}catch(o){throw s.signal.aborted?new An:o}finally{window.clearTimeout(i)}}function Xt(t,e){return t instanceof An?`Jira request timed out after ${e} ms.`:t instanceof Error?t.message:String(t)}function Js(t,e){if(!L(t)||!L(t.fields))return null;const n=typeof t.key=="string"?t.key:e,r=t.fields,s=Zs(r.project),i=Qs(r.issuetype),o=typeof r.summary=="string"?r.summary:"";if(!s||!i||!o||!("assignee"in r))return null;const a=Xs(r.assignee);if(a===void 0)return null;const l={key:n,project:s,issueTypeName:i,summary:o,assignee:a};"description"in r&&(l.description=r.description);const c=ti(r.labels);c&&(l.labels=c);const d=ei(r.components);return d&&(l.components=d),l}function Zs(t){if(!L(t))return null;const e=typeof t.id=="string"?t.id:"",n=typeof t.key=="string"?t.key:"";return!e&&!n?null:{...e?{id:e}:{},...n?{key:n}:{}}}function Qs(t){return L(t)&&typeof t.name=="string"?t.name:""}function Xs(t){if(t===null)return null;if(!(!L(t)||typeof t.name!="string"||!t.name))return{name:t.name,displayName:typeof t.displayName=="string"&&t.displayName?t.displayName:t.name}}function ti(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):null}function ei(t){if(!Array.isArray(t))return null;const e=t.flatMap(n=>!L(n)||typeof n.id!="string"||!n.id?[]:[{id:n.id}]);return e.length>0?e:null}async function te(t){const e=`Jira request failed: ${t.status} ${t.statusText}`.trim(),n=await t.text().catch(()=>"");if(!n)return e;try{const r=JSON.parse(n),s=ni(r);return s.length>0?s.join(" "):n}catch{return n}}function ni(t){if(!L(t))return[];const e=Array.isArray(t.errorMessages)?t.errorMessages.filter(r=>typeof r=="string"):[],n=L(t.errors)?Object.entries(t.errors).flatMap(([r,s])=>typeof s=="string"?[`${r}: ${s}`]:[]):[];return[...e,...n]}function L(t){return typeof t=="object"&&t!==null}const _="jira-swimlane-blocker-highlighter-copy-to-subtask",ke="jira-swimlane-blocker-highlighter-copy-to-subtask-style",ri="SLR",si=new Set(["Задача","Ошибка","Техдолг"]),ii=/\/browse\/(SLR-\d+)\/?$/i,Mt="Копировать в подзадачи",oi="Загрузка…",ai="Не удалось обновить данные задачи",st="data-jsh-loading-issue-key",_n="data-jsh-error-issue-key",ci=(t,e)=>fetch(t,e),we=new WeakMap;function kn(t=document){if(t.getElementById(ke))return;const e=t.createElement("style");e.id=ke,e.textContent=`
    #${_} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 8px !important;
      margin-left: 8px !important;
      vertical-align: middle !important;
    }

    #${_} .jsh-copy-to-subtask__button {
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

    #${_} .jsh-copy-to-subtask__button:hover,
    #${_} .jsh-copy-to-subtask__button:focus {
      background: #ebecf0 !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    #${_} .jsh-copy-to-subtask__error {
      color: #bf2600 !important;
      font: 12px/1.3 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    }

    ${Ls}
  `,t.documentElement.append(e)}async function li(t,e,n={}){const r=wn(t),s=Ce(r);if(!s)return Nt(t),!1;const i=n.fetchImpl??ci,o=Hs(e,i,n.timeoutMs),a=await fi(e,s,i,o);if(!a||!Te(a))return Nt(t),!1;kn(r);const l=pi(r),c=gi(r,l),d=n.openImpl??r.defaultView?.open.bind(r.defaultView)??window.open.bind(window),u=c.getAttribute(st);u&&u!==s&&(c.disabled=!1,c.removeAttribute(st)),c.disabled||(c.textContent=Mt);const f=l.querySelector(".jsh-copy-to-subtask__error");return f&&f.getAttribute(_n)!==s&&f.remove(),c.onclick=async g=>{if(g.preventDefault(),g.stopPropagation(),c.disabled)return;ui(l),c.disabled=!0,c.textContent=oi,c.setAttribute(st,s);const h=await o.loadSourceIssue(s);if(!(Ce(r)!==s||!c.isConnected||c.closest(`#${_}`)!==l)){if(c.disabled=!1,c.textContent=Mt,c.removeAttribute(st),!h||h.key!==s||!Te(h)){di(r,l,s);return}$s({root:r,source:h,jiraBaseUrl:e,api:o,openImpl:d,trigger:c})}},hi(r,l),!0}function ui(t){t.querySelector(".jsh-copy-to-subtask__error")?.remove()}function di(t,e,n){const r=t.createElement("span");r.className="jsh-copy-to-subtask__error",r.setAttribute("role","alert"),r.setAttribute(_n,n),r.textContent=ai,e.append(r)}function Nt(t){const e=wn(t);Rs(e),e.getElementById(_)?.remove()}function xe(t){return js(t)?!0:t instanceof Element?!!t.closest(`#${_}`):!!t.parentElement?.closest(`#${_}`)}function fi(t,e,n,r){const s=`${mi(t)}|${e}`,i=we.get(n);if(i?.cacheKey===s)return i.request;const o=r.loadSourceIssue(e);return we.set(n,{cacheKey:s,request:o}),o}function mi(t){try{return new URL(t).origin}catch{return t}}function Te(t){return t.project.key===ri&&si.has(t.issueTypeName)}function Ce(t){const e=t.defaultView?.location.href??window.location.href;try{return new URL(e).pathname.match(ii)?.[1]?.toUpperCase()??null}catch{return null}}function pi(t){const e=t.getElementById(_);if(e)return e;const n=t.createElement("span");return n.id=_,n}function gi(t,e){const n=e.querySelector(".jsh-copy-to-subtask__button");if(n)return n;const r=t.createElement("button");return r.className="jsh-copy-to-subtask__button",r.type="button",r.textContent=Mt,r.setAttribute("aria-label","Создать одну или несколько подзадач из этой задачи"),e.append(r),r}function hi(t,e){const n=yi(t);if(n){e.parentElement!==n&&n.append(e);return}const r=t.querySelector("#summary-val, h1");r?.parentElement&&e.parentElement!==r.parentElement&&r.insertAdjacentElement("afterend",e)}function yi(t){return t.querySelector(["#opsbar-opsbar-admin","#opsbar-opsbar-transitions","#opsbar-jira\\.issue\\.tools",".aui-toolbar2-primary",".command-bar",".issue-header-actions"].join(","))}function wn(t){return t instanceof Document?t:t.ownerDocument??document}const et="data-jsh-parent-link",O="jira-swimlane-blocker-highlighter__parent-link",Ie="jira-swimlane-blocker-highlighter-parent-link-style",xn="data-jsh-parent-link-created",Tn="data-jsh-parent-link-original-href",Cn="data-jsh-parent-link-original-title",In="data-jsh-parent-link-original-aria-label",Ln="data-jsh-parent-link-original-target",$n="data-jsh-parent-link-original-rel",Rn="__jsh_missing__",bi=".ghx-parent-group[data-issue-key]",Ei=".ghx-parent-stub",jn=".ghx-key",Si=".ghx-subtask-group",Ai=".ghx-parent-group",Le=".js-detailview",_i=/\b[A-Z][A-Z0-9]+-\d+\b/,$e=new WeakSet;function Mn(t=document){if(t.getElementById(Ie))return;const e=t.createElement("style");e.id=Ie,e.textContent=`
    .${O} {
      color: #0052cc !important;
      cursor: pointer !important;
      text-decoration: none !important;
    }

    .${O}:hover,
    .${O}:focus {
      text-decoration: underline !important;
    }

    .${O} .ghx-key {
      color: inherit !important;
      cursor: pointer !important;
    }
  `,t.documentElement.append(e)}function ki(t,e){Mn(Oi(t));let n=0,r=0;for(const s of Array.from(t.querySelectorAll(bi))){if(!Bi(s))continue;const i=J(s.getAttribute("data-issue-key"));if(!i)continue;const o=Li(s,i);o&&(n+=1,$i(o,i,vi(i,e))&&(r+=1))}return{scanned:n,linked:r}}function wi(t){for(const e of Array.from(t.querySelectorAll(`a[${et}]`))){if(e.getAttribute(xn)==="true"){ji(e);continue}Mi(e)}}function xi(t=document){$e.has(t)||($e.add(t),t.addEventListener("click",Ti,!0))}function Ti(t){if(t.defaultPrevented||t.button!==0||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey)return;const e=t.target;if(!(e instanceof Element))return;const n=e.closest(`a[${et}="true"]`);if(!n)return;const r=n.closest(Ai),s=J(r?.getAttribute("data-issue-key")??null)??J(n.querySelector(jn)?.textContent??n.textContent);if(!s)return;const i=Ci(n,r,s);i&&(t.preventDefault(),t.stopPropagation(),Ii(i))}function Ci(t,e,n){const r=t.closest(Le);if(r&&J(r.getAttribute("data-issue-key"))===n)return r;const s=`${Le}[data-issue-key="${n}"], .ghx-issue[data-issue-key="${n}"]`,i=e?.querySelector(s);return i||(t.ownerDocument??document).querySelector(s)}function Ii(t){t.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))}function Li(t,e){const n=t.querySelector(Ei);if(!n)return null;for(const r of Array.from(n.querySelectorAll(jn))){if(r.closest(Si))continue;if(J(Ni(r))===e)return r}return null}function $i(t,e,n){const r=t instanceof HTMLAnchorElement?t:t.closest("a");if(r instanceof HTMLAnchorElement)return Ri(r,e,n),!0;const i=(t.ownerDocument??document).createElement("a");return w(i,et,"true"),w(i,xn,"true"),Nn(i,e,n),t.replaceWith(i),i.append(t),!0}function Ri(t,e,n){z(t,"href",Tn),z(t,"title",Cn),z(t,"aria-label",In),z(t,"target",Ln),z(t,"rel",$n),w(t,et,"true"),Nn(t,e,n)}function Nn(t,e,n){t.classList.contains(O)||t.classList.add(O),w(t,"href",n),w(t,"target","_blank"),w(t,"rel","noopener noreferrer"),w(t,"title",`Открыть родительскую задачу ${e}`),w(t,"aria-label",`Открыть родительскую задачу ${e}`)}function ji(t){const e=t.parentNode;if(e){for(;t.firstChild;)e.insertBefore(t.firstChild,t);t.remove()}}function Mi(t){t.classList.remove(O),G(t,"href",Tn),G(t,"title",Cn),G(t,"aria-label",In),G(t,"target",Ln),G(t,"rel",$n),vt(t,et)}function z(t,e,n){t.hasAttribute(n)||w(t,n,t.hasAttribute(e)?t.getAttribute(e)??"":Rn)}function G(t,e,n){if(!t.hasAttribute(n))return;const r=t.getAttribute(n);r===Rn?vt(t,e):w(t,e,r??""),vt(t,n)}function Ni(t){const e=t instanceof HTMLAnchorElement?t.href:"";return[t.getAttribute("data-issue-key"),e,t.textContent].filter(Boolean).join(" ")}function J(t){return t?.trim().match(_i)?.[0]??null}function vi(t,e){return new URL(`/browse/${t}`,e).toString()}function Oi(t){return t instanceof Document?t:t.ownerDocument??document}function Bi(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function w(t,e,n){t.getAttribute(e)!==n&&t.setAttribute(e,n)}function vt(t,e){t.hasAttribute(e)&&t.removeAttribute(e)}const qi=6e4,Di=[".ghx-swimlane","[data-swimlane-id]","[data-testid*='swimlane']","[class*='swimlane']"].join(","),Pi=".ghx-swimlane-header, [data-testid*='swimlane-header'], header",vn=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Ui=/\b([A-Z][A-Z0-9]+-\d+)\b/,Fi=/\/browse\/([A-Z][A-Z0-9]+-\d+)(?:[/?#]|$)/,Ki=(t,e)=>fetch(t,e),Ot=new WeakMap,Bt=new WeakMap;function On(t){if(!t)return null;const e=Array.from(t.querySelectorAll(Pi)).find(n=>!Hi(n,t));if(!e)return null;for(const n of[t,e,...Array.from(e.querySelectorAll("[data-issue-key]"))]){const r=Tt(n.getAttribute("data-issue-key"));if(r)return r}for(const n of Array.from(e.querySelectorAll(".ghx-key")))for(const r of[n.getAttribute("data-issue-key"),n.getAttribute("title"),n.getAttribute("aria-label"),n.textContent]){const s=Tt(r);if(s)return s}for(const n of Array.from(e.querySelectorAll("a[href]"))){const r=n.getAttribute("href")?.match(Fi);if(r?.[1])return r[1]}return Tt(e.textContent)}function Hi(t,e){let n=t.parentElement;for(;n&&n!==e;){if(n.matches(vn))return!0;n=n.parentElement}return!1}function zi(t,e,n=Ki){const r=Gi(t);if(r.length===0)return Promise.resolve([]);const s=new Map,i=[],o=[];for(const a of r){const l=Ji(e,a,n);if(l){s.set(a,l);continue}const c=Wi(e,a,n);if(c){o.push(c);continue}i.push(a)}return i.length>0&&o.push(...Vi(i,e,n)),Promise.all(o).then(a=>{const l=new Map(a.map(c=>[c.key,c.labels]));return r.map(c=>({key:c,labels:s.get(c)??l.get(c)??[]}))})}function Gi(t){const e=new Set;for(const n of Array.from(t.querySelectorAll(Di))){if(!to(n)||!n.querySelector(vn))continue;const r=On(n);r&&e.add(r)}return Array.from(e)}function Vi(t,e,n){let r=Bt.get(n);r||(r=new Map,Bt.set(n,r));const s=Yi(t,e,n);return t.map(i=>{const o=s.then(a=>{const l=a.issues.find(c=>c.key===i)??{key:i,labels:[]};return a.cacheable&&Zi(e,l.key,l.labels,n),l}).finally(()=>{const a=Z(e,i);r?.get(a)===o&&r.delete(a)});return r.set(Z(e,i),o),o})}async function Yi(t,e,n){const r=()=>t.map(s=>({key:s,labels:[]}));try{const s=await n(new URL("/rest/api/2/search",e).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${t.map(Xi).join(",")})`,fields:["labels"],maxResults:t.length})});if(!s.ok)return{issues:r(),cacheable:!1};const i=await s.json();if(!qt(i)||!Array.isArray(i.issues))return{issues:r(),cacheable:!1};const o=new Map;for(const a of i.issues)!qt(a)||typeof a.key!="string"||!t.includes(a.key)||o.set(a.key,Qi(a.fields));return{issues:t.map(a=>({key:a,labels:o.get(a)??[]})),cacheable:!0}}catch{return{issues:r(),cacheable:!1}}}function Wi(t,e,n){return Bt.get(n)?.get(Z(t,e))}function Ji(t,e,n){const r=Ot.get(n),s=Z(t,e),i=r?.get(s);if(i){if(i.expiresAt<=Date.now()){r?.delete(s);return}return[...i.labels]}}function Zi(t,e,n,r){let s=Ot.get(r);s||(s=new Map,Ot.set(r,s)),s.set(Z(t,e),{labels:[...n],expiresAt:Date.now()+qi})}function Z(t,e){try{return`${new URL(t).origin}|${e}`}catch{return`${t.replace(/\/+$/,"")}|${e}`}}function Qi(t){return!qt(t)||!Array.isArray(t.labels)?[]:t.labels.filter(e=>typeof e=="string")}function Tt(t){return t?.match(Ui)?.[1]??null}function Xi(t){return`"${t.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`}function to(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function qt(t){return typeof t=="object"&&t!==null}const C="jira-swimlane-blocker-highlighter__title",I="jira-swimlane-int1c-highlighter__title",Re="jira-swimlane-blocker-highlighter-style",eo=[".ghx-swimlane","[data-swimlane-id]","[data-testid*='swimlane']","[class*='swimlane']"],Bn=[".ghx-swimlane-header .ghx-swimlane-name",".ghx-swimlane-header .ghx-name",".ghx-swimlane-name","[data-testid*='swimlane'] h1","[data-testid*='swimlane'] h2","[data-testid*='swimlane'] h3","header h1","header h2","header h3"],no=Bn.join(","),ro=[...Bn,".ghx-swimlane-header .ghx-heading"].join(","),qn=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),so=[".ghx-flagged",".ghx-issue-flagged",".ghx-card-flagged","[data-flagged='true']","[data-impediment='true']"].join(","),io=[".ghx-flag",".ghx-flagged",".aui-iconfont-flag",".aui-icon-flag",".aui-iconfont-warning","[data-testid*='flag']","[data-testid*='impediment']","[title*='Flagged' i]","[title*='Impediment' i]","[aria-label*='Flagged' i]","[aria-label*='Impediment' i]","[data-tooltip*='Flagged' i]","[data-tooltip*='Impediment' i]","[data-original-title*='Flagged' i]","[data-original-title*='Impediment' i]"].join(","),oo=["flagged","impediment","blocked","blocker","флаг","заблок","блокер"],ao=new Set(["danny","d1ce","tribute","stub1c"]);function co(t=document){if(t.getElementById(Re))return;const e=t.createElement("style");e.id=Re,e.textContent=`
    .${C},
    .${I} {
      border-radius: 4px !important;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
      color: inherit !important;
      padding: 2px 6px !important;
      transition: background-color 120ms ease-in-out;
    }

    .${C} {
      background: var(--jira-swimlane-blocker-highlight, #ffd6d9) !important;
    }

    .${I} {
      background: var(--jira-swimlane-int1c-highlight, #d9eaff) !important;
    }

    .${C}.${I} {
      background: var(--jira-swimlane-blocker-highlight, #ffd6d9) !important;
      box-shadow: inset 0 -4px 0 var(--jira-swimlane-int1c-highlight, #d9eaff) !important;
      padding-bottom: 6px !important;
    }
  `,t.documentElement.append(e)}function lo(t,e){const n=Dn(t),r=new Set;let s=0;for(const i of n){const o=mo(i),a=Un(i);!o.shouldHighlight||!a||(r.add(a),Ao(a,e),s+=1)}for(const i of Array.from(t.querySelectorAll(`.${C}`)))r.has(i)||Fn(i);return{scanned:n.length,highlighted:s}}function uo(t,e,n,r=[],s=[]){const i=Dn(t),o=new Map(e.map(u=>[u.key,u.labels])),a=new Map(r.map(u=>[u.key,u.names])),l=new Set(s.map(je).filter(u=>u.length>0)),c=new Set;let d=0;for(const u of i){const f=Un(u);if(!f||l.has(je(ho(u,f))))continue;const g=On(u);!(g&&o.get(g)?.includes("int1c"))&&!go(u,a)||(c.add(f),_o(f,n),d+=1)}for(const u of Array.from(t.querySelectorAll(`.${I}`)))c.has(u)||Kn(u);return{scanned:i.length,highlighted:d}}function fo(t){const e=`.${C}, .${I}`;for(const n of Array.from(t.querySelectorAll(e)))Fn(n),Kn(n)}function mo(t){if(!t)return{visibleIssueCount:0,flaggedIssueCount:0,shouldHighlight:!1};const e=Pn(t),n=e.filter(po).length;return{visibleIssueCount:e.length,flaggedIssueCount:n,shouldHighlight:e.length>0&&n===e.length}}function po(t){return bo(t,so)||Eo(t,io)?!0:Array.from(t.querySelectorAll("[title], [aria-label], [data-tooltip], [data-original-title]")).some(e=>So(e))}function Dn(t){for(const e of eo){const n=Array.from(t.querySelectorAll(e)).filter(r=>r.querySelector(qn));if(n.length>0)return n}return[]}function go(t,e){return Pn(t).some(n=>{const r=P(n);return!!(r&&e.get(r)?.some(s=>ao.has(s.toLowerCase())))})}function Pn(t){return Array.from(t.querySelectorAll(qn)).filter(yo)}function je(t){return t.trim().toLowerCase()}function ho(t,e){const n=t.querySelector(no)?.textContent;return n||(e.innerText.split(/\r?\n/).map(s=>s.trim()).find(s=>s.length>0)??e.textContent??"")}function Un(t){const e=t.querySelector(ro);return e||(t.querySelector(".ghx-swimlane-header, header")??null)}function yo(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function bo(t,e){try{return t.matches(e)}catch{return!1}}function Eo(t,e){try{return t.querySelector(e)}catch{return null}}function So(t){const e=[t.getAttribute("title"),t.getAttribute("aria-label"),t.getAttribute("data-tooltip"),t.getAttribute("data-original-title")].filter(Boolean).join(" ").toLowerCase();return oo.some(n=>e.includes(n))}function Ao(t,e){t.classList.contains(C)||t.classList.add(C),t.style.getPropertyValue("--jira-swimlane-blocker-highlight")!==e&&t.style.setProperty("--jira-swimlane-blocker-highlight",e)}function _o(t,e){t.classList.contains(I)||t.classList.add(I),t.style.getPropertyValue("--jira-swimlane-int1c-highlight")!==e&&t.style.setProperty("--jira-swimlane-int1c-highlight",e)}function Fn(t){t.classList.contains(C)&&t.classList.remove(C),t.style.getPropertyValue("--jira-swimlane-blocker-highlight")&&t.style.removeProperty("--jira-swimlane-blocker-highlight")}function Kn(t){t.classList.contains(I)&&t.classList.remove(I),t.style.getPropertyValue("--jira-swimlane-int1c-highlight")&&t.style.removeProperty("--jira-swimlane-int1c-highlight")}const dt="jira-swimlane-blocker-highlighter__completed-todo-item",ft="jira-swimlane-blocker-highlighter__completed-todo",Me="jira-swimlane-blocker-highlighter-todo-visibility-style",ko=".ghx-issue .ghx-extra-field-row",wo=".ghx-extra-field",xo=".ghx-extra-field-content",Hn="svg.checked",zn="svg.unchecked";function To(t=document){if(t.getElementById(Me))return;const e=t.createElement("style");e.id=Me,e.textContent=`
    .${ft},
    .${dt} {
      display: none !important;
    }
  `,t.documentElement.append(e)}function Co(t){const e=Array.from(t.querySelectorAll(ko));let n=0;for(const r of e){const s=r.querySelector(wo),i=!!s?.querySelector(Hn),o=!!s?.querySelector(zn),a=!!s?.querySelector("svg")&&Ro(s?.textContent)==="EMPTY",c=Lo(s).map($o).filter(f=>f!==null),d=c.filter(f=>f==="open").length,u=a||(c.length>0?d===0:i&&!o);mt(r,ft,u),u&&(n+=1)}return{scanned:e.length,hidden:n}}function Io(t){for(const e of Array.from(t.querySelectorAll(`.${ft}`)))mt(e,ft,!1);for(const e of Array.from(t.querySelectorAll(`.${dt}`)))mt(e,dt,!1)}function Lo(t){const e=t?.querySelector(xo);return e?Array.from(e.children).filter(n=>n instanceof HTMLElement&&n.tagName==="DIV"):[]}function $o(t){const e=!!t.querySelector(Hn),n=!!t.querySelector(zn),r=e||n;return mt(t,dt,r&&e&&!n),r?n?"open":"closed":null}function mt(t,e,n){t.classList.contains(e)!==n&&t.classList.toggle(e,n)}function Ro(t){return(t??"").replace(/\s+/g," ").trim().toUpperCase()}const S="data-jsh-issue-components",x="data-jsh-issue-components-tooltip",Ne="jira-swimlane-blocker-highlighter-issue-components-style",jo=6e4,Ct=[".ghx-issue","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Mo="[data-issue-key], [data-issue-id]",No=".ghx-extra-fields, .ghx-issue-content",vo=(t,e)=>fetch(t,e),Q=new WeakSet,Dt=new WeakMap,Pt=new WeakMap;function Oo(t,e,n=vo){const r=Array.from(new Set(Gn(t).filter(Vo).flatMap(a=>P(a)??[])));if(r.length===0)return Promise.resolve([]);const s=new Map,i=[],o=[];for(const a of r){const l=Ko(e,a,n);if(l){s.set(a,l);continue}const c=Fo(e,a,n);if(c){o.push(c);continue}i.push(a)}return i.length===0&&o.length===0?Promise.resolve(r.map(a=>({key:a,names:s.get(a)??[]}))):(i.length>0&&o.push(...Uo(i,e,n)),Promise.all(o).then(a=>{const l=new Map(a.map(c=>[c.key,c.names]));return r.map(c=>({key:c,names:s.get(c)??l.get(c)??[]}))}))}function Bo(t=document){if(t.getElementById(Ne))return;const e=t.createElement("style");e.id=Ne,e.textContent=`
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

    [${S}][${x}] {
      position: relative !important;
    }

    [${x}]:hover:not(:has(> *:hover))::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${x}) !important;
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
  `,t.documentElement.append(e)}function qo(t,e){const n=new Map(e.map(r=>[r.key,r.names]));for(const r of Gn(t)){const s=P(r),i=s?n.get(s)??[]:[];Yo(r,i)}}function Do(t){const e=`[${S}], [${x}]`;for(const n of Array.from(t.querySelectorAll(e)))Q.add(n),n.removeAttribute(S),n.removeAttribute(x)}function ve(t){if(t instanceof Element)return Q.has(t)||!!t.closest(`[${S}]`);const e=t.parentElement;return!!(e&&(Q.has(e)||e.closest(`[${S}]`)))}function Gn(t){const e=Array.from(t.querySelectorAll(Ct)),n=new Set(e),r=Array.from(t.querySelectorAll(Mo)).filter(s=>!n.has(s)&&!s.closest(Ct)&&!s.querySelector(Ct));return[...e,...r]}async function Po(t,e,n){const r=()=>t.map(s=>({key:s,names:[]}));try{const s=await n(new URL("/rest/api/2/search",e).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${t.map(a=>`"${a}"`).join(",")})`,fields:["components"],maxResults:t.length})});if(!s.ok)return{issues:r(),cacheable:!1};const i=await s.json();if(!pt(i)||!Array.isArray(i.issues))return{issues:r(),cacheable:!1};const o=new Map;for(const a of i.issues)!pt(a)||typeof a.key!="string"||!t.includes(a.key)||o.set(a.key,Go(a.fields));return{issues:t.map(a=>({key:a,names:o.get(a)??[]})),cacheable:!0}}catch{return{issues:r(),cacheable:!1}}}function Uo(t,e,n){let r=Pt.get(n);r||(r=new Map,Pt.set(n,r));const s=Po(t,e,n);return t.map(o=>{const a=s.then(l=>{const c=l.issues.find(d=>d.key===o)??{key:o,names:[]};return l.cacheable&&Ho(e,c.key,c.names,n),c}).finally(()=>{const l=X(e,o);r.get(l)===a&&r.delete(l)});return r.set(X(e,o),a),a})}function Fo(t,e,n){const r=Pt.get(n);if(r)return r.get(X(t,e))}function Ko(t,e,n){const r=Dt.get(n),s=X(t,e),i=r?.get(s);if(i){if(i.expiresAt<=Date.now()){r?.delete(s);return}return[...i.names]}}function Ho(t,e,n,r){let s=Dt.get(r);s||(s=new Map,Dt.set(r,s)),s.set(X(t,e),{names:[...n],expiresAt:Date.now()+jo})}function X(t,e){return`${zo(t)}|${e}`}function zo(t){try{return new URL(t).origin}catch{return t.replace(/\/+$/,"")}}function Go(t){return!pt(t)||!Array.isArray(t.components)?[]:t.components.flatMap(e=>{if(!pt(e)||typeof e.name!="string")return[];const n=e.name.trim();return n?[n]:[]})}function Vo(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function pt(t){return typeof t=="object"&&t!==null}function Yo(t,e){const n=t.querySelector(No)??t;for(const s of Wo(t))(s!==n||e.length===0)&&(Q.add(s),s.removeAttribute(S),s.removeAttribute(x));if(e.length===0)return;const r=e.join(", ");Q.add(n),n.getAttribute(S)!==r&&n.setAttribute(S,r),n.getAttribute(x)!==r&&n.setAttribute(x,r)}function Wo(t){const e=`[${S}], [${x}]`,n=Array.from(t.querySelectorAll(e));return t.hasAttribute(S)||t.hasAttribute(x)?[t,...n]:n}const Jo="SLR",Zo="Flagged",Oe="Impediment",Qo=5e3,Xo=/^\/browse\/(SLR-\d+)\/?$/,ta=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),ea=(t,e)=>fetch(t,e),Be=new WeakMap,qe=new WeakMap,Ut=new WeakMap,V=new Map;function na(t,e={}){const n=e.includeIssuePage??!0,r=e.includeBoardCards??!1,s=new Map;if(n){const i=e.locationHref??globalThis.location?.href??"",o=pa(i),a=o?ya(t,o,i):null;o&&a&&s.set(o,{key:o,shouldBeFlagged:a==="open",source:"issue-page"});for(const l of Ea(t))s.set(l.key,l)}if(r)for(const i of Array.from(t.querySelectorAll(ta))){if(!Ia(i))continue;const o=tt(P(i)),a=o?Vn(i):null;if(!o||!a)continue;const l=s.get(o);s.set(o,{key:o,shouldBeFlagged:a==="open"||!!l?.shouldBeFlagged,source:l?.source??"board-card"})}return Array.from(s.values())}function Vn(t){for(const e of Array.from(t.querySelectorAll("label[for]"))){if(!Et(e))continue;const n=e.getAttribute("for"),r=n?t.querySelector(`#${St(`${n}-val`)}`):null,s=r?Ht(r):null;if(s)return s}for(const e of Array.from(t.querySelectorAll(".ghx-extra-field-row"))){if(!zt(e)||!Jn(e))continue;const n=e.querySelector(".ghx-extra-field-content, .ghx-extra-field")??e,r=Ht(n);if(r)return r}return null}function ra(t){if(!(t instanceof Element))return!1;const e=t.closest(".ghx-extra-field-row");return e&&Jn(e)?!0:Aa(t)}async function De(t,e,n={}){const r=na(t,n),s=r.length;if(r.length===0)return{discovered:s,updated:0,skipped:0};const i=n.fetchImpl??ea,o=await sa(e,i);if(!o)return{discovered:s,updated:0,skipped:s};const a=await ia(e,r.map(d=>d.key),o,i);let l=0,c=0;for(const d of r){const u=a.get(d.key),f=ua(e,d.key);if(u===void 0||u===d.shouldBeFlagged&&!f){c+=1;continue}await fa(e,d.key,o,d.shouldBeFlagged,i)?l+=1:c+=1}return{discovered:s,updated:l,skipped:c}}function sa(t,e){const n=nt(t);let r=Be.get(e);r||(r=new Map,Be.set(e,r));const s=r.get(n);if(s)return s;const i=ca(t,e).then(o=>(o===null&&r.delete(n),o));return r.set(n,i),i}async function ia(t,e,n,r){const s=Array.from(new Set(e)).sort(),i=new Map,o=[];for(const l of s){const c=aa(t,l,n,r);c===void 0?o.push(l):i.set(l,c)}if(o.length===0)return i;const a=await oa(t,o,n,r);for(const[l,c]of a)i.set(l,c),Yn(t,l,n,c,r);return i}function oa(t,e,n,r){const s=Array.from(new Set(e)).sort(),i=`${nt(t)}|${n}|${s.join(",")}`;let o=qe.get(r);o||(o=new Map,qe.set(r,o));const a=o.get(i);if(a)return a;const l=la(t,s,n,r).finally(()=>{o.get(i)===l&&o.delete(i)});return o.set(i,l),l}function aa(t,e,n,r){const s=Ut.get(r),i=Wn(t,e,n),o=s?.get(i);if(o){if(o.expiresAt<=Date.now()){s?.delete(i);return}return o.value}}function Yn(t,e,n,r,s){let i=Ut.get(s);i||(i=new Map,Ut.set(s,i)),i.set(Wn(t,e,n),{value:r,expiresAt:Date.now()+Qo})}function Wn(t,e,n){return`${nt(t)}|${n}|${e}`}async function ca(t,e){try{const n=await e(new URL("/rest/api/2/field",t).toString(),{credentials:"same-origin",headers:{Accept:"application/json"}});if(!n.ok)return null;const r=await n.json();return Array.isArray(r)?r.find(i=>K(i)&&typeof i.id=="string"&&i.name===Zo)?.id??null:null}catch{return null}}async function la(t,e,n,r){try{const s=await r(new URL("/rest/api/2/search",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${e.map(a=>`"${a}"`).join(",")})`,fields:[n],maxResults:e.length})});if(!s.ok)return new Map;const i=await s.json(),o=new Map;if(!K(i)||!Array.isArray(i.issues))return o;for(const a of i.issues)!K(a)||typeof a.key!="string"||!e.includes(a.key)||!K(a.fields)||o.set(a.key,da(a.fields[n]));return o}catch{return new Map}}function ua(t,e){return V.has(`${nt(t)}|${e}`)}function da(t){return typeof t=="string"?t===Oe:Array.isArray(t)?t.some(e=>K(e)&&e.value===Oe):!1}async function fa(t,e,n,r,s){const i=`${nt(t)}|${e}`;for(;;){const a=V.get(i);if(!a)break;if(a.shouldBeFlagged===r&&a.queuedShouldBeFlagged===void 0)return await a.promise.catch(()=>!1),!1;if(a.queuedShouldBeFlagged=r,await a.promise.catch(()=>!1),a.queuedShouldBeFlagged!==r||a.shouldBeFlagged===r)return!1}const o=ma(t,e,r,s).then(a=>(a&&Yn(t,e,n,r,s),a)).finally(()=>{V.get(i)?.promise===o&&V.delete(i)});return V.set(i,{shouldBeFlagged:r,promise:o}),o}async function ma(t,e,n,r){try{return(await r(new URL("/rest/greenhopper/1.0/xboard/issue/flag/flag.json",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json, text/javascript, */*; q=0.01","Content-Type":"application/json","X-Requested-With":"XMLHttpRequest"},body:JSON.stringify({issueKeys:[e],flag:n})})).ok}catch{return!1}}function nt(t){try{return new URL(t).origin}catch{return t.replace(/\/+$/,"")}}function pa(t){const e=t??globalThis.location?.href??"";try{const n=new URL(e);return tt(n.pathname.match(Xo)?.[1]??n.searchParams.get("selectedIssue"))}catch{return tt(e.match(/\/browse\/(SLR-\d+)\/?$/)?.[1]??ha(e))}}function ga(t){try{return new URL(t).searchParams.has("selectedIssue")}catch{return/[?&]selectedIssue=/i.test(t)}}function ha(t){const e=t.match(/[?&]selectedIssue=([^&#]+)/i)?.[1];if(!e)return null;try{return decodeURIComponent(e.replace(/\+/g," "))}catch{return e}}function tt(t){const e=t?.toUpperCase()??"";return new RegExp(`^${Jo}-\\d+$`).test(e)?e:null}function Et(t){const e=F(t.textContent),n=F(t.closest("[title]")?.getAttribute("title"));return e==="Block list"||n==="Block list"}function Jn(t){if(F(t.getAttribute("title"))==="Block list")return!0;const e=".ghx-extra-field-name, .ghx-extra-field-label, .ghx-label, .name, strong, label";for(const n of Array.from(t.querySelectorAll(e))){if(_a(t,n))continue;const r=F(n.textContent),s=F(n.getAttribute("title"));if(r==="Block list"||s==="Block list")return!0}return!1}function ya(t,e,n){return ga(n)?ba(t,e):Vn(t)}function ba(t,e){for(const n of Array.from(t.querySelectorAll("label[for]"))){if(!Et(n))continue;const r=n.getAttribute("for"),s=r?t.querySelector(`#${St(`${r}-val`)}`):null,i=s?Ft(s,e):null;if(i)return i}return null}function Ea(t){const e=new Map;for(const n of Array.from(t.querySelectorAll(".o-checklist[data-checklist][data-checklist-context]"))){if(n.closest(".ghx-issue")||!zt(n)||!Sa(n))continue;const r=Kt(n),s=r?Ft(n,r):null;!r||!s||e.set(r,{key:r,shouldBeFlagged:s==="open",source:"issue-page"})}for(const n of Array.from(t.querySelectorAll("label[for]"))){if(!Et(n))continue;const r=n.getAttribute("for"),s=r?t.querySelector(`#${St(`${r}-val`)}`):null;if(!s||s.closest(".ghx-issue")||!zt(s))continue;const i=Kt(s),o=i?Ft(s,i):null;!i||!o||e.set(i,{key:i,shouldBeFlagged:o==="open",source:"issue-page"})}return Array.from(e.values())}function Sa(t){return F(t.textContent).startsWith("Block list")}function Aa(t){const e=t.getRootNode(),n=ka(e)?e:t.ownerDocument;for(const r of Array.from(n.querySelectorAll("label[for]"))){if(!Et(r))continue;const s=r.getAttribute("for"),i=s?n.querySelector(`#${St(`${s}-val`)}`):null;if(i&&(i===t||i.contains(t)))return!0}return!1}function _a(t,e){const n=e.closest(".ghx-extra-field, .ghx-extra-field-content, .o-checklist");return!!(n&&t.contains(n))}function ka(t){return"querySelectorAll"in t}function F(t){return(t??"").replace(/:$/,"").trim().replace(/\s+/g," ")}function Ft(t,e){const n=Kt(t);return tt(n)!==e?null:Ht(t)}function Kt(t){const e=t instanceof HTMLElement&&t.matches(".o-checklist[data-checklist-context]")?t:t.querySelector(".o-checklist[data-checklist-context]");return e?tt(wa(e)):null}function wa(t){const e=t.getAttribute("data-checklist-context");if(!e)return null;try{const n=JSON.parse(e);return K(n)&&typeof n.issueKey=="string"?n.issueKey:null}catch{return null}}function Ht(t){const n=(t instanceof HTMLElement&&t.matches(".o-checklist[data-checklist]")?t:t.querySelector(".o-checklist[data-checklist]"))?.getAttribute("data-checklist");if(n){const r=xa(n);if(r.isValid)return r.state}return Ta(t)}function xa(t){let e;try{e=JSON.parse(t)}catch{return{isValid:!1,state:null}}if(!Array.isArray(e))return{isValid:!1,state:null};const n=e.filter(Ca).filter(r=>r.isHeader!==!0);return n.length===0?{isValid:!0,state:null}:{isValid:!0,state:n.some(r=>r.checked!==!0)?"open":"closed"}}function Ta(t){let e=!1;for(const n of Array.from(t.querySelectorAll(".o-checklist-item"))){const r=!!n.querySelector("svg.unchecked"),s=!!n.querySelector("svg.checked");if(r)return"open";s&&(e=!0)}return e?"closed":null}function Ca(t){return!!t&&typeof t=="object"}function K(t){return!!t&&typeof t=="object"}function Ia(t){for(let e=t;e;e=e.parentElement)if(e.hidden||e.getAttribute("aria-hidden")==="true"||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden")||e.style.display==="none"||e.style.visibility==="hidden")return!1;return!0}function zt(t){return!(t.hidden||t.getAttribute("aria-hidden")==="true"||t.classList.contains("ghx-hidden")||t.classList.contains("js-hidden")||t.style.display==="none"||t.style.visibility==="hidden")}function St(t){return globalThis.CSS?.escape?globalThis.CSS.escape(t):t.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g,"\\$1")}const Gt="jiraSwimlaneBlockerHighlighter.settings",gt="#ffd6d9",ht="#d9eaff",ee=13,La=1,$a=52,Pe="__jiraSwimlaneBlockerHighlighterLoaded";let M={boards:[],highlightColor:gt,int1cHighlightColor:ht,ganttHistoryMonths:ee},It=null,Lt=null,it=0,ot=0,$t=0;const Ue=window;Ue[Pe]||(Ue[Pe]=!0,Ra());async function Ra(){M=await Oa(),co(document),Mn(document),xi(document),He(document),dn(document),kn(document),To(document),Bo(document),Zn(),Qn(),ja()}function Zn(){li(document,window.location.origin).catch(()=>{Nt(document)}),De(document,window.location.origin,{includeIssuePage:!0,includeBoardCards:!1}).catch(()=>{});const t=nr(window.location.href,M);if(!t){it+=1,ot+=1,$t+=1,fo(document),wi(document),pr(document),un(document),fn(document),Io(document),Do(document);return}const e=++it;lo(document,M.highlightColor||gt);const n=++$t,r=zi(document,window.location.origin).catch(()=>[]),s=++ot,i=Oo(document,window.location.origin).catch(()=>[]);i.then(o=>{s===ot&&qo(document,o)}),Promise.all([r,i]).then(([o,a])=>{n===$t&&s===ot&&uo(document,o,M.int1cHighlightColor||ht,a,t.excludedInt1cSwimlaneNames)}),ki(document,window.location.origin),Co(document),De(document,window.location.origin,{includeIssuePage:!1,includeBoardCards:!0}).catch(()=>{}),mr(document,window.location.origin,t.boardId).then(o=>{e===it&&(he(document,{changedIssues:o.summaryIssues,finalizedIssues:o.finalizedIssues}),Se(document,t,window.location.origin,M.ganttHistoryMonths))}).catch(()=>{e===it&&(he(document,{changedIssues:[],finalizedIssues:[]}),Se(document,t,window.location.origin,M.ganttHistoryMonths))})}function Qn(){if(!document.body){document.addEventListener("DOMContentLoaded",Qn,{once:!0});return}It?.disconnect(),It=new MutationObserver(t=>{t.some(Ma)&&Xn()}),It.observe(document.body,{attributes:!0,childList:!0,subtree:!0,attributeFilter:["class","style","hidden","aria-hidden","title","aria-label","data-tooltip","data-original-title","data-checklist","data-issue-key"]})}function ja(){chrome.storage.onChanged.addListener((t,e)=>{e!=="sync"||!t[Gt]||(M=tr(t[Gt].newValue),Xn(0))})}function Xn(t=80){Lt===null&&(Lt=window.setTimeout(()=>{Lt=null,Zn()},t))}function Ma(t){return Na(t)?!1:t.type==="childList"?t.addedNodes.length>0||t.removedNodes.length>0:t.type==="attributes"&&t.target instanceof Element?ra(t.target)?!0:!!va(t.target):!1}function Na(t){if(me(t.target)||xe(t.target)||ve(t.target))return!0;const e=[...Array.from(t.addedNodes),...Array.from(t.removedNodes)];return e.length>0&&e.every(n=>me(n)||xe(n)||ve(n))}function va(t){return t.closest(".ghx-issue, [data-issue-key], [data-issue-id], .ghx-swimlane, [data-swimlane-id]")}async function Oa(){const t=await Ba(Gt);return tr(t)}function Ba(t){return new Promise(e=>{chrome.storage.sync.get(t,n=>{e(n[t])})})}function tr(t){return er(t)?{highlightColor:Fe(t.highlightColor)?t.highlightColor:gt,int1cHighlightColor:Fe(t.int1cHighlightColor)?t.int1cHighlightColor:ht,ganttHistoryMonths:Pa(t.ganttHistoryMonths??t.ganttHistoryWeeks),boards:Array.isArray(t.boards)?t.boards.flatMap(qa):[]}:{boards:[],highlightColor:gt,int1cHighlightColor:ht,ganttHistoryMonths:ee}}function qa(t){if(!er(t))return[];const e=at(t.id),n=at(t.name),r=at(t.boardUrl),s=at(t.boardId);return!e||!r||!/^\d+$/.test(s)?[]:[{id:e,name:n||`Board ${s}`,boardUrl:r,boardId:s,enabled:!!t.enabled,excludedInt1cSwimlaneNames:Da(t.excludedInt1cSwimlaneNames)}]}function Da(t){if(!Array.isArray(t))return[];const e=new Set;return t.flatMap(n=>{if(typeof n!="string")return[];const r=n.trim(),s=r.toLowerCase();return!r||e.has(s)?[]:(e.add(s),[r])})}function er(t){return typeof t=="object"&&t!==null}function at(t){return typeof t=="string"?t.trim():""}function Fe(t){return typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t)}function Pa(t){const e=typeof t=="number"?t:typeof t=="string"?Number(t.trim()):NaN;return!Number.isInteger(e)||e<La||e>$a?ee:e}
//# sourceMappingURL=content.js.map
