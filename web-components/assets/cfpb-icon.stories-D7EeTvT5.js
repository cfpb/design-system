import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{W as o,n as e,r,z as i}from"./iframe-BZas_697.js";import{n as a,t}from"./cfpb-icon-BbluxzXP.js";import{n as s,t as c}from"./story-helpers-C-qGCWVt.js";var l,u,d,f,p,m;function h(){return(h=n((()=>{i(),e(),a(),s(),t.init(),l=r.type().meta({title:`Web Components/cfpb-icon`,component:`cfpb-icon`,tags:[`autodocs`],args:{name:`approved-round`},argTypes:{name:c()}}),u=l.story(),d=l.story({args:{name:`update`,spin:!0}}),f=l.story({render:n=>o`
    <cfpb-icon name="${n.name}"></cfpb-icon>
    <cfpb-icon
      name="${n.name}"
      style="--icon-color: var(--gray)"
    ></cfpb-icon>
    <cfpb-icon name="${n.name}" style="--icon-color: var(--red)"></cfpb-icon>
    <cfpb-icon
      name="${n.name}"
      style="--icon-color: var(--gold)"
    ></cfpb-icon>
    <cfpb-icon
      name="${n.name}"
      style="--icon-color: var(--green)"
    ></cfpb-icon>
  `}),p=l.story({render:n=>o`
    <span style="color: var(--pacific)">
      <cfpb-icon name="${n.name}"></cfpb-icon>
      Text and icon share one color.
    </span>
  `}),m=[`Default`,`Spinning`,`Colors`,`InheritsColorFromParent`],u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story()`,...u.input.parameters?.docs?.source}}},d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { name: 'update', spin: true },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => html\`
    <cfpb-icon name="\${args.name}"></cfpb-icon>
    <cfpb-icon
      name="\${args.name}"
      style="--icon-color: var(--gray)"
    ></cfpb-icon>
    <cfpb-icon name="\${args.name}" style="--icon-color: var(--red)"></cfpb-icon>
    <cfpb-icon
      name="\${args.name}"
      style="--icon-color: var(--gold)"
    ></cfpb-icon>
    <cfpb-icon
      name="\${args.name}"
      style="--icon-color: var(--green)"
    ></cfpb-icon>
  \`,
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => html\`
    <span style="color: var(--pacific)">
      <cfpb-icon name="\${args.name}"></cfpb-icon>
      Text and icon share one color.
    </span>
  \`,
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{f as Colors,u as Default,p as InheritsColorFromParent,d as Spinning,m as __namedExportsOrder};