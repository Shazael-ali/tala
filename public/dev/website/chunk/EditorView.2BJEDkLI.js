var x=e=>{throw TypeError(e)};var j=(e,t,r)=>t.has(e)||x("Cannot "+r);var k=(e,t,r)=>(j(e,t,"read from private field"),r?r.call(e):t.get(e)),O=(e,t,r)=>t.has(e)?x("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),w=(e,t,r,o)=>(j(e,t,"write to private field"),o?o.call(e,r):t.set(e,r),r);import{u as I}from"./m1e1f7d2091f136d9.ChsjImJJ.js";import{zu as V,zl as E}from"./m4b0a411a2715d124.C5NKtCo3.js";import{r as S,u as M}from"./m1acc306cb73853cd.wWmbemV9.js";import{d as L,h as _,b as q,l as T,j as z,m as H,t as A}from"./mfe0bafd0e8f400a4.D4KV-U7M.js";import{_ as N}from"./_plugin-vue_export-helper.DlAUqK2U.js";import{K as D}from"./ma81f66c6d5f22377.CkBv0QqE.js";const p=(e,t)=>(e=Math.ceil(e),t=Math.floor(t),Math.floor(Math.random()*(t-e+1)+e)),K=(e="id")=>`${e}-${p(1e3,9999)}-${p(1e5,999999)}-${p(1e3,9999)}-${p(1e6,9999999)}-${p(1e3,9999)}-${p(1e7,99999999)}`;function P(e,t=!1){if(typeof e>"u"||e===null)return"";var r=t||typeof t>"u"?"<br />":"<br>";return(e+"").replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,"$1"+r+"$2")}function U(e){const{path:t,size:r,viewBox:o,attrs:s,color:a}={size:24,viewBox:"0 0 24 24",attrs:{},...e??{}},l=Object.keys(s).map(n=>`${n}="${s[n]}"`).join(" ");return Object.hasOwn(s,"style")&&s.style.includes("--r")&&(s.style+="transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));"),`
	<svg
		width="${r}"
		height="${r}"
		viewBox="${o}"
		class="${`${a?"text":"default"}-${a??"color"}`}"
		${l}
	>
		<path d="${t}" style="fill: currentColor" />
	</svg>
	`}const Ve=e=>{if(/^rgba/.test(e)){const t=e.replace(/^rgba?\(|\s+|\)$/g,"").split(",");let r=`#${((1<<24)+(parseInt(t[0],10)<<16)+(parseInt(t[1],10)<<8)+parseInt(t[2],10)).toString(16).slice(1)}`;if(t[4]){const s=(Math.round(255)+65536).toString(16).substr(-2).toUpperCase();r+=s}return r}return e},Ee=e=>{const t=s=>{const a={hex:s};let l=a.hex.substring(1),n=parseInt(l.substring(0,2),16)/255,i=parseInt(l.substring(2,4),16)/255,d=parseInt(l.substring(4,6),16)/255,f=Math.max.apply(Math,[n,i,d]),b=Math.min.apply(Math,[n,i,d]),h=f-b,u=0,g=f,m=0;return g>0&&(m=h/g,m>0&&(n==f?(u=60*((i-b-(d-b))/h),u<0&&(u+=360)):i==f?u=120+60*((d-b-(n-b))/h):d==f&&(u=240+60*((n-b-(i-b))/h)))),a.chroma=h,a.hue=u,a.sat=m,a.val=g,a.luma=.3*n+.59*i+.11*d,a.red=parseInt(l.substring(0,2),16),a.green=parseInt(l.substring(2,4),16),a.blue=parseInt(l.substring(4,6),16),a},r=s=>s.sort(function(a,l){return a.luma-l.luma}),o=[];return e.forEach(s=>{o.push(t(s))}),r(o)};var $;class c{constructor(t){O(this,$);this.block=t,w(this,$,K("block"))}get id(){return`${k(this,$)}-${this.block.id}`}get classes(){return[]}}$=new WeakMap;class F extends c{render(){const{text:t,level:r,alignment:o}=this.block.data;return`
            <h${r} style="text-align: ${o};">${t}</h${r}>
        `}}const G=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));class J extends c{render(){const{text:t,alignment:r}=this.block.data;return`
            <p style="text-align: ${r};">${t}</p>
        `}}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));class R extends c{render(){const{file:t,caption:r}=this.block.data;return`
            <figure class="figure" data-size="${t.size}" data-width="${t.width}" data-height="${t.height}" data-mime="${t.mime}" data-bit="${t.bit}">
                <img src="${t.url}" alt="${r||t.url}" style="max-width: 100%;" >
                ${r&&`<figcaption>${r}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:t,stretched:r,withBackground:o}=this.block.data,s=[];return t==="true"&&s.push("image-border"),r==="true"&&s.push("image-stretched"),o==="true"&&s.push("image-bg"),s}}const W=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));class X extends c{render(){const{html:t}=this.block.data;return`
            ${t}
        `}}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));class Z extends c{render(){var s,a,l;const{withHeadings:t,content:r}=this.block.data;let o="";return t==="true"&&(o=`
                <thead>
                    <tr>
                        ${((a=(s=r==null?void 0:r[0])==null?void 0:s.map(n=>`<th>${n}</th>`))==null?void 0:a.join(""))??""}
                    </tr>
                </thead>
            `,r.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${o}
                    <tbody>
                        ${((l=r==null?void 0:r.map(n=>{var i;return`
                            <tr>${((i=n==null?void 0:n.map(d=>`<td>${d}</td>`))==null?void 0:i.join(""))??""}</tr>
                        `}))==null?void 0:l.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));class te extends c{render(){const{service:t,source:r,embed:o,width:s=700,height:a=400,caption:l}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${a}px; flex-direction: column; overflow: hidden;">
                <iframe src="${o}" width="${s}" height="${a}" style="--width:${s}px;--height:${a}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${r}"></iframe>
                ${l?`<div class="caption">${l}</div>`:""}
            </div>
        `}get classes(){const{service:t}=this.block.data;return[t]}}const re=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));class oe extends c{render(){return""}}const se=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));class ae extends c{render(){const{text:t,caption:r,alignment:o}=this.block.data;return`
            <div class="text" style="text-align:${o}">${t}</div>
            <div class="caption">${r}</div>
        `}}const le=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));class ne extends c{render(){const{items:t,style:r}=this.block.data;return C(r==="ordered"?"ol":"ul",t)}}function C(e,t){return`
            <${e}>
                ${t.map(({content:r,items:o=[]})=>`<li><div>${r}</div>${C(e,o)}</li>`).join("")}
            </${e}>
        `}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));class ce extends c{render(){const{items:t,style:r}=this.block.data,o=r==="ordered"?"ol":"ul";return`
            <${o}>
                ${t.map(({text:s,checked:a})=>`<li class="${a?"checked":""}">${U({path:a?V:E})}&nbsp;${s}</li>`).join("")}
            </${o}>
        `}}const de=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"}));class ue extends c{render(){const{type:t,message:r}=this.block.data;return`
            <div class="alert alert-${t}">${r}</div>
        `}}const be=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));class he extends c{render(){const{title:t,message:r}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${t}</h3>
                <p>${r}</p>
            </div>
        `}}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"}));class ge extends c{render(){const{link:t,meta:{image:{url:r},title:o,description:s,keywords:a,site_name:l}}=this.block.data;return`
            <a href="${t}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${r});"></div>
                <div class="info">
                    <h4 class="title">${o}</h4>
                    <p class="description">${s}</p>
                    <div class="keywords">${a}</div>
                    <div class="site">${l}</div>
                </div>
            </a>
        `}}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"}));class me extends c{render(){const{name:t,bio:r,image:o}=this.block.data;return`
            <div class="card">
                <img src="${o.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${P(t)}</h5>
                    <p class="card-text">${P(r)}</p>
                </div>
            </div>
        `}}const $e=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})),B=Object.freeze(Object.defineProperty({__proto__:null,Author:$e,alert:be,checklist:de,delimiter:se,embed:re,header:G,image:W,linkTool:pe,list:ie,paragraph:Q,quote:le,raw:Y,table:ee,warning:fe},Symbol.toStringTag,{value:"Module"})),v={"call-out":e=>`<div class="tunes tunes-call-out">${e}</div>`,citation:e=>`<div class="tunes tunes-citation">${e}</div>`,details:e=>`<div class="tunes tunes-details">${e}</div>`},ve=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),_e=Object.freeze(Object.defineProperty({__proto__:null,textVariant:ve},Symbol.toStringTag,{value:"Module"}));function ye(e,t){var r;if(Object.hasOwn(t.tunes,"textVariant")&&Object.hasOwn(_e,"textVariant")){const o=(v==null?void 0:v[(r=t.tunes)==null?void 0:r.textVariant])??null;if(o)return o(e)}return e}function xe(e,t){var s;if(!((s=e==null?void 0:e.blocks)!=null&&s.length))return"";const r=t<=0?e.blocks.length:t,o=[];for(let a=0;a<r;a++){const l=e.blocks[a];if(Object.hasOwn(B,l.type)){const n=B[l.type].default,i=new n(l);o.push(`
                <div id="${i.id}" class="block block-${l.type} ${i.classes.join(" ")} my-1">
                    ${ye(i.render(),l)}
                </div>
            `)}}return o.join("")??""}const je=L({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(e,{expose:t}){t(),I(h=>({"02b1df16":M(s),"2390ea0a":M(a)}));const r=S(null),o=S(e.content.showMore);let s=e.rtl?"rtl":"ltr";const a=e.rtl?"right !important":"left";console.log(s);const l=_(()=>xe(e.content.content,o.value));console.log(e.content);const n=_(()=>o.value===0),i=_(()=>n.value?"Learn Less":"Learn More"),d=()=>{n.value?o.value=e.content.showMore:o.value=0},f=()=>{var u,g;(((g=(u=r.value)==null?void 0:u.querySelectorAll)==null?void 0:g.call(u,".block-embed"))??[]).forEach(m=>{const y=m.querySelector("iframe");y&&y.addEventListener("load",Se=>{})})};q(()=>{f()});const b={container:r,currentShowCount:o,get direction(){return s},set direction(h){s=h},align:a,html:l,isShowingAll:n,buttonText:i,toggleShowMore:d,adjustEmbedIframes:f};return Object.defineProperty(b,"__isScriptSetup",{enumerable:!1,value:!0}),b}}),ke={class:"editor-view-wrapper"},Oe=["innerHTML"];function we(e,t,r,o,s,a){var l,n,i,d;return z(),T("div",ke,[H("div",{ref:"container",innerHTML:o.html,class:"editor-view"},null,8,Oe),((n=(l=r.content.content)==null?void 0:l.blocks)==null?void 0:n.length)>((i=r.content)==null?void 0:i.showMore)&&((d=r.content)==null?void 0:d.showMore)>0?(z(),T("div",{key:0,class:"toggle-button",onClick:o.toggleShowMore},D(o.buttonText),1)):A("",!0)])}const Le=N(je,[["render",we],["__file","EditorView.vue"]]);export{Le as E,Ve as r,Ee as s};
//# sourceMappingURL=EditorView.2BJEDkLI.js.map
