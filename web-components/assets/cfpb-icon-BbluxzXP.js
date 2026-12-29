import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{B as c,J as e,K as s,W as i,z as a}from"./iframe-BZas_697.js";import{n as o,r,t}from"./shared-config-BEWDrWIG.js";var l;function u(){return(u=n((()=>{l=`:host{--icon-mask-image-url:"";vertical-align:middle;height:1.1875em;color:var(--icon-color,inherit);display:inline-block}:host([spin]){transform-origin:50%;animation:1.25s linear infinite spin-animation}@keyframes spin-animation{0%{transform:rotate(0)}to{transform:rotate(359deg)}}span{-webkit-mask-image:var(--icon-mask-image-url);-webkit-mask-image:var(--icon-mask-image-url);mask-image:var(--icon-mask-image-url);background-color:currentColor;line-height:0;display:inline-block;-webkit-mask-position:50%;mask-position:50%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}img{opacity:0;height:1.1875em}`})))()}var d;function f(){return(f=n((()=>{a(),r(),u(),d=class n extends c{static styles=s`
    ${e(l)}
  `;static properties={name:{type:String},spin:{type:Boolean,attribute:!0,reflect:!0}};render(){if(!this.name)return null;let n=`${o().iconPath+this.name}.svg`;return i`<span style="--icon-mask-image-url:url('${n}')">
      <img
        src="${n}"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
      />
    </span>`}static init(){t(`cfpb-icon`,n)}}})))()}export{f as n,d as t};