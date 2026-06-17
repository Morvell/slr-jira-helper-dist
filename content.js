function Ye(t,e){const n=wt(t);if(!n)return null;for(const r of e.boards){if(!r.enabled)continue;const i=wt(Je(r.boardUrl));if(!(!i||i.origin!==n.origin)&&We(n,r.boardId))return r}return null}function We(t,e){const n=e.trim();if(!n)return!1;if(t.searchParams.get("rapidView")===n||t.searchParams.get("boardId")===n)return!0;const r=Qe(n);return new RegExp(`(?:^|/)(?:boards?|rapidView)/?${r}(?:/|$)`,"i").test(t.pathname)}function wt(t){try{return new URL(t)}catch{return null}}function Je(t){return/^https?:\/\//i.test(t)?t:`https://${t}`}function Qe(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const yt="jira-swimlane-blocker-highlighter__status-moved-chip",ne="jira-swimlane-blocker-highlighter__assignee-moved-chip",Ze="jira-swimlane-blocker-highlighter-status-movement-overlay",xt="jira-swimlane-blocker-highlighter-status-movement-style",h="data-jsh-status-moved",A="data-jsh-assignee-moved",L="data-jsh-assignee-moved-tooltip",I="data-jsh-status-moved-original-aria-label",w="data-jsh-status-moved-tooltip",Q=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Xe=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(","),tn=/\b[A-Z][A-Z0-9]+-\d+\b/,It="→ 24h",Ct="@ 24h",en="Без исполнителя",nn=1440*60*1e3,rn=60*1e3,on=300*1e3,kt=50,Lt=new Map,at=new Map,$t=new Map,ct=new Map,K={ids:new Set,names:new Set,signature:"none"};function re(t=document){if(ue(t),t.getElementById(xt))return;const e=t.createElement("style");e.id=xt,e.textContent=`
    [${h}="true"]::after {
      align-items: center !important;
      background: #e3fcef !important;
      border: 1px solid #abf5d1 !important;
      border-radius: 3px !important;
      color: #006644 !important;
      content: "${It}" !important;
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

    [${h}="true"][${w}] {
      position: relative !important;
    }

    [${h}="true"][${w}]:hover::before,
    [${h}="true"][${w}]:focus::before {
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

    [${A}="true"]:not([${h}="true"])::after {
      align-items: center !important;
      background: #deebff !important;
      border: 1px solid #b3d4ff !important;
      border-radius: 3px !important;
      color: #0747a6 !important;
      content: "${Ct}" !important;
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

    [${h}="true"][${A}="true"]::after {
      content: "${It}  ${Ct}" !important;
    }

    [${A}="true"][${L}]:not([${h}="true"]) {
      position: relative !important;
    }

    [${A}="true"][${L}]:not([${h}="true"]):hover::before,
    [${A}="true"][${L}]:not([${h}="true"]):focus::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${L}) !important;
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
  `,t.documentElement.append(e)}async function sn(t,e,n={},r={}){const i=typeof n=="string"?n.trim():"",o=typeof n=="string"?r:n??{},s=o.now??new Date,a=cn(s),c=un(t,e),u=new Set(c.map(l=>l.card)),f=Array.from(new Set(c.map(l=>l.key))),m=o.fetchImpl??fetch.bind(globalThis),d=i&&f.length>0?await An(e,i,s,m):K,E=await bn(f,e,a,s,d,m);let g=0;const y=new Map,D=new Map,B=new Map;re(me(t)),fn(t,u);for(const l of c){const x=E.get(l.key),st=x?.moved===!0;l.transition=x?.transition??null,l.assigneeTransition=x?.assigneeTransition??null,st&&l.keyElement?(mn(l),g+=1):ie(l.card),pn(l),yn(l),st&&!y.has(l.key)&&y.set(l.key,{key:l.key,summary:x.summary||l.summary||l.key,href:l.href,transition:x.transition}),(st||l.assigneeTransition)&&!D.has(l.key)&&D.set(l.key,{key:l.key,summary:x?.summary||l.summary||l.key,href:l.href,transition:l.transition,assigneeTransition:l.assigneeTransition}),x?.finalized&&l.transition&&!B.has(l.key)&&B.set(l.key,{key:l.key,summary:x.summary||l.summary||l.key,href:l.href,transition:l.transition})}return{scanned:c.length,marked:g,movedIssues:Array.from(y.values()),summaryIssues:Array.from(D.values()),finalizedIssues:Array.from(B.values())}}function an(t){for(const e of Array.from(t.querySelectorAll(`.${yt}`)))e.remove();Z(t);for(const e of Array.from(t.querySelectorAll(`[${A}]`)))ot(e);for(const e of Array.from(t.querySelectorAll(`[${h}]`)))it(e);ue(me(t))}function cn(t=new Date){const e=new Date(t.getTime()-nn);for(;vn(e);)e.setDate(e.getDate()-1);return e}function G(t){const e=H(t.getAttribute("data-issue-key"));if(e)return e;const n=St(t),r=n?H(fe(n)):null;return r||H(t.textContent)}function ln(t,e,n=K){const r=C(t.changelog)?t.changelog:null,i=Array.isArray(r?.histories)?r.histories:[];let o=!1,s=-1/0,a=-1/0,c=null,u="",f=null;for(const m of i){if(!C(m))continue;const d=typeof m.created=="string"?new Date(m.created):null;if(!d||Number.isNaN(d.getTime())||d<e)continue;const E=Array.isArray(m.items)?m.items:[],g=d.getTime();for(const y of E)if(C(y)){if(On(y)){o=!0,g>=s&&(s=g,c=$n(y),u=he(y.to));continue}jn(y)&&g>=a&&(a=g,f=Mn(y))}}return{statusChanged:o,statusTransition:c,assigneeTransition:f,finalized:c?Rn(u,c.to,n):!1}}function un(t,e){const n=[];for(const r of Array.from(t.querySelectorAll(Q)).filter(Nn)){const i=G(r);if(!i){dn(r);continue}n.push({card:r,key:i,keyElement:St(r,i),href:Cn(r,i,e),summary:kn(r,i),transition:null,assigneeTransition:null})}return n}function mn(t){for(const e of Array.from(t.card.querySelectorAll(`[${h}]`)))e!==t.keyElement&&it(e);t.keyElement&&j(t.keyElement,h,"true"),gn(t),le(t.card)}function fn(t,e){for(const n of Array.from(t.querySelectorAll(`.${yt}, .${ne}`))){const r=n.closest(Q);(!r||!e.has(r))&&n.remove()}for(const n of Array.from(t.querySelectorAll(`[${A}]`))){const r=n.closest(Q);(!r||!e.has(r))&&ot(n)}for(const n of Array.from(t.querySelectorAll(`[${h}]`))){const r=n.closest(Q);(!r||!e.has(r))&&it(n)}}function dn(t){Z(t),oe(t),ie(t)}function ie(t){le(t);for(const e of Array.from(t.querySelectorAll(`[${h}]`)))it(e)}function pn(t){if(!t.keyElement||!t.assigneeTransition){Z(t.card),oe(t.card);return}const e=ce(t.assigneeTransition);Z(t.card),hn(t),bt(t.keyElement,"aria-label",I),j(t.keyElement,A,"true"),j(t.keyElement,L,e)}function Z(t){for(const e of Array.from(t.querySelectorAll(`.${ne}`)))e.remove()}function oe(t){for(const e of Array.from(t.querySelectorAll(`[${A}]`)))ot(e)}function hn(t){for(const e of Array.from(t.card.querySelectorAll(`[${A}]`)))e!==t.keyElement&&ot(e)}function gn(t){if(!t.keyElement||!t.transition){se(t.keyElement);return}const e=ae(t.transition);bt(t.keyElement,"aria-label",I),j(t.keyElement,w,e)}function yn(t){if(!t.keyElement)return;const e=[t.transition&&t.keyElement.hasAttribute(w)?ae(t.transition):null,t.assigneeTransition&&t.keyElement.hasAttribute(L)?ce(t.assigneeTransition):null].filter(n=>!!n);if(e.length===0){t.keyElement.hasAttribute(I)&&Et(t.keyElement,"aria-label",I);return}bt(t.keyElement,"aria-label",I),j(t.keyElement,"aria-label",`${t.key}: ${e.join("; ")}`)}function it(t){O(t,h),se(t)}function ot(t){O(t,A),O(t,L),!t.hasAttribute(w)&&t.hasAttribute(I)&&Et(t,"aria-label",I)}function se(t){!t||!t.hasAttribute(w)||(Et(t,"aria-label",I),O(t,w))}function bt(t,e,n){t.hasAttribute(n)||j(t,n,t.getAttribute(e)??"")}function Et(t,e,n){if(!t.hasAttribute(n)){O(t,e);return}const r=t.getAttribute(n)??"";r?j(t,e,r):O(t,e),O(t,n)}function j(t,e,n){t.getAttribute(e)!==n&&t.setAttribute(e,n)}function O(t,e){t.hasAttribute(e)&&t.removeAttribute(e)}function ae(t){return`${t.from} → ${t.to}`}function ce(t){return`Исполнитель: ${t.from} → ${t.to}`}function le(t){for(const e of Array.from(t.querySelectorAll(`.${yt}`)))e.remove()}function ue(t){t.getElementById(Ze)?.remove()}function me(t){return t instanceof Document?t:t.ownerDocument??document}async function bn(t,e,n,r,i,o=fetch.bind(globalThis)){const s=new Map,a=[],c=[],u=Un(n),f=r.getTime();for(const m of t){const d=jt(m,u,i.signature),E=Lt.get(d);if(E&&E.expiresAt>f){s.set(m,E.movement);continue}const g=at.get(d);if(g){c.push([m,g]);continue}a.push(m)}for(const m of Bn(a)){const d=En(m,e,n,i,o);for(const E of m){const g=jt(E,u,i.signature),y=d.then(D=>{const B=D.get(E)??{moved:!1,finalized:!1,summary:"",transition:null,assigneeTransition:null};return Lt.set(g,{expiresAt:f+rn,movement:B}),B}).finally(()=>{at.delete(g)});at.set(g,y),c.push([E,y])}}for(const[m,d]of c)s.set(m,await d);return s}async function En(t,e,n,r,i){const o=new Map;if(t.length===0)return o;try{const s=await i(Sn(e,t),{credentials:"same-origin",headers:{Accept:"application/json"}});if(!s.ok)return o;const a=await s.json(),c=Array.isArray(a.issues)?a.issues:[];for(const u of c){if(!C(u))continue;const f=H(u.key);if(!f)continue;const m=ln(u,n,r);o.set(f,{moved:m.statusChanged,finalized:m.finalized,transition:m.statusTransition,summary:Ln(u),assigneeTransition:m.assigneeTransition})}}catch{return o}return o}function Sn(t,e){const n=new URL("/rest/api/2/search",t);return n.searchParams.set("jql",`key in (${e.map(r=>`"${r}"`).join(",")})`),n.searchParams.set("fields","summary"),n.searchParams.set("expand","changelog"),n.searchParams.set("maxResults",String(e.length)),n.toString()}async function An(t,e,n,r){const i=_n(t,e),o=n.getTime(),s=$t.get(i);if(s&&s.expiresAt>o)return s.lookup;const a=ct.get(i);if(a)return a;const c=Tn(t,e,r).then(u=>($t.set(i,{expiresAt:o+on,lookup:u}),u)).finally(()=>{ct.delete(i)});return ct.set(i,c),c}async function Tn(t,e,n){try{const r=await n(wn(t,e),{credentials:"same-origin",headers:{Accept:"application/json"}});return r.ok?xn(await r.json()):K}catch{return K}}function _n(t,e){try{return`${new URL(t).origin}:${e}`}catch{return`${t}:${e}`}}function wn(t,e){return new URL(`/rest/greenhopper/1.0/rapidviewconfig/editmodel.json?rapidViewId=${encodeURIComponent(e)}`,t).toString()}function xn(t){const e=C(t.rapidListConfig)?t.rapidListConfig:null,i=(Array.isArray(e?.mappedColumns)?e.mappedColumns:[]).filter(c=>C(c)&&c.isKanPlanColumn!==!0).at(-1),o=Array.isArray(i?.mappedStatuses)?i.mappedStatuses:[],s=new Set,a=new Set;for(const c of o){if(!C(c))continue;const u=he(c.id),f=ge(c.name);u&&s.add(u),f&&a.add(f)}return In(s,a)}function In(t,e){if(t.size===0&&e.size===0)return K;const n=Array.from(t).sort(),r=Array.from(e).sort();return{ids:t,names:e,signature:JSON.stringify({ids:n,names:r})}}function St(t,e){for(const n of Array.from(t.querySelectorAll(Xe))){const r=H(fe(n));if(r&&(!e||r===e))return n}return null}function fe(t){const e=t instanceof HTMLAnchorElement?t.href:"";return[t.getAttribute("data-issue-key"),e,t.textContent].filter(Boolean).join(" ")}function Cn(t,e,n){const r=St(t,e),i=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(i)try{return new URL(i,n).toString()}catch{return i}return new URL(`/browse/${e}`,n).toString()}function kn(t,e){const n=t.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=Ot(n?.textContent,e);return r||Ot(t.getAttribute("title")||t.getAttribute("aria-label")||t.textContent,e)}function Ln(t){const e=C(t.fields)?t.fields:null;return typeof e?.summary=="string"?e.summary.trim():""}function $n(t){const e=M(t.fromString),n=M(t.toString);return!e||!n?null:{from:e,to:n}}function Rn(t,e,n){return n.ids.size===0&&n.names.size===0?!1:t&&n.ids.size>0?n.ids.has(t):n.names.has(ge(e))}function On(t){return de(t)==="status"||pe(t)==="status"}function jn(t){const e=de(t),n=pe(t);return e==="assignee"||n==="assignee"||n==="исполнитель"}function de(t){return M(t.fieldId).toLowerCase()}function pe(t){return M(t.field).toLowerCase()}function Mn(t){return{from:Rt(t.fromString),to:Rt(t.toString)}}function Rt(t){return M(t)||en}function M(t){return typeof t=="string"?t.trim():""}function he(t){return typeof t=="number"&&Number.isFinite(t)?String(t):M(t)}function ge(t){return M(t).replace(/\s+/g," ").toLowerCase()}function Ot(t,e){return typeof t!="string"?"":t.replace(e,"").replace(/\s+/g," ").trim()}function H(t){return typeof t!="string"?null:t.match(tn)?.[0]??null}function Nn(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function Bn(t){const e=[];for(let n=0;n<t.length;n+=kt)e.push(t.slice(n,n+kt));return e}function Un(t){return Math.floor(t.getTime()/6e4)}function jt(t,e,n){return`${t}:${e}:${n}`}function vn(t){const e=t.getDay();return e===0||e===6}function C(t){return typeof t=="object"&&t!==null}const v="jira-swimlane-blocker-highlighter-controls",Mt="jira-swimlane-blocker-highlighter-controls-style",ye=/панель\s+kanban/i,Dn=["h1","h2","h3","h4","[role='heading']",".ghx-heading",".subnavigator-title",".aui-page-header-main h1",".aui-page-header-main h2"].join(","),Pn="#ghx-controls-work, .ghx-controls-work",qn=".ghx-controls-filters, .js-quickfilter-selector",Hn="#js-work-quickfilters",Kn="#subnav-title";function be(t){for(const e of Array.from(t.querySelectorAll(Dn)))if(ye.test(Se(e.textContent))&&Ae(e))return e;return null}function dt(t,e,n){Fn(t);const r=zn(t);if(!r)return null;const i=Gn(t);e.dataset.jshBoardControlOrder=String(n),Vn(t,r,i);const o=Array.from(i.children).find(s=>Jn(s)>n);return(e.parentElement!==i||o&&o!==e.nextElementSibling)&&i.insertBefore(e,o??null),i}function Ee(t,e){const n=At(t),r=n.getElementById(e),i=n.getElementById(v);r?.remove(),i&&i.children.length===0&&i.remove()}function Nt(t){return t instanceof Element?!!t.closest(`#${v}`):!!t.parentElement?.closest(`#${v}`)}function At(t){return t instanceof Document?t:t.ownerDocument??document}function Fn(t){if(t.getElementById(Mt))return;const e=t.createElement("style");e.id=Mt,e.textContent=`
    #${v} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 8px !important;
      margin-right: 0 !important;
      vertical-align: middle !important;
      white-space: nowrap !important;
    }
  `,t.documentElement.append(e)}function zn(t){return t.querySelector(Pn)?.querySelector(qn)??null}function Gn(t){const e=t.getElementById(v);if(e)return e;const n=t.createElement("span");return n.id=v,n}function Vn(t,e,n){const r=Yn(t)??Wn(e);if(r.kind==="after"){if(n.parentElement===r.container&&n.previousElementSibling===r.previous)return;r.container.insertBefore(n,r.previous.nextSibling);return}n.parentElement===r.container&&n.nextSibling===r.before||r.container.insertBefore(n,r.before)}function Yn(t){const e=t.querySelector(Kn);return!e?.parentElement||!ye.test(Se(e.textContent))||!Ae(e)?null:{kind:"after",container:e.parentElement,previous:e}}function Wn(t){const e=t.querySelector(Hn);return{kind:"before",container:t,before:e??t.firstChild}}function Jn(t){const e=Number(t.dataset.jshBoardControlOrder);return Number.isFinite(e)?e:Number.POSITIVE_INFINITY}function Se(t){return(t??"").replace(/\s+/g," ").trim()}function Ae(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}const p="jira-swimlane-blocker-highlighter-status-summary",Bt="jira-swimlane-blocker-highlighter-status-summary-style",Ut=10;function Qn(t=document){if(t.getElementById(Bt))return;const e=t.createElement("style");e.id=Bt,e.textContent=`
    #${p} {
      display: inline-flex !important;
      gap: 4px !important;
      margin-left: 0 !important;
      position: relative !important;
      vertical-align: middle !important;
      z-index: 20 !important;
    }

    #${p} .jsh-status-summary__control {
      display: inline-flex !important;
      position: relative !important;
    }

    #${p} .jsh-status-summary__button {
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

    #${p} .jsh-status-summary__button--finalized {
      background: #e3fcef !important;
      color: #006644 !important;
    }

    #${p} .jsh-status-summary__button:hover,
    #${p} .jsh-status-summary__button:focus {
      background: #cce0ff !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    #${p} .jsh-status-summary__button--finalized:hover,
    #${p} .jsh-status-summary__button--finalized:focus {
      background: #abf5d1 !important;
    }

    #${p} .jsh-status-summary__menu {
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

    #${p} .jsh-status-summary__item {
      border-radius: 4px !important;
      color: #172b4d !important;
      display: block !important;
      overflow-wrap: anywhere !important;
      padding: 7px 8px !important;
      text-decoration: none !important;
      white-space: normal !important;
    }

    #${p} .jsh-status-summary__item:hover,
    #${p} .jsh-status-summary__item:focus {
      background: #f4f5f7 !important;
      outline: none !important;
    }

    #${p} .jsh-status-summary__key {
      color: #0052cc !important;
      font-weight: 700 !important;
    }

    #${p} .jsh-status-summary__empty {
      color: #5e6c84 !important;
      padding: 8px !important;
      white-space: nowrap !important;
    }
  `,t.documentElement.append(e)}function vt(t,e){const n=At(t);if(!be(t))return Te(t),!1;Qn(n);const i=Zn(n),o=er(e);if(i.dataset.jshStatusSummarySignature===o)return dt(n,i,Ut),!0;const s=i.querySelector(".jsh-status-summary__button--changed")?.getAttribute("aria-expanded")==="true",a=i.querySelector(".jsh-status-summary__button--finalized")?.getAttribute("aria-expanded")==="true";return i.dataset.jshStatusSummarySignature=o,i.replaceChildren(),i.append(Dt(n,"changed",e.changedIssues,s),Dt(n,"finalized",e.finalizedIssues,a)),dt(n,i,Ut),!0}function Te(t){Ee(t,p)}function Zn(t){const e=t.getElementById(p);if(e)return e;const n=t.createElement("span");return n.id=p,n}function Dt(t,e,n,r){const i=t.createElement("span"),o=`${p}-${e}-menu`;return i.className="jsh-status-summary__control",i.append(Xn(t,e,n.length,o,r),nr(t,e,n,o,r)),i}function Xn(t,e,n,r,i){const o=t.createElement("button");return o.className=`jsh-status-summary__button jsh-status-summary__button--${e}`,o.type="button",o.textContent=e==="finalized"?`✓ ${n}`:String(n),o.setAttribute("aria-label",tr(e,n)),o.setAttribute("aria-controls",r),o.setAttribute("aria-expanded",String(i)),o.addEventListener("click",s=>{s.preventDefault(),s.stopPropagation();const a=o.getAttribute("aria-expanded")!=="true",c=t.getElementById(r),u=o.closest(`#${p}`);for(const f of Array.from(u?.querySelectorAll(".jsh-status-summary__button")??[]))f!==o&&f.setAttribute("aria-expanded","false");for(const f of Array.from(u?.querySelectorAll(".jsh-status-summary__menu")??[]))f!==c&&f.toggleAttribute("hidden",!0);o.setAttribute("aria-expanded",String(a)),c&&c.toggleAttribute("hidden",!a)}),o}function tr(t,e){return t==="finalized"?`Задачи, перешедшие в финальный статус за рабочие сутки: ${e}`:`Задачи с изменениями за рабочие сутки: ${e}`}function er(t){return JSON.stringify({changedIssues:t.changedIssues.map(e=>({key:e.key,summary:e.summary,href:e.href,transitionFrom:e.transition?.from??"",transitionTo:e.transition?.to??"",assigneeFrom:e.assigneeTransition?.from??"",assigneeTo:e.assigneeTransition?.to??""})),finalizedIssues:t.finalizedIssues.map(e=>({key:e.key,summary:e.summary,href:e.href,transitionFrom:e.transition.from,transitionTo:e.transition.to}))})}function nr(t,e,n,r,i){const o=t.createElement("div");if(o.className=`jsh-status-summary__menu jsh-status-summary__menu--${e}`,o.id=r,o.setAttribute("role","menu"),o.toggleAttribute("hidden",!i),n.length===0){const s=t.createElement("div");return s.className="jsh-status-summary__empty",s.textContent=e==="finalized"?"Нет задач, перешедших в финальный статус":"Нет задач с изменениями",o.append(s),o}for(const s of n)o.append(rr(t,s));return o}function rr(t,e){const n=t.createElement("a"),r=t.createElement("span"),i=t.createElement("span"),o=t.createElement("span"),s=[];n.className="jsh-status-summary__item",n.href=e.href,n.setAttribute("role","menuitem"),r.className="jsh-status-summary__key",r.textContent=e.key,i.textContent=` - ${e.summary||e.key}`,n.append(r,i),e.transition&&s.push(`${e.transition.from} → ${e.transition.to}`);const a="assigneeTransition"in e?e.assigneeTransition:null;return a&&s.push(`Исполнитель: ${a.from} → ${a.to}`),s.length>0&&(o.textContent=` (${s.join("; ")})`,n.append(o)),n}const ir=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),or=["[data-issue-key]",".ghx-key",".issuekey","a[href*='/browse/']","a[href*='selectedIssue=']"].join(",");function sr(t,e){const n=new Map;for(const r of Array.from(t.querySelectorAll(ir)).filter(fr)){const i=G(r);!i||n.has(i)||n.set(i,{key:i,href:lr(r,i,e),summary:ur(r,i)})}return Array.from(n.values())}function ar(t,e,n,r,i=new Date){return{id:cr(i),boardId:t.boardId,boardName:t.name,jiraBaseUrl:e,createdAt:i.toISOString(),historyMonths:r,issues:n}}function cr(t){const e=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():Math.random().toString(36).slice(2,10);return`gantt-${t.getTime()}-${e}`}function lr(t,e,n){const r=mr(t,e),i=r instanceof HTMLAnchorElement?r.getAttribute("href")||r.href:"";if(i)try{return new URL(i,n).toString()}catch{return i}return new URL(`/browse/${e}`,n).toString()}function ur(t,e){const n=t.querySelector(".ghx-summary, .ghx-issue-summary, [data-testid*='summary']"),r=Pt(n?.textContent,e);return r||Pt(t.getAttribute("title")||t.getAttribute("aria-label")||t.textContent,e)||e}function mr(t,e){for(const n of Array.from(t.querySelectorAll(or)))if(G(n)===e)return n;return null}function Pt(t,e){return typeof t!="string"?"":t.replace(e,"").replace(/\s+/g," ").trim()}function fr(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}const $="jira-swimlane-blocker-highlighter-gantt-button",qt="jira-swimlane-blocker-highlighter-gantt-button-style",dr=20;function _e(t=document){if(t.getElementById(qt))return;const e=t.createElement("style");e.id=qt,e.textContent=`
    #${$} {
      display: inline-flex !important;
      margin-left: 0 !important;
      position: relative !important;
      vertical-align: middle !important;
      z-index: 20 !important;
    }

    #${$} .jsh-gantt-button {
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

    #${$} .jsh-gantt-button:hover,
    #${$} .jsh-gantt-button:focus {
      background: #ebecf0 !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }
  `,t.documentElement.append(e)}function Ht(t,e,n,r){const i=At(t);if(!be(t))return we(t),!1;_e(i);const s=hr(i),a=gr(i,s);return a.onclick=c=>{c.preventDefault(),c.stopPropagation(),pr(i,e,n,r,a)},dt(i,s,dr),!0}function we(t){Ee(t,$)}async function pr(t,e,n,r,i){const o=ar(e,n,sr(t,n),r);i.disabled=!0;try{await chrome.runtime.sendMessage({type:"open-gantt",snapshot:o})}finally{i.disabled=!1}}function hr(t){const e=t.getElementById($);if(e)return e;const n=t.createElement("span");return n.id=$,n}function gr(t,e){const n=e.querySelector(".jsh-gantt-button");if(n)return n;const r=t.createElement("button");return r.className="jsh-gantt-button",r.type="button",r.textContent="Gantt",r.setAttribute("aria-label","Open Gantt forecast report"),e.replaceChildren(r),r}const S="jira-swimlane-blocker-highlighter-copy-to-subtask",Kt="jira-swimlane-blocker-highlighter-copy-to-subtask-style",yr="SLR",br=new Set(["Задача","Ошибка","Техдолг"]),Er="Подзадача",Sr=/\/browse\/(SLR-\d+)\/?$/i,Ar="summary,description,labels,components,project,issuetype",Tt="Копировать в подзадачу",Tr="Создаем...",_r=(t,e)=>fetch(t,e),Ft=new WeakMap;function xe(t=document){if(t.getElementById(Kt))return;const e=t.createElement("style");e.id=Kt,e.textContent=`
    #${S} {
      align-items: center !important;
      display: inline-flex !important;
      gap: 8px !important;
      margin-left: 8px !important;
      vertical-align: middle !important;
    }

    #${S} .jsh-copy-to-subtask__button {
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

    #${S} .jsh-copy-to-subtask__button:hover,
    #${S} .jsh-copy-to-subtask__button:focus {
      background: #ebecf0 !important;
      outline: 2px solid #deebff !important;
      outline-offset: 1px !important;
    }

    #${S} .jsh-copy-to-subtask__button:disabled {
      cursor: wait !important;
      opacity: 0.7 !important;
    }

    #${S} .jsh-copy-to-subtask__error {
      color: #bf2600 !important;
      font: 12px/1.35 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      max-width: 360px !important;
      white-space: normal !important;
    }
  `,t.documentElement.append(e)}async function wr(t,e,n={}){const r=Ce(t),i=Dr(r);if(!i)return pt(t),!1;const o=n.fetchImpl??_r,s=await Cr(e,i,o);if(!s||!Ur(s))return pt(t),!1;xe(r);const a=Pr(r),c=qr(r,a),u=Hr(r,a),f=n.confirmImpl??r.defaultView?.confirm.bind(r.defaultView)??window.confirm.bind(window),m=n.openImpl??r.defaultView?.open.bind(r.defaultView)??window.open.bind(window);return u.textContent="",c.disabled=!1,c.textContent=Tt,c.onclick=d=>{d.preventDefault(),d.stopPropagation(),xr(s,e,o,f,m,c,u)},Kr(r,a),!0}function pt(t){Ce(t).getElementById(S)?.remove()}function zt(t){return t instanceof Element?!!t.closest(`#${S}`):!!t.parentElement?.closest(`#${S}`)}async function xr(t,e,n,r,i,o,s){if(r(`Создать подзадачу из ${t.key}?`)){o.disabled=!0,o.textContent=Tr,s.textContent="";try{const a=await Lr(e,t,n);await Rr(e,a.key,t,n),i(new URL(`/browse/${a.key}`,e).toString(),"_blank","noopener,noreferrer")}catch(a){s.textContent=a instanceof Error?a.message:String(a)}finally{o.disabled=!1,o.textContent=Tt}}}async function Ir(t,e,n){try{const r=new URL(`/rest/api/2/issue/${encodeURIComponent(e)}`,t);r.searchParams.set("fields",Ar);const i=await n(r.toString(),{credentials:"same-origin",headers:{Accept:"application/json"}});return i.ok?Or(await i.json(),e):null}catch{return null}}function Cr(t,e,n){const r=`${kr(t)}|${e}`,i=Ft.get(n);if(i?.cacheKey===r)return i.request;const o=Ir(t,e,n);return Ft.set(n,{cacheKey:r,request:o}),o}function kr(t){try{return new URL(t).origin}catch{return t}}async function Lr(t,e,n){const r=await n(new URL("/rest/api/2/issue",t).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:$r(e)})});if(!r.ok)throw new Error(await Ie(r));const i=await r.json(),o=k(i)&&typeof i.key=="string"?i.key:"";if(!o)throw new Error("Jira created the subtask but did not return its key.");return{key:o}}function $r(t){const e={project:t.project.id?{id:t.project.id}:{key:t.project.key},parent:{key:t.key},issuetype:{name:Er},summary:t.summary};return"description"in t&&(e.description=t.description),e}async function Rr(t,e,n,r){const i={};if(n.labels&&(i.labels=n.labels),n.components&&n.components.length>0&&(i.components=n.components),Object.keys(i).length===0)return;const o=await r(new URL(`/rest/api/2/issue/${encodeURIComponent(e)}`,t).toString(),{method:"PUT",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({fields:i})});if(!o.ok)throw new Error(await Ie(o))}function Or(t,e){if(!k(t)||!k(t.fields))return null;const n=typeof t.key=="string"?t.key:e,r=t.fields,i=jr(r.project),o=Mr(r.issuetype),s=typeof r.summary=="string"?r.summary:"";if(!i||!o||!s)return null;const a={key:n,project:i,issueTypeName:o,summary:s};"description"in r&&(a.description=r.description);const c=Nr(r.labels);c&&(a.labels=c);const u=Br(r.components);return u&&(a.components=u),a}function jr(t){if(!k(t))return null;const e=typeof t.id=="string"?t.id:"",n=typeof t.key=="string"?t.key:"";return!e&&!n?null:{...e?{id:e}:{},...n?{key:n}:{}}}function Mr(t){return k(t)&&typeof t.name=="string"?t.name:""}function Nr(t){return Array.isArray(t)?t.filter(e=>typeof e=="string"):null}function Br(t){if(!Array.isArray(t))return null;const e=t.flatMap(n=>!k(n)||typeof n.id!="string"||!n.id?[]:[{id:n.id}]);return e.length>0?e:null}function Ur(t){return t.project.key===yr&&br.has(t.issueTypeName)}async function Ie(t){const e=`Jira request failed: ${t.status} ${t.statusText}`.trim(),n=await t.text().catch(()=>"");if(!n)return e;try{const r=JSON.parse(n),i=vr(r);if(i.length>0)return i.join(" ")}catch{return n}return n}function vr(t){if(!k(t))return[];const e=Array.isArray(t.errorMessages)?t.errorMessages.filter(r=>typeof r=="string"):[],n=k(t.errors)?Object.entries(t.errors).flatMap(([r,i])=>typeof i=="string"?[`${r}: ${i}`]:[]):[];return[...e,...n]}function Dr(t){const e=t.defaultView?.location.href??window.location.href;try{return new URL(e).pathname.match(Sr)?.[1]?.toUpperCase()??null}catch{return null}}function Pr(t){const e=t.getElementById(S);if(e)return e;const n=t.createElement("span");return n.id=S,n}function qr(t,e){const n=e.querySelector(".jsh-copy-to-subtask__button");if(n)return n;const r=t.createElement("button");return r.className="jsh-copy-to-subtask__button",r.type="button",r.textContent=Tt,r.setAttribute("aria-label","Создать подзадачу из этой задачи"),e.append(r),r}function Hr(t,e){const n=e.querySelector(".jsh-copy-to-subtask__error");if(n)return n;const r=t.createElement("span");return r.className="jsh-copy-to-subtask__error",r.setAttribute("role","status"),e.append(r),r}function Kr(t,e){const n=Fr(t);if(n){e.parentElement!==n&&n.append(e);return}const r=t.querySelector("#summary-val, h1");r?.parentElement&&e.parentElement!==r.parentElement&&r.insertAdjacentElement("afterend",e)}function Fr(t){return t.querySelector(["#opsbar-opsbar-admin","#opsbar-opsbar-transitions","#opsbar-jira\\.issue\\.tools",".aui-toolbar2-primary",".command-bar",".issue-header-actions"].join(","))}function Ce(t){return t instanceof Document?t:t.ownerDocument??document}function k(t){return typeof t=="object"&&t!==null}const V="data-jsh-parent-link",R="jira-swimlane-blocker-highlighter__parent-link",Gt="jira-swimlane-blocker-highlighter-parent-link-style",ke="data-jsh-parent-link-created",Le="data-jsh-parent-link-original-href",$e="data-jsh-parent-link-original-title",Re="data-jsh-parent-link-original-aria-label",Oe="data-jsh-parent-link-original-target",je="data-jsh-parent-link-original-rel",Me="__jsh_missing__",zr=".ghx-parent-group[data-issue-key]",Gr=".ghx-parent-stub",Ne=".ghx-key",Vr=".ghx-subtask-group",Yr=".ghx-parent-group",Vt=".js-detailview",Wr=/\b[A-Z][A-Z0-9]+-\d+\b/,Yt=new WeakSet;function Be(t=document){if(t.getElementById(Gt))return;const e=t.createElement("style");e.id=Gt,e.textContent=`
    .${R} {
      color: #0052cc !important;
      cursor: pointer !important;
      text-decoration: none !important;
    }

    .${R}:hover,
    .${R}:focus {
      text-decoration: underline !important;
    }

    .${R} .ghx-key {
      color: inherit !important;
      cursor: pointer !important;
    }
  `,t.documentElement.append(e)}function Jr(t,e){Be(li(t));let n=0,r=0;for(const i of Array.from(t.querySelectorAll(zr))){if(!ui(i))continue;const o=F(i.getAttribute("data-issue-key"));if(!o)continue;const s=ni(i,o);s&&(n+=1,ri(s,o,ci(o,e))&&(r+=1))}return{scanned:n,linked:r}}function Qr(t){for(const e of Array.from(t.querySelectorAll(`a[${V}]`))){if(e.getAttribute(ke)==="true"){oi(e);continue}si(e)}}function Zr(t=document){Yt.has(t)||(Yt.add(t),t.addEventListener("click",Xr,!0))}function Xr(t){if(t.defaultPrevented||t.button!==0||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey)return;const e=t.target;if(!(e instanceof Element))return;const n=e.closest(`a[${V}="true"]`);if(!n)return;const r=n.closest(Yr),i=F(r?.getAttribute("data-issue-key")??null)??F(n.querySelector(Ne)?.textContent??n.textContent);if(!i)return;const o=ti(n,r,i);o&&(t.preventDefault(),t.stopPropagation(),ei(o))}function ti(t,e,n){const r=t.closest(Vt);if(r&&F(r.getAttribute("data-issue-key"))===n)return r;const i=`${Vt}[data-issue-key="${n}"], .ghx-issue[data-issue-key="${n}"]`,o=e?.querySelector(i);return o||(t.ownerDocument??document).querySelector(i)}function ei(t){t.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}))}function ni(t,e){const n=t.querySelector(Gr);if(!n)return null;for(const r of Array.from(n.querySelectorAll(Ne))){if(r.closest(Vr))continue;if(F(ai(r))===e)return r}return null}function ri(t,e,n){const r=t instanceof HTMLAnchorElement?t:t.closest("a");if(r instanceof HTMLAnchorElement)return ii(r,e,n),!0;const o=(t.ownerDocument??document).createElement("a");return T(o,V,"true"),T(o,ke,"true"),Ue(o,e,n),t.replaceWith(o),o.append(t),!0}function ii(t,e,n){P(t,"href",Le),P(t,"title",$e),P(t,"aria-label",Re),P(t,"target",Oe),P(t,"rel",je),T(t,V,"true"),Ue(t,e,n)}function Ue(t,e,n){t.classList.contains(R)||t.classList.add(R),T(t,"href",n),T(t,"target","_blank"),T(t,"rel","noopener noreferrer"),T(t,"title",`Открыть родительскую задачу ${e}`),T(t,"aria-label",`Открыть родительскую задачу ${e}`)}function oi(t){const e=t.parentNode;if(e){for(;t.firstChild;)e.insertBefore(t.firstChild,t);t.remove()}}function si(t){t.classList.remove(R),q(t,"href",Le),q(t,"title",$e),q(t,"aria-label",Re),q(t,"target",Oe),q(t,"rel",je),ht(t,V)}function P(t,e,n){t.hasAttribute(n)||T(t,n,t.hasAttribute(e)?t.getAttribute(e)??"":Me)}function q(t,e,n){if(!t.hasAttribute(n))return;const r=t.getAttribute(n);r===Me?ht(t,e):T(t,e,r??""),ht(t,n)}function ai(t){const e=t instanceof HTMLAnchorElement?t.href:"";return[t.getAttribute("data-issue-key"),e,t.textContent].filter(Boolean).join(" ")}function F(t){return t?.trim().match(Wr)?.[0]??null}function ci(t,e){return new URL(`/browse/${t}`,e).toString()}function li(t){return t instanceof Document?t:t.ownerDocument??document}function ui(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function T(t,e,n){t.getAttribute(e)!==n&&t.setAttribute(e,n)}function ht(t,e){t.hasAttribute(e)&&t.removeAttribute(e)}const N="jira-swimlane-blocker-highlighter__title",Wt="jira-swimlane-blocker-highlighter-style",mi=[".ghx-swimlane","[data-swimlane-id]","[data-testid*='swimlane']","[class*='swimlane']"].join(","),fi=[".ghx-swimlane-header .ghx-swimlane-name",".ghx-swimlane-header .ghx-name",".ghx-swimlane-header .ghx-heading",".ghx-swimlane-name","[data-testid*='swimlane'] h1","[data-testid*='swimlane'] h2","[data-testid*='swimlane'] h3","header h1","header h2","header h3"].join(","),ve=[".ghx-issue","[data-issue-key]","[data-issue-id]","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),di=[".ghx-flagged",".ghx-issue-flagged",".ghx-card-flagged","[data-flagged='true']","[data-impediment='true']"].join(","),pi=[".ghx-flag",".ghx-flagged",".aui-iconfont-flag",".aui-icon-flag",".aui-iconfont-warning","[data-testid*='flag']","[data-testid*='impediment']","[title*='Flagged' i]","[title*='Impediment' i]","[aria-label*='Flagged' i]","[aria-label*='Impediment' i]","[data-tooltip*='Flagged' i]","[data-tooltip*='Impediment' i]","[data-original-title*='Flagged' i]","[data-original-title*='Impediment' i]"].join(","),hi=["flagged","impediment","blocked","blocker","флаг","заблок","блокер"];function gi(t=document){if(t.getElementById(Wt))return;const e=t.createElement("style");e.id=Wt,e.textContent=`
    .${N} {
      background: var(--jira-swimlane-blocker-highlight, #ffd6d9) !important;
      border-radius: 4px !important;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
      color: inherit !important;
      padding: 2px 6px !important;
      transition: background-color 120ms ease-in-out;
    }
  `,t.documentElement.append(e)}function yi(t,e){const n=Ai(t),r=new Set;let i=0;for(const o of n){const s=Ei(o),a=Ti(o);!s.shouldHighlight||!a||(r.add(a),Ci(a,e),i+=1)}for(const o of Array.from(t.querySelectorAll(`.${N}`)))r.has(o)||De(o);return{scanned:n.length,highlighted:i}}function bi(t){for(const e of Array.from(t.querySelectorAll(`.${N}`)))De(e)}function Ei(t){if(!t)return{visibleIssueCount:0,flaggedIssueCount:0,shouldHighlight:!1};const e=Array.from(t.querySelectorAll(ve)).filter(_i),n=e.filter(Si).length;return{visibleIssueCount:e.length,flaggedIssueCount:n,shouldHighlight:e.length>0&&n===e.length}}function Si(t){return wi(t,di)||xi(t,pi)?!0:Array.from(t.querySelectorAll("[title], [aria-label], [data-tooltip], [data-original-title]")).some(e=>Ii(e))}function Ai(t){return Array.from(t.querySelectorAll(mi)).filter(e=>e.querySelector(ve))}function Ti(t){const e=t.querySelector(fi);return e||(t.querySelector(".ghx-swimlane-header, header")??null)}function _i(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function wi(t,e){try{return t.matches(e)}catch{return!1}}function xi(t,e){try{return t.querySelector(e)}catch{return null}}function Ii(t){const e=[t.getAttribute("title"),t.getAttribute("aria-label"),t.getAttribute("data-tooltip"),t.getAttribute("data-original-title")].filter(Boolean).join(" ").toLowerCase();return hi.some(n=>e.includes(n))}function Ci(t,e){t.classList.contains(N)||t.classList.add(N),t.style.getPropertyValue("--jira-swimlane-blocker-highlight")!==e&&t.style.setProperty("--jira-swimlane-blocker-highlight",e)}function De(t){t.classList.contains(N)&&t.classList.remove(N),t.style.getPropertyValue("--jira-swimlane-blocker-highlight")&&t.style.removeProperty("--jira-swimlane-blocker-highlight")}const X="jira-swimlane-blocker-highlighter__completed-todo-item",tt="jira-swimlane-blocker-highlighter__completed-todo",Jt="jira-swimlane-blocker-highlighter-todo-visibility-style",ki=".ghx-issue .ghx-extra-field-row",Li=".ghx-extra-field",$i=".ghx-extra-field-content",Pe="svg.checked",qe="svg.unchecked";function Ri(t=document){if(t.getElementById(Jt))return;const e=t.createElement("style");e.id=Jt,e.textContent=`
    .${tt},
    .${X} {
      display: none !important;
    }
  `,t.documentElement.append(e)}function Oi(t){const e=Array.from(t.querySelectorAll(ki));let n=0;for(const r of e){const i=r.querySelector(Li),o=!!i?.querySelector(Pe),s=!!i?.querySelector(qe),a=!!i?.querySelector("svg")&&Bi(i?.textContent)==="EMPTY",u=Mi(i).map(Ni).filter(d=>d!==null),f=u.filter(d=>d==="open").length,m=a||(u.length>0?f===0:o&&!s);et(r,tt,m),m&&(n+=1)}return{scanned:e.length,hidden:n}}function ji(t){for(const e of Array.from(t.querySelectorAll(`.${tt}`)))et(e,tt,!1);for(const e of Array.from(t.querySelectorAll(`.${X}`)))et(e,X,!1)}function Mi(t){const e=t?.querySelector($i);return e?Array.from(e.children).filter(n=>n instanceof HTMLElement&&n.tagName==="DIV"):[]}function Ni(t){const e=!!t.querySelector(Pe),n=!!t.querySelector(qe),r=e||n;return et(t,X,r&&e&&!n),r?n?"open":"closed":null}function et(t,e,n){t.classList.contains(e)!==n&&t.classList.toggle(e,n)}function Bi(t){return(t??"").replace(/\s+/g," ").trim().toUpperCase()}const b="data-jsh-issue-components",_="data-jsh-issue-components-tooltip",Qt="jira-swimlane-blocker-highlighter-issue-components-style",lt=[".ghx-issue","[data-testid*='issue-card']","[data-testid*='board-card']"].join(","),Ui="[data-issue-key], [data-issue-id]",vi=".ghx-extra-fields, .ghx-issue-content",z=new WeakSet,ut=new Map;function Di(t,e,n=fetch.bind(globalThis)){const r=Array.from(new Set(He(t).filter(Fi).flatMap(a=>G(a)??[])));if(r.length===0)return Promise.resolve([]);const i=`${new URL(e).origin}:${r.join(",")}`,o=ut.get(i);if(o)return o;const s=Hi(r,e,n).finally(()=>{ut.delete(i)});return ut.set(i,s),s}function Pi(t=document){if(t.getElementById(Qt))return;const e=t.createElement("style");e.id=Qt,e.textContent=`
    [${b}]::after {
      box-sizing: border-box !important;
      clear: both !important;
      color: #000000 !important;
      content: attr(${b}) !important;
      display: inline-block !important;
      font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
      margin-top: 4px !important;
      max-width: 100% !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: nowrap !important;
    }

    [${b}][${_}] {
      position: relative !important;
    }

    [${_}]:hover:not(:has(> *:hover))::before {
      background: #172b4d !important;
      border-radius: 3px !important;
      box-shadow: 0 4px 10px rgba(9, 30, 66, 0.25) !important;
      color: #ffffff !important;
      content: attr(${_}) !important;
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
  `,t.documentElement.append(e)}function qi(t,e){const n=new Map(e.map(r=>[r.key,r.names]));for(const r of He(t)){const i=G(r),o=i?n.get(i)??[]:[];zi(r,o)}}function Zt(t){const e=`[${b}], [${_}]`;for(const n of Array.from(t.querySelectorAll(e)))z.add(n),n.removeAttribute(b),n.removeAttribute(_)}function Xt(t){if(t instanceof Element)return z.has(t)||!!t.closest(`[${b}]`);const e=t.parentElement;return!!(e&&(z.has(e)||e.closest(`[${b}]`)))}function He(t){const e=Array.from(t.querySelectorAll(lt)),n=new Set(e),r=Array.from(t.querySelectorAll(Ui)).filter(i=>!n.has(i)&&!i.closest(lt)&&!i.querySelector(lt));return[...e,...r]}async function Hi(t,e,n){const r=()=>t.map(i=>({key:i,names:[]}));try{const i=await n(new URL("/rest/api/2/search",e).toString(),{method:"POST",credentials:"same-origin",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify({jql:`key in (${t.map(a=>`"${a}"`).join(",")})`,fields:["components"],maxResults:t.length})});if(!i.ok)return r();const o=await i.json();if(!nt(o)||!Array.isArray(o.issues))return r();const s=new Map;for(const a of o.issues)!nt(a)||typeof a.key!="string"||!t.includes(a.key)||s.set(a.key,Ki(a.fields));return t.map(a=>({key:a,names:s.get(a)??[]}))}catch{return r()}}function Ki(t){return!nt(t)||!Array.isArray(t.components)?[]:t.components.flatMap(e=>{if(!nt(e)||typeof e.name!="string")return[];const n=e.name.trim();return n?[n]:[]})}function Fi(t){let e=t;for(;e;){if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true"||e instanceof HTMLElement&&(e.style.display==="none"||e.style.visibility==="hidden")||e.classList.contains("ghx-hidden")||e.classList.contains("js-hidden"))return!1;e=e.parentElement}return!0}function nt(t){return typeof t=="object"&&t!==null}function zi(t,e){const n=t.querySelector(vi)??t;for(const i of Gi(t))(i!==n||e.length===0)&&(z.add(i),i.removeAttribute(b),i.removeAttribute(_));if(e.length===0)return;const r=e.join(", ");z.add(n),n.getAttribute(b)!==r&&n.setAttribute(b,r),n.getAttribute(_)!==r&&n.setAttribute(_,r)}function Gi(t){const e=`[${b}], [${_}]`,n=Array.from(t.querySelectorAll(e));return t.hasAttribute(b)||t.hasAttribute(_)?[t,...n]:n}const gt="jiraSwimlaneBlockerHighlighter.settings",rt="#ffd6d9",_t=13,Vi=1,Yi=52,te="__jiraSwimlaneBlockerHighlighterLoaded";let U={boards:[],highlightColor:rt,ganttHistoryMonths:_t},mt=null,ft=null,Y=0,W=0;const ee=window;ee[te]||(ee[te]=!0,Wi());async function Wi(){U=await to(),gi(document),Be(document),Zr(document),re(document),_e(document),xe(document),Ri(document),Pi(document),Ke(),Fe(),Ji()}function Ke(){wr(document,window.location.origin).catch(()=>{pt(document)});const t=Ye(window.location.href,U);if(!t){Y+=1,W+=1,bi(document),Qr(document),an(document),Te(document),we(document),ji(document),Zt(document);return}const e=++Y;yi(document,U.highlightColor||rt),Jr(document,window.location.origin),Oi(document);const n=++W;Di(document,window.location.origin).then(r=>{n===W&&qi(document,r)}).catch(()=>{n===W&&Zt(document)}),sn(document,window.location.origin,t.boardId).then(r=>{e===Y&&(vt(document,{changedIssues:r.summaryIssues,finalizedIssues:r.finalizedIssues}),Ht(document,t,window.location.origin,U.ganttHistoryMonths))}).catch(()=>{e===Y&&(vt(document,{changedIssues:[],finalizedIssues:[]}),Ht(document,t,window.location.origin,U.ganttHistoryMonths))})}function Fe(){if(!document.body){document.addEventListener("DOMContentLoaded",Fe,{once:!0});return}mt?.disconnect(),mt=new MutationObserver(t=>{t.some(Qi)&&ze()}),mt.observe(document.body,{attributes:!0,childList:!0,subtree:!0,attributeFilter:["class","style","hidden","aria-hidden","title","aria-label","data-tooltip","data-original-title","data-issue-key"]})}function Ji(){chrome.storage.onChanged.addListener((t,e)=>{e!=="sync"||!t[gt]||(U=Ge(t[gt].newValue),ze(0))})}function ze(t=80){ft===null&&(ft=window.setTimeout(()=>{ft=null,Ke()},t))}function Qi(t){return Zi(t)?!1:t.type==="childList"?t.addedNodes.length>0||t.removedNodes.length>0:t.type==="attributes"&&t.target instanceof Element?!!Xi(t.target):!1}function Zi(t){if(Nt(t.target)||zt(t.target)||Xt(t.target))return!0;const e=[...Array.from(t.addedNodes),...Array.from(t.removedNodes)];return e.length>0&&e.every(n=>Nt(n)||zt(n)||Xt(n))}function Xi(t){return t.closest(".ghx-issue, [data-issue-key], [data-issue-id], .ghx-swimlane, [data-swimlane-id]")}async function to(){const t=await eo(gt);return Ge(t)}function eo(t){return new Promise(e=>{chrome.storage.sync.get(t,n=>{e(n[t])})})}function Ge(t){return Ve(t)?{highlightColor:ro(t.highlightColor)?t.highlightColor:rt,ganttHistoryMonths:io(t.ganttHistoryMonths??t.ganttHistoryWeeks),boards:Array.isArray(t.boards)?t.boards.flatMap(no):[]}:{boards:[],highlightColor:rt,ganttHistoryMonths:_t}}function no(t){if(!Ve(t))return[];const e=J(t.id),n=J(t.name),r=J(t.boardUrl),i=J(t.boardId);return!e||!r||!/^\d+$/.test(i)?[]:[{id:e,name:n||`Board ${i}`,boardUrl:r,boardId:i,enabled:!!t.enabled}]}function Ve(t){return typeof t=="object"&&t!==null}function J(t){return typeof t=="string"?t.trim():""}function ro(t){return typeof t=="string"&&/^#[0-9a-f]{6}$/i.test(t)}function io(t){const e=typeof t=="number"?t:typeof t=="string"?Number(t.trim()):NaN;return!Number.isInteger(e)||e<Vi||e>Yi?_t:e}
//# sourceMappingURL=content.js.map
