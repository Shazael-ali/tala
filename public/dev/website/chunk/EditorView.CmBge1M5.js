var v=r=>{throw TypeError(r)};var y=(r,e,t)=>e.has(r)||v("Cannot "+t);var j=(r,e,t)=>(y(r,e,"read from private field"),t?t.call(r):e.get(r)),k=(r,e,t)=>e.has(r)?v("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(r):e.set(r,t),S=(r,e,t,o)=>(y(r,e,"write to private field"),o?o.call(r,t):e.set(r,t),t);import{u as E}from"./m1e1f7d2091f136d9.Cb10EGmn.js";import{a as B,i as C,n as x}from"./strings.BS2nv7ol.js";import{zu as L,zl as q}from"./m4b0a411a2715d124.C5NKtCo3.js";import{l as A}from"./metadata.CBtC5BaK.js";import{u as O,r as w}from"./m1acc306cb73853cd.gMxQLrou.js";import{d as H,j as m,b as I,p as M,l as T,r as N,v as D}from"./mfe0bafd0e8f400a4.CG5i71DN.js";import{_ as K}from"./_plugin-vue_export-helper.DlAUqK2U.js";import{K as F}from"./ma81f66c6d5f22377.VjiFjatV.js";var u;class i{constructor(e){k(this,u);this.block=e,S(this,u,B("block"))}get id(){return`${j(this,u)}-${this.block.id}`}get classes(){return[]}}u=new WeakMap;class G extends i{render(){const{text:e,level:t,alignment:o}=this.block.data;return`
            <h${t} style="text-align: ${o};">${e}</h${t}>
        `}}const J=Object.freeze(Object.defineProperty({__proto__:null,default:G},Symbol.toStringTag,{value:"Module"}));class Q extends i{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const R=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"}));class U extends i{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:o}=this.block.data,a=[];return e==="true"&&a.push("image-border"),t==="true"&&a.push("image-stretched"),o==="true"&&a.push("image-bg"),a}}const W=Object.freeze(Object.defineProperty({__proto__:null,default:U},Symbol.toStringTag,{value:"Module"}));class X extends i{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const Y=Object.freeze(Object.defineProperty({__proto__:null,default:X},Symbol.toStringTag,{value:"Module"}));class Z extends i{render(){var a,l,n;const{withHeadings:e,content:t}=this.block.data;let o="";return e==="true"&&(o=`
                <thead>
                    <tr>
                        ${((l=(a=t==null?void 0:t[0])==null?void 0:a.map(s=>`<th>${s}</th>`))==null?void 0:l.join(""))??""}
                    </tr>
                </thead>
            `,t.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${o}
                    <tbody>
                        ${((n=t==null?void 0:t.map(s=>{var d;return`
                            <tr>${((d=s==null?void 0:s.map(c=>`<td>${c}</td>`))==null?void 0:d.join(""))??""}</tr>
                        `}))==null?void 0:n.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const ee=Object.freeze(Object.defineProperty({__proto__:null,default:Z},Symbol.toStringTag,{value:"Module"}));class te extends i{render(){const{service:e,source:t,embed:o,width:a=700,height:l=400,caption:n}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${l}px; flex-direction: column; overflow: hidden;">
                <iframe src="${o}" width="${a}" height="${l}" style="--width:${a}px;--height:${l}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${n?`<div class="caption">${n}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const re=Object.freeze(Object.defineProperty({__proto__:null,default:te},Symbol.toStringTag,{value:"Module"}));class oe extends i{render(){return""}}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));class le extends i{render(){const{text:e,caption:t,alignment:o}=this.block.data;return`
            <div class="text" style="text-align:${o}">${e}</div>
            <div class="caption">${t}</div>
        `}}const ne=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));class se extends i{render(){const{items:e,style:t}=this.block.data;return P(t==="ordered"?"ol":"ul",e)}}function P(r,e){return`
            <${r}>
                ${e.map(({content:t,items:o=[]})=>`<li><div>${t}</div>${P(r,o)}</li>`).join("")}
            </${r}>
        `}const ie=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"}));class de extends i{render(){const{items:e,style:t}=this.block.data,o=t==="ordered"?"ol":"ul";return`
            <${o}>
                ${e.map(({text:a,checked:l})=>`<li class="${l?"checked":""}">${C({path:l?L:q})}&nbsp;${a}</li>`).join("")}
            </${o}>
        `}}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"}));class ue extends i{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const be=Object.freeze(Object.defineProperty({__proto__:null,default:ue},Symbol.toStringTag,{value:"Module"}));class fe extends i{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const ge=Object.freeze(Object.defineProperty({__proto__:null,default:fe},Symbol.toStringTag,{value:"Module"}));class me extends i{render(){const{link:e,meta:{image:{url:t},title:o,description:a,keywords:l,site_name:n}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${o}</h4>
                    <p class="description">${a}</p>
                    <div class="keywords">${l}</div>
                    <div class="site">${n}</div>
                </div>
            </a>
        `}}const he=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"}));class pe extends i{render(){const{name:e,bio:t,image:o}=this.block.data;return`
            <div class="card">
                <img src="${o.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${x(e)}</h5>
                    <p class="card-text">${x(t)}</p>
                </div>
            </div>
        `}}const _e=Object.freeze(Object.defineProperty({__proto__:null,default:pe},Symbol.toStringTag,{value:"Module"})),z=Object.freeze(Object.defineProperty({__proto__:null,Author:_e,alert:be,checklist:ce,delimiter:ae,embed:re,header:J,image:W,linkTool:he,list:ie,paragraph:R,quote:ne,raw:Y,table:ee,warning:ge},Symbol.toStringTag,{value:"Module"})),f={"call-out":r=>`<div class="tunes tunes-call-out">${r}</div>`,citation:r=>`<div class="tunes tunes-citation">${r}</div>`,details:r=>`<div class="tunes tunes-details">${r}</div>`},$e=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),ve=Object.freeze(Object.defineProperty({__proto__:null,textVariant:$e},Symbol.toStringTag,{value:"Module"}));function ye(r,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn(ve,"textVariant")){const o=(f==null?void 0:f[(t=e.tunes)==null?void 0:t.textVariant])??null;if(o)return o(r)}return r}function je(r,e){var a;if(!((a=r==null?void 0:r.blocks)!=null&&a.length))return"";const t=e<=0?r.blocks.length:e,o=[];for(let l=0;l<t;l++){const n=r.blocks[l];if(Object.hasOwn(z,n.type)){const s=z[n.type].default,d=new s(n),c=A()==="ar"?"fade-left":"fade-right";o.push(`
                <div id="${d.id}" class="block block-${n.type} ${d.classes.join(" ")} my-1 aos-init aos-animate" data-aos="${c}" data-aos-duration="1000">
                    ${ye(d.render(),n)}
                </div>
            `)}}return o.join("")??""}const ke=H({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(r,{expose:e}){e(),E(g=>({"02b1df16":O(a),"2390ea0a":O(l)}));const t=w(null),o=w(r.content.showMore);let a=r.rtl?"rtl":"ltr";const l=r.rtl?"right !important":"left";console.log(a);const n=m(()=>je(r.content.content,o.value));console.log(r.content);const s=m(()=>o.value===0),d=m(()=>s.value?"Learn Less":"Learn More"),c=()=>{s.value?o.value=r.content.showMore:o.value=0},h=()=>{var b,_;(((_=(b=t.value)==null?void 0:b.querySelectorAll)==null?void 0:_.call(b,".block-embed"))??[]).forEach(V=>{const $=V.querySelector("iframe");$&&$.addEventListener("load",we=>{})})};I(()=>{h()});const p={container:t,currentShowCount:o,get direction(){return a},set direction(g){a=g},align:l,html:n,isShowingAll:s,buttonText:d,toggleShowMore:c,adjustEmbedIframes:h};return Object.defineProperty(p,"__isScriptSetup",{enumerable:!1,value:!0}),p}}),Se={class:"editor-view-wrapper"},xe=["innerHTML"];function Oe(r,e,t,o,a,l){var n,s,d,c;return T(),M("div",Se,[N("div",{ref:"container",innerHTML:o.html,class:"editor-view"},null,8,xe),((s=(n=t.content.content)==null?void 0:n.blocks)==null?void 0:s.length)>((d=t.content)==null?void 0:d.showMore)&&((c=t.content)==null?void 0:c.showMore)>0?(T(),M("div",{key:0,class:"toggle-button",onClick:o.toggleShowMore},F(o.buttonText),1)):D("",!0)])}const qe=K(ke,[["render",Oe],["__file","EditorView.vue"]]);export{qe as E};
//# sourceMappingURL=EditorView.CmBge1M5.js.map
