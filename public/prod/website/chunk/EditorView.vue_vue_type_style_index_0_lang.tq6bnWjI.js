var _=a=>{throw TypeError(a)};var y=(a,e,t)=>e.has(a)||_("Cannot "+t);var k=(a,e,t)=>(y(a,e,"read from private field"),t?t.call(a):e.get(a)),j=(a,e,t)=>e.has(a)?_("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(a):e.set(a,t),O=(a,e,t,r)=>(y(a,e,"write to private field"),r?r.call(a,t):e.set(a,t),t);import{u as V}from"./m1e1f7d2091f136d9.0_893xPh.js";import{a as B,i as C,n as S}from"./strings.BS2nv7ol.js";import{zu as L,zl as q}from"./m4b0a411a2715d124.C5NKtCo3.js";import{l as E}from"./metadata.CBtC5BaK.js";import{d as A,j as v,b as H,p as w,l as x,r as I,v as N}from"./mfe0bafd0e8f400a4.BMCYjv9a.js";import{K as D}from"./ma81f66c6d5f22377.VjiFjatV.js";import{u as M,r as T}from"./m1acc306cb73853cd.gMxQLrou.js";var h;class n{constructor(e){j(this,h);this.block=e,O(this,h,B("block"))}get id(){return`${k(this,h)}-${this.block.id}`}get classes(){return[]}}h=new WeakMap;class K extends n{render(){const{text:e,level:t,alignment:r}=this.block.data;return`
            <h${t} style="text-align: ${r};">${e}</h${t}>
        `}}const F=Object.freeze(Object.defineProperty({__proto__:null,default:K},Symbol.toStringTag,{value:"Module"}));class G extends n{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const J=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));class Q extends n{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:r}=this.block.data,o=[];return e==="true"&&o.push("image-border"),t==="true"&&o.push("image-stretched"),r==="true"&&o.push("image-bg"),o}}const R=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"}));class U extends n{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const W=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));class X extends n{render(){var o,l,s;const{withHeadings:e,content:t}=this.block.data;let r="";return e==="true"&&(r=`
                <thead>
                    <tr>
                        ${((l=(o=t==null?void 0:t[0])==null?void 0:o.map(i=>`<th>${i}</th>`))==null?void 0:l.join(""))??""}
                    </tr>
                </thead>
            `,t.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${r}
                    <tbody>
                        ${((s=t==null?void 0:t.map(i=>{var d;return`
                            <tr>${((d=i==null?void 0:i.map(c=>`<td>${c}</td>`))==null?void 0:d.join(""))??""}</tr>
                        `}))==null?void 0:s.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));class Z extends n{render(){const{service:e,source:t,embed:r,width:o=700,height:l=400,caption:s}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${l}px; flex-direction: column; overflow: hidden;">
                <iframe src="${r}" width="${o}" height="${l}" style="--width:${o}px;--height:${l}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${s?`<div class="caption">${s}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));class te extends n{render(){return""}}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));class re extends n{render(){const{text:e,caption:t,alignment:r}=this.block.data;return`
            <div class="text" style="text-align:${r}">${e}</div>
            <div class="caption">${t}</div>
        `}}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));class le extends n{render(){const{items:e,style:t}=this.block.data;return P(t==="ordered"?"ol":"ul",e)}}function P(a,e){return`
            <${a}>
                ${e.map(({content:t,items:r=[]})=>`<li><div>${t}</div>${P(a,r)}</li>`).join("")}
            </${a}>
        `}const se=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));class ne extends n{render(){const{items:e,style:t}=this.block.data,r=t==="ordered"?"ol":"ul";return`
            <${r}>
                ${e.map(({text:o,checked:l})=>`<li class="${l?"checked":""}">${C({path:l?L:q})}&nbsp;${o}</li>`).join("")}
            </${r}>
        `}}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:ne},Symbol.toStringTag,{value:"Module"}));class de extends n{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"}));class ue extends n{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const be=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));class fe extends n{render(){const{link:e,meta:{image:{url:t},title:r,description:o,keywords:l,site_name:s}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${r}</h4>
                    <p class="description">${o}</p>
                    <div class="keywords">${l}</div>
                    <div class="site">${s}</div>
                </div>
            </a>
        `}}const ge=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"}));class he extends n{render(){const{name:e,bio:t,image:r}=this.block.data;return`
            <div class="card">
                <img src="${r.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${S(e)}</h5>
                    <p class="card-text">${S(t)}</p>
                </div>
            </div>
        `}}const me=Object.freeze(Object.defineProperty({__proto__:null,default:he},Symbol.toStringTag,{value:"Module"})),z=Object.freeze(Object.defineProperty({__proto__:null,Author:me,alert:ce,checklist:ie,delimiter:ae,embed:ee,header:F,image:R,linkTool:ge,list:se,paragraph:J,quote:oe,raw:W,table:Y,warning:be},Symbol.toStringTag,{value:"Module"})),p={"call-out":a=>`<div class="tunes tunes-call-out">${a}</div>`,citation:a=>`<div class="tunes tunes-citation">${a}</div>`,details:a=>`<div class="tunes tunes-details">${a}</div>`},pe=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),$e=Object.freeze(Object.defineProperty({__proto__:null,textVariant:pe},Symbol.toStringTag,{value:"Module"}));function ve(a,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn($e,"textVariant")){const r=(p==null?void 0:p[(t=e.tunes)==null?void 0:t.textVariant])??null;if(r)return r(a)}return a}function _e(a,e){var o;if(!((o=a==null?void 0:a.blocks)!=null&&o.length))return"";const t=e<=0?a.blocks.length:e,r=[];for(let l=0;l<t;l++){const s=a.blocks[l];if(Object.hasOwn(z,s.type)){const i=z[s.type].default,d=new i(s),c=E()==="ar"?"fade-left":"fade-right";r.push(`
                <div id="${d.id}" class="block block-${s.type} ${d.classes.join(" ")} my-1 aos-init aos-animate" data-aos="${c}" data-aos-duration="1000">
                    ${ve(d.render(),s)}
                </div>
            `)}}return r.join("")??""}const ye={class:"editor-view-wrapper"},ke=["innerHTML"],Pe=A({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(a){V(u=>({"02b1df16":M(r),"2390ea0a":M(o)}));const e=T(null),t=T(a.content.showMore);let r=a.rtl?"rtl":"ltr";const o=a.rtl?"right !important":"left";console.log(r);const l=v(()=>_e(a.content.content,t.value));console.log(a.content);const s=v(()=>t.value===0),i=v(()=>s.value?"Learn Less":"Learn More"),d=()=>{s.value?t.value=a.content.showMore:t.value=0},c=()=>{var b,f;(((f=(b=e.value)==null?void 0:b.querySelectorAll)==null?void 0:f.call(b,".block-embed"))??[]).forEach(m=>{const g=m.querySelector("iframe");g&&g.addEventListener("load",$=>{})})};return H(()=>{c()}),(u,b)=>{var f,m,g,$;return x(),w("div",ye,[I("div",{ref_key:"container",ref:e,innerHTML:l.value,class:"editor-view"},null,8,ke),((m=(f=u.content.content)==null?void 0:f.blocks)==null?void 0:m.length)>((g=u.content)==null?void 0:g.showMore)&&(($=u.content)==null?void 0:$.showMore)>0?(x(),w("div",{key:0,class:"toggle-button",onClick:d},D(i.value),1)):N("",!0)])}}});export{Pe as _};
