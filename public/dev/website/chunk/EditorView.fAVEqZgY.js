var v=r=>{throw TypeError(r)};var y=(r,e,t)=>e.has(r)||v("Cannot "+t);var j=(r,e,t)=>(y(r,e,"read from private field"),t?t.call(r):e.get(r)),k=(r,e,t)=>e.has(r)?v("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(r):e.set(r,t),S=(r,e,t,o)=>(y(r,e,"write to private field"),o?o.call(r,t):e.set(r,t),t);import{u as E}from"./m1e1f7d2091f136d9.9rMVWNtK.js";import{a as B,i as C,n as x}from"./strings.BS2nv7ol.js";import{zu as L,zl as q}from"./m4b0a411a2715d124.C5NKtCo3.js";import{u as O,r as w}from"./m1acc306cb73853cd.m14O48G8.js";import{d as A,j as h,b as H,p as M,l as T,r as I,v as N}from"./mfe0bafd0e8f400a4.CbrUkUWr.js";import{_ as D}from"./_plugin-vue_export-helper.DlAUqK2U.js";import{K}from"./ma81f66c6d5f22377.CkBv0QqE.js";var u;class i{constructor(e){k(this,u);this.block=e,S(this,u,B("block"))}get id(){return`${j(this,u)}-${this.block.id}`}get classes(){return[]}}u=new WeakMap;class F extends i{render(){const{text:e,level:t,alignment:o}=this.block.data;return`
            <h${t} style="text-align: ${o};">${e}</h${t}>
        `}}const G=Object.freeze(Object.defineProperty({__proto__:null,default:F},Symbol.toStringTag,{value:"Module"}));class J extends i{render(){const{text:e,alignment:t}=this.block.data;return`
            <p style="text-align: ${t};">${e}</p>
        `}}const Q=Object.freeze(Object.defineProperty({__proto__:null,default:J},Symbol.toStringTag,{value:"Module"}));class R extends i{render(){const{file:e,caption:t}=this.block.data;return`
            <figure class="figure" data-size="${e.size}" data-width="${e.width}" data-height="${e.height}" data-mime="${e.mime}" data-bit="${e.bit}">
                <img src="${e.url}" alt="${t||e.url}" style="max-width: 100%;" >
                ${t&&`<figcaption>${t}</figcaption>`||""}
            </figure>
        `}get classes(){const{withBorder:e,stretched:t,withBackground:o}=this.block.data,l=[];return e==="true"&&l.push("image-border"),t==="true"&&l.push("image-stretched"),o==="true"&&l.push("image-bg"),l}}const U=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"}));class W extends i{render(){const{html:e}=this.block.data;return`
            ${e}
        `}}const X=Object.freeze(Object.defineProperty({__proto__:null,default:W},Symbol.toStringTag,{value:"Module"}));class Y extends i{render(){var l,a,s;const{withHeadings:e,content:t}=this.block.data;let o="";return e==="true"&&(o=`
                <thead>
                    <tr>
                        ${((a=(l=t==null?void 0:t[0])==null?void 0:l.map(n=>`<th>${n}</th>`))==null?void 0:a.join(""))??""}
                    </tr>
                </thead>
            `,t.splice(0,1)),`
            <div class="table-responsive">
                <table class="table table-bordered table-hover">
                    ${o}
                    <tbody>
                        ${((s=t==null?void 0:t.map(n=>{var c;return`
                            <tr>${((c=n==null?void 0:n.map(d=>`<td>${d}</td>`))==null?void 0:c.join(""))??""}</tr>
                        `}))==null?void 0:s.join(""))??""}
                    </tbody>
                </table>
            </div>
        `}}const Z=Object.freeze(Object.defineProperty({__proto__:null,default:Y},Symbol.toStringTag,{value:"Module"}));class ee extends i{render(){const{service:e,source:t,embed:o,width:l=700,height:a=400,caption:s}=this.block.data;return`
            <div style="display: flex; width: 100%; height: ${a}px; flex-direction: column; overflow: hidden;">
                <iframe src="${o}" width="${l}" height="${a}" style="--width:${l}px;--height:${a}px; flex-grow: 1; border: none; margin: 0; padding: 0;" data-url="${t}"></iframe>
                ${s?`<div class="caption">${s}</div>`:""}
            </div>
        `}get classes(){const{service:e}=this.block.data;return[e]}}const te=Object.freeze(Object.defineProperty({__proto__:null,default:ee},Symbol.toStringTag,{value:"Module"}));class re extends i{render(){return""}}const oe=Object.freeze(Object.defineProperty({__proto__:null,default:re},Symbol.toStringTag,{value:"Module"}));class le extends i{render(){const{text:e,caption:t,alignment:o}=this.block.data;return`
            <div class="text" style="text-align:${o}">${e}</div>
            <div class="caption">${t}</div>
        `}}const ae=Object.freeze(Object.defineProperty({__proto__:null,default:le},Symbol.toStringTag,{value:"Module"}));class se extends i{render(){const{items:e,style:t}=this.block.data;return P(t==="ordered"?"ol":"ul",e)}}function P(r,e){return`
            <${r}>
                ${e.map(({content:t,items:o=[]})=>`<li><div>${t}</div>${P(r,o)}</li>`).join("")}
            </${r}>
        `}const ne=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"}));class ie extends i{render(){const{items:e,style:t}=this.block.data,o=t==="ordered"?"ol":"ul";return`
            <${o}>
                ${e.map(({text:l,checked:a})=>`<li class="${a?"checked":""}">${C({path:a?L:q})}&nbsp;${l}</li>`).join("")}
            </${o}>
        `}}const ce=Object.freeze(Object.defineProperty({__proto__:null,default:ie},Symbol.toStringTag,{value:"Module"}));class de extends i{render(){const{type:e,message:t}=this.block.data;return`
            <div class="alert alert-${e}">${t}</div>
        `}}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:de},Symbol.toStringTag,{value:"Module"}));class be extends i{render(){const{title:e,message:t}=this.block.data;return`
            <div class="alert alert-warning">
                <h3>${e}</h3>
                <p>${t}</p>
            </div>
        `}}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:be},Symbol.toStringTag,{value:"Module"}));class ge extends i{render(){const{link:e,meta:{image:{url:t},title:o,description:l,keywords:a,site_name:s}}=this.block.data;return`
            <a href="${e}" target="_blank" class="link-view">
                <div class="image" style="--image: url(${t});"></div>
                <div class="info">
                    <h4 class="title">${o}</h4>
                    <p class="description">${l}</p>
                    <div class="keywords">${a}</div>
                    <div class="site">${s}</div>
                </div>
            </a>
        `}}const he=Object.freeze(Object.defineProperty({__proto__:null,default:ge},Symbol.toStringTag,{value:"Module"}));class me extends i{render(){const{name:e,bio:t,image:o}=this.block.data;return`
            <div class="card">
                <img src="${o.url}" class="card-img-top" >
                <div class="card-body">
                    <h5 class="card-title">${x(e)}</h5>
                    <p class="card-text">${x(t)}</p>
                </div>
            </div>
        `}}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:me},Symbol.toStringTag,{value:"Module"})),z=Object.freeze(Object.defineProperty({__proto__:null,Author:pe,alert:ue,checklist:ce,delimiter:oe,embed:te,header:G,image:U,linkTool:he,list:ne,paragraph:Q,quote:ae,raw:X,table:Z,warning:fe},Symbol.toStringTag,{value:"Module"})),f={"call-out":r=>`<div class="tunes tunes-call-out">${r}</div>`,citation:r=>`<div class="tunes tunes-citation">${r}</div>`,details:r=>`<div class="tunes tunes-details">${r}</div>`},_e=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),$e=Object.freeze(Object.defineProperty({__proto__:null,textVariant:_e},Symbol.toStringTag,{value:"Module"}));function ve(r,e){var t;if(Object.hasOwn(e.tunes,"textVariant")&&Object.hasOwn($e,"textVariant")){const o=(f==null?void 0:f[(t=e.tunes)==null?void 0:t.textVariant])??null;if(o)return o(r)}return r}function ye(r,e){var l;if(!((l=r==null?void 0:r.blocks)!=null&&l.length))return"";const t=e<=0?r.blocks.length:e,o=[];for(let a=0;a<t;a++){const s=r.blocks[a];if(Object.hasOwn(z,s.type)){const n=z[s.type].default,c=new n(s);o.push(`
                <div id="${c.id}" class="block block-${s.type} ${c.classes.join(" ")} my-1">
                    ${ve(c.render(),s)}
                </div>
            `)}}return o.join("")??""}const je=A({__name:"EditorView",props:{content:{},rtl:{type:Boolean,default:!1}},setup(r,{expose:e}){e(),E(g=>({"02b1df16":O(l),"2390ea0a":O(a)}));const t=w(null),o=w(r.content.showMore);let l=r.rtl?"rtl":"ltr";const a=r.rtl?"right !important":"left";console.log(l);const s=h(()=>ye(r.content.content,o.value));console.log(r.content);const n=h(()=>o.value===0),c=h(()=>n.value?"Learn Less":"Learn More"),d=()=>{n.value?o.value=r.content.showMore:o.value=0},m=()=>{var b,_;(((_=(b=t.value)==null?void 0:b.querySelectorAll)==null?void 0:_.call(b,".block-embed"))??[]).forEach(V=>{const $=V.querySelector("iframe");$&&$.addEventListener("load",Oe=>{})})};H(()=>{m()});const p={container:t,currentShowCount:o,get direction(){return l},set direction(g){l=g},align:a,html:s,isShowingAll:n,buttonText:c,toggleShowMore:d,adjustEmbedIframes:m};return Object.defineProperty(p,"__isScriptSetup",{enumerable:!1,value:!0}),p}}),ke={class:"editor-view-wrapper"},Se=["innerHTML"];function xe(r,e,t,o,l,a){var s,n,c,d;return T(),M("div",ke,[I("div",{ref:"container",innerHTML:o.html,class:"editor-view"},null,8,Se),((n=(s=t.content.content)==null?void 0:s.blocks)==null?void 0:n.length)>((c=t.content)==null?void 0:c.showMore)&&((d=t.content)==null?void 0:d.showMore)>0?(T(),M("div",{key:0,class:"toggle-button",onClick:o.toggleShowMore},K(o.buttonText),1)):N("",!0)])}const Ce=D(je,[["render",xe],["__file","EditorView.vue"]]);export{Ce as E};
//# sourceMappingURL=EditorView.fAVEqZgY.js.map
