var _=r=>{throw TypeError(r)};var y=(r,e,t)=>e.has(r)||_("Cannot "+t);var k=(r,e,t)=>(y(r,e,"read from private field"),t?t.call(r):e.get(r)),j=(r,e,t)=>e.has(r)?_("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(r):e.set(r,t),O=(r,e,t,l)=>(y(r,e,"write to private field"),l?l.call(r,t):e.set(r,t),t);import{u as V}from"./m1e1f7d2091f136d9.BUO04UY1.js";import{a as B,i as C,n as S}from"./strings.BS2nv7ol.js";import{zu as L,zl as q}from"./m4b0a411a2715d124.C5NKtCo3.js";import{d as E,j as v,b as A,p as w,l as x,r as H,v as I}from"./mfe0bafd0e8f400a4.ovys91LS.js";import{K as N}from"./ma81f66c6d5f22377.CkBv0QqE.js";import{u as M,r as T}from"./m1acc306cb73853cd.m14O48G8.js";var g;class n{constructor(e){j(this,g);this.block=e,O(this,g,B("block"))}get id(){return`${k(this,g)}-${this.block.id}`}get classes(){return[]}}g=new WeakMap;class D extends n{render(){const{text:e,level:t,alignment:l}=this.block.data;return`
            <h${t} style="text-align: ${l};">${e}</h${t}>
        `}}const K=Object.freeze(Object.defineProperty({__proto__:null,default:D},Symbol.toStringTag,{value:"Module"}));class F extends n{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const G=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));class J extends n{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:l}=this.block.data,o=[];return e==="true"&&o.push("image-border"),t==="true"&&o.push("image-stretched"),l==="true"&&o.push("image-bg"),o}}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));class R extends n{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const U=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));class W extends n{render(){var o,a,s;const{withHeadings:e,content:t}=this.block.data;let l="";return e==="true"&&(l=`
                <thead>
                    <tr>
                        ${((a=(o=t==null?void 0:t[0])==null?void 0:o.map(i=>`<th>${i}</th>`))==null?void 0:a.join(""))??""}
                    </tr>
                </thead>
            `,t.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${l}
                    <tbody>
                        ${((s=t==null?void 0:t.map(i=>{var c;return`
                            <tr>${((c=i==null?void 0:i.map(p=>`<td>${p}</td>`))==null?void 0:c.join(""))??""}</tr>
                        `}))==null?void 0:s.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const X=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));class Y extends n{render(){const{service:e,source:t,embed:l,width:o=700,height:a=400,caption:s}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${a}px; flex-direction: column; overflow: hidden;">
                <iframe src="${l}" width="${o}" height="${a}" style="--width:${o}px;--height:${a}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${s?`<div class="caption">${s}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));class ee extends n{render(){return""}}const te=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));class re extends n{render(){const{text:e,caption:t,alignment:l}=this.block.data;return`
            <div class="text" style="text-align:${l}">${e}</div>
            <div class="caption">${t}</div>
        `}}const le=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));class oe extends n{render(){const{items:e,style:t}=this.block.data;return P(t==="ordered"?"ol":"ul",e)}}function P(r,e){return`
            <${r}>
                ${e.map(({content:t,items:l=[]})=>`<li><div>${t}</div>${P(r,l)}</li>`).join("")}
            </${r}>
        `}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));class se extends n{render(){const{items:e,style:t}=this.block.data,l=t==="ordered"?"ol":"ul";return`
            <${l}>
                ${e.map(({text:o,checked:a})=>`<li class="${a?"checked":""}">${C({path:a?L:q})}&nbsp;${o}</li>`).join("")}
            </${l}>
        `}}const ne=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"}));class ie extends n{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"}));class de extends n{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"}));class be extends n{render(){const{link:e,meta:{image:{url:t},title:l,description:o,keywords:a,site_name:s}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${l}</h4>
                    <p class="description">${o}</p>
                    <div class="keywords">${a}</div>
                    <div class="site">${s}</div>
                </div>
            </a>
        `}}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"}));class ge extends n{render(){const{name:e,bio:t,image:l}=this.block.data;return`
            <div class="card">
                <img src="${l.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${S(e)}</h5>
                    <p class="card-text">${S(t)}</p>
                </div>
            </div>
        `}}const he=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"})),z=Object.freeze(Object.defineProperty({__proto__:null,Author:he,alert:ce,checklist:ne,delimiter:te,embed:Z,header:K,image:Q,linkTool:fe,list:ae,paragraph:G,quote:le,raw:U,table:X,warning:ue},Symbol.toStringTag,{value:"Module"})),m={"call-out":r=>`<div class="tunes tunes-call-out">${r}</div>`,citation:r=>`<div class="tunes tunes-citation">${r}</div>`,details:r=>`<div class="tunes tunes-details">${r}</div>`},me=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),pe=Object.freeze(Object.defineProperty({__proto__:null,textVariant:me},Symbol.toStringTag,{value:"Module"}));function $e(r,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(pe,"textVariant")){const l=(m==null?void 0:m[(t=e.tunes)==null?void 0:t.textVariant])??null;if(l)return l(r)}return r}function ve(r,e){var o;if(!((o=r==null?void 0:r.blocks)!=null&&o.length))return"";const t=e<=0?r.blocks.length:e,l=[];for(let a=0;a<t;a++){const s=r.blocks[a];if(Object.hasOwn(z,s.type)){const i=z[s.type].default,c=new i(s);l.push(`
                <div id="${c.id}" class="block block-${s.type} ${c.classes.join(" ")} my-1">
                    ${$e(c.render(),s)}
                </div>
            `)}}return l.join("")??""}const _e={class:"editor-view-wrapper"},ye=["innerHTML"],Te=E({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(r){V(d=>({"02b1df16":M(l),"2390ea0a":M(o)}));const e=T(null),t=T(r.content.showMore);let l=r.rtl?"rtl":"ltr";const o=r.rtl?"right !important":"left";console.log(l);const a=v(()=>ve(r.content.content,t.value));console.log(r.content);const s=v(()=>t.value===0),i=v(()=>s.value?"Learn Less":"Learn More"),c=()=>{s.value?t.value=r.content.showMore:t.value=0},p=()=>{var u,b;(((b=(u=e.value)==null?void 0:u.querySelectorAll)==null?void 0:b.call(u,".block-embed"))??[]).forEach(h=>{const f=h.querySelector("iframe");f&&f.addEventListener("load",$=>{})})};return A(()=>{p()}),(d,u)=>{var b,h,f,$;return x(),w("div",_e,[H("div",{ref_key:"container",ref:e,innerHTML:a.value,class:"editor-view"},null,8,ye),((h=(b=d.content.content)==null?void 0:b.blocks)==null?void 0:h.length)>((f=d.content)==null?void 0:f.showMore)&&(($=d.content)==null?void 0:$.showMore)>0?(x(),w("div",{key:0,class:"toggle-button",onClick:c},N(i.value),1)):I("",!0)])}}});export{Te as _};
