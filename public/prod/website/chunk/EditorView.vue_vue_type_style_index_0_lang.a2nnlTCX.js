var _=t=>{throw TypeError(t)};var j=(t,e,r)=>e.has(t)||_("Cannot "+r);var k=(t,e,r)=>(j(t,e,"read from private field"),r?r.call(t):e.get(t)),x=(t,e,r)=>e.has(t)?_("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,r),O=(t,e,r,a)=>(j(t,e,"write to private field"),a?a.call(t,r):e.set(t,r),r);import{u as C}from"./m1e1f7d2091f136d9.B95UFhBN.js";import{zu as I,zl as V}from"./m4b0a411a2715d124.C5NKtCo3.js";import{d as L,h as y,b as E,l as w,j as S,m as q,t as H}from"./mfe0bafd0e8f400a4.D1Bk_MP8.js";import{K as A}from"./ma81f66c6d5f22377.CkBv0QqE.js";import{r as M,u as T}from"./m1acc306cb73853cd.wWmbemV9.js";const $=(t,e)=>(t=Math.ceil(t),e=Math.floor(e),Math.floor(Math.random()*(e-t+1)+t)),N=(t="id")=>`${t}-${$(1e3,9999)}-${$(1e5,999999)}-${$(1e3,9999)}-${$(1e6,9999999)}-${$(1e3,9999)}-${$(1e7,99999999)}`;function z(t,e=!1){if(typeof t>"u"||t===null)return"";var r=e||typeof e>"u"?"<br />":"<br>";return(t+"").replace(/([^>\r\n]?)(\r\n|\n\r|\r|\n)/g,"$1"+r+"$2")}function D(t){const{path:e,size:r,viewBox:a,attrs:s,color:l}={size:24,viewBox:"0 0 24 24",attrs:{},...t??{}},o=Object.keys(s).map(n=>`${n}="${s[n]}"`).join(" ");return Object.hasOwn(s,"style")&&s.style.includes("--r")&&(s.style+="transform: rotate(var(--r, 0deg)) scale(var(--sx, 1), var(--sy, 1));"),`
	<svg
		width="${r}"
		height="${r}"
		viewBox="${a}"
		class="${`${l?"text":"default"}-${l??"color"}`}"
		${o}
	>
		<path d="${e}" style="fill: currentColor" />
	</svg>
	`}const Te=t=>{if(/^rgba/.test(t)){const e=t.replace(/^rgba?\(|\s+|\)$/g,"").split(",");let r=`#${((1<<24)+(parseInt(e[0],10)<<16)+(parseInt(e[1],10)<<8)+parseInt(e[2],10)).toString(16).slice(1)}`;if(e[4]){const s=(Math.round(255)+65536).toString(16).substr(-2).toUpperCase();r+=s}return r}return t},ze=t=>{const e=s=>{const l={hex:s};let o=l.hex.substring(1),n=parseInt(o.substring(0,2),16)/255,i=parseInt(o.substring(2,4),16)/255,f=parseInt(o.substring(4,6),16)/255,u=Math.max.apply(Math,[n,i,f]),d=Math.min.apply(Math,[n,i,f]),b=u-d,h=0,g=u,p=0;return g>0&&(p=b/g,p>0&&(n==u?(h=60*((i-d-(f-d))/b),h<0&&(h+=360)):i==u?h=120+60*((f-d-(n-d))/b):f==u&&(h=240+60*((n-d-(i-d))/b)))),l.chroma=b,l.hue=h,l.sat=p,l.val=g,l.luma=.3*n+.59*i+.11*f,l.red=parseInt(o.substring(0,2),16),l.green=parseInt(o.substring(2,4),16),l.blue=parseInt(o.substring(4,6),16),l},r=s=>s.sort(function(l,o){return l.luma-o.luma}),a=[];return t.forEach(s=>{a.push(e(s))}),r(a)};var m;class c{constructor(e){x(this,m);this.block=e,O(this,m,N("block"))}get id(){return`${k(this,m)}-${this.block.id}`}get classes(){return[]}}m=new WeakMap;class K extends c{render(){const{text:e,level:r,alignment:a}=this.block.data;return`
            <h${r} style="text-align: ${a};">${e}</h${r}>
        `}}const U=Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"}));class F extends c{render(){const{text:e,alignment:r}=this.block.data;return`
            <p style="text-align: ${r};">${e}</p>
        `}}const G=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));class J extends c{render(){const{file:e,caption:r}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${r||e.url}" style="max-width: 100%;" >
                ${r&&`<figcaption>${r}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:r,withBackground:a}=this.block.data,s=[];return e==="true"&&s.push("image-border"),r==="true"&&s.push("image-stretched"),a==="true"&&s.push("image-bg"),s}}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));class R extends c{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const W=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));class X extends c{render(){var s,l,o;const{withHeadings:e,content:r}=this.block.data;let a="";return e==="true"&&(a=`
                <thead>
                    <tr>
                        ${((l=(s=r==null?void 0:r[0])==null?void 0:s.map(n=>`<th>${n}</th>`))==null?void 0:l.join(""))??""}
                    </tr>
                </thead>
            `,r.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${a}
                    <tbody>
                        ${((o=r==null?void 0:r.map(n=>{var i;return`
                            <tr>${((i=n==null?void 0:n.map(f=>`<td>${f}</td>`))==null?void 0:i.join(""))??""}</tr>
                        `}))==null?void 0:o.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));class Z extends c{render(){const{service:e,source:r,embed:a,width:s=700,height:l=400,caption:o}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${l}px; flex-direction: column; overflow: hidden;">
                <iframe src="${a}" width="${s}" height="${l}" style="--width:${s}px;--height:${l}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${r}"></iframe>
                ${o?`<div class="caption">${o}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));class te extends c{render(){return""}}const re=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));class ae extends c{render(){const{text:e,caption:r,alignment:a}=this.block.data;return`
            <div class="text" style="text-align:${a}">${e}</div>
            <div class="caption">${r}</div>
        `}}const se=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));class le extends c{render(){const{items:e,style:r}=this.block.data;return B(r==="ordered"?"ol":"ul",e)}}function B(t,e){return`
            <${t}>
                ${e.map(({content:r,items:a=[]})=>`<li><div>${r}</div>${B(t,a)}</li>`).join("")}
            </${t}>
        `}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));class ne extends c{render(){const{items:e,style:r}=this.block.data,a=r==="ordered"?"ol":"ul";return`
            <${a}>
                ${e.map(({text:s,checked:l})=>`<li class="${l?"checked":""}">${D({path:l?I:V})}&nbsp;${s}</li>`).join("")}
            </${a}>
        `}}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));class ce extends c{render(){const{type:e,message:r}=this.block.data;return`
            <div class="alert alert-${e}">${r}</div>
        `}}const de=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"}));class ue extends c{render(){const{title:e,message:r}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${r}</p>
            </div>
        `}}const be=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));class he extends c{render(){const{link:e,meta:{image:{url:r},title:a,description:s,keywords:l,site_name:o}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${r});"></div>
                <div class="info">
                    <h4 class="title">${a}</h4>
                    <p class="description">${s}</p>
                    <div class="keywords">${l}</div>
                    <div class="site">${o}</div>
                </div>
            </a>
        `}}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"}));class ge extends c{render(){const{name:e,bio:r,image:a}=this.block.data;return`
            <div class="card">
                <img src="${a.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${z(e)}</h5>
                    <p class="card-text">${z(r)}</p>
                </div>
            </div>
        `}}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),P=Object.freeze(Object.defineProperty({__proto__:null,Author:pe,alert:de,checklist:ie,delimiter:re,embed:ee,header:U,image:Q,linkTool:fe,list:oe,paragraph:G,quote:se,raw:W,table:Y,warning:be},Symbol.toStringTag,{value:"Module"})),v={"call-out":t=>`<div class="tunes tunes-call-out">${t}</div>`,citation:t=>`<div class="tunes tunes-citation">${t}</div>`,details:t=>`<div class="tunes tunes-details">${t}</div>`},$e=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"})),me=Object.freeze(Object.defineProperty({__proto__:null,textVariant:$e},Symbol.toStringTag,{value:"Module"}));function ve(t,e){var r;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(me,"textVariant")){const a=(v==null?void 0:v[(r=e.tunes)==null?void 0:r.textVariant])??null;if(a)return a(t)}return t}function ye(t,e){var s;if(!((s=t==null?void 0:t.blocks)!=null&&s.length))return"";const r=e<=0?t.blocks.length:e,a=[];for(let l=0;l<r;l++){const o=t.blocks[l];if(Object.hasOwn(P,o.type)){const n=P[o.type].default,i=new n(o);a.push(`
                <div id="${i.id}" class="block block-${o.type} ${i.classes.join(" ")} my-1">
                    ${ve(i.render(),o)}
                </div>
            `)}}return a.join("")??""}const _e={class:"editor-view-wrapper"},je=["innerHTML"],Pe=L({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(t){C(u=>({"02b1df16":T(a),"2390ea0a":T(s)}));const e=M(null),r=M(t.content.showMore);let a=t.rtl?"rtl":"ltr";const s=t.rtl?"right !important":"left";console.log(a);const l=y(()=>ye(t.content.content,r.value));console.log(t.content);const o=y(()=>r.value===0),n=y(()=>o.value?"Learn Less":"Learn More"),i=()=>{o.value?r.value=t.content.showMore:r.value=0},f=()=>{var d,b;(((b=(d=e.value)==null?void 0:d.querySelectorAll)==null?void 0:b.call(d,".block-embed"))??[]).forEach(h=>{const g=h.querySelector("iframe");g&&g.addEventListener("load",p=>{})})};return E(()=>{f()}),(u,d)=>{var b,h,g,p;return S(),w("div",_e,[q("div",{ref_key:"container",ref:e,innerHTML:l.value,class:"editor-view"},null,8,je),((h=(b=u.content.content)==null?void 0:b.blocks)==null?void 0:h.length)>((g=u.content)==null?void 0:g.showMore)&&((p=u.content)==null?void 0:p.showMore)>0?(S(),w("div",{key:0,class:"toggle-button",onClick:i},A(n.value),1)):H("",!0)])}}});export{Pe as _,Te as r,ze as s};
