import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{B as t,J as n,K as r,W as i,n as a,r as o,z as s}from"./iframe-BeD9lhlm.js";import{r as c,t as l}from"./shared-config-3_EP3z8k.js";var u;function d(){return(d=e((()=>{u=`:host{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAZCAMAAABAf11LAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAE5QTFRF////sxlC7MbQ2YyhxlNxCjFhR2WJV3GSKUt1dYumOFh/GT5rhZiwwszYsr/OlKW6Zn6c0djh8PL1iR9Ko7LE4OXrl0pttKC0pXWRtYKbSuJhRQAAANFJREFUeNrkkctuwyAUREnSuW/ApHYf//+jBVdZVcJi3aORgAXcMyLBAAJEzsVG3m8TkifyI3zfPQ6nJJLo421CArSBmkgjNEWtQE4zXJmClXuCWIlU5hdQxCqbqnE1KdIz79CVDvBwZxyKfQfmHTyzl01UZSvOWSTbhZLSWeDMufWLC/1ls3amT4qQq394EjIjApxBT+/nr8eEBNuKcB9SWMpmEXalNOylmlUZNTr4vE/4VdKhpC+leQf6y/e0wzL3RdJtkfUJyzwW+ZcdfgQYAJmJD3zerW6OAAAAAElFTkSuQmCC);background-repeat:no-repeat;background-size:contain;width:24px;height:13px;display:inline-block}`})))()}var f;function p(){return(p=e((()=>{s(),c(),d(),f=class e extends t{static styles=r`
    ${n(u)}
  `;static init(){l(`cfpb-flag-usa`,e)}}})))()}var m;function h(){return(h=e((()=>{m=`.a-tagline{grid-template-columns:22px 1fr;column-gap:10px;font-size:.75rem;display:grid}.a-tagline__text{display:inline-block}.a-tagline cfpb-flag-usa{margin-top:1px}.a-tagline--large{font-size:1rem}.a-tagline--large cfpb-flag-usa{margin-top:4px}@media print{.a-tagline{-webkit-print-color-adjust:exact;print-color-adjust:exact}}.u-nowrap{white-space:nowrap}`})))()}var g;function _(){return(_=e((()=>{s(),c(),p(),h(),g=class e extends t{static styles=r`
    ${n(m)}
  `;static properties={isLarge:{type:Boolean,reflect:!0,attribute:`islarge`}};constructor(){super(),this.isLarge=!1}render(){let e=[`a-tagline`];return this.isLarge&&e.push(`a-tagline--large`),i`
      <div
        class="${e.join(` `)}"
        aria-label="Official website of the United States government"
      >
        <cfpb-flag-usa></cfpb-flag-usa>
        <div class="a-tagline__text">
          <slot>
            An official website of the
            <span class="u-nowrap">United States government</span>
          </slot>
        </div>
      </div>
    `}static init(){f.init(),l(`cfpb-tagline`,e)}}})))()}var v,y,b,x;function S(){return(S=e((()=>{a(),_(),g.init(),v=o.type().meta({title:`Web Components/cfpb-tagline`,component:`cfpb-tagline`,tags:[`autodocs`],args:{"default-slot":`An official website of the United States government.`,islarge:!1},argTypes:{islarge:{control:`boolean`}}}),y=v.story(),b=v.story({args:{islarge:!0}}),x=[`Default`,`Large`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story()`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { islarge: true },
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{y as Default,b as Large,x as __namedExportsOrder};