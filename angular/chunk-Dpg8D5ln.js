import{n as $}from"./main-FNVYOD7T.js";var c=()=>typeof CSSStyleSheet<`u`&&typeof CSSStyleSheet.prototype.replaceSync==`function`;var h=`
:host(.any-unstyled) {
  box-sizing: border-box;
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  font: inherit;
  text-shadow: none;
}

:host(.any-unstyled) * {
  box-sizing: border-box;
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  font: inherit;
  text-shadow: none;
}
`;var o=null;var x=()=>c()?(o||(o=new CSSStyleSheet,o.replaceSync(h)),o):null;var g=e=>{if(typeof e==`string`)return e;if(!e)return null;try{return Array.from(e.cssRules).map(t=>t.cssText).join(`
`)}catch{return null}};var d=e=>e?Array.isArray(e)?e:[e]:[];var m=e=>c()?e.map(t=>{if(typeof t!=`string`)return t;let n=new CSSStyleSheet;return n.replaceSync(t),n}).filter(Boolean):[];var C=(e,t={})=>{let n=e?.shadowRoot;if(!n)return;let f=d($.get(`externalStyles`,[])),p=d(t.styles),i=[...f,...p],s=t.unstyled?x():null,b=m(i);if(c()){let r=[...n.adoptedStyleSheets];s&&!r.includes(s)&&r.push(s);for(let S of b)r.includes(S)||r.push(S);try{n.adoptedStyleSheets=r;return}catch{}}let l=[t.unstyled?h:``,...i.map(g).filter(Boolean)].filter(Boolean).join(`
`);if(!l)return;let u=n.querySelector(`style[data-any-external-styles]`);if(u){u.textContent=l;return}let a=document.createElement(`style`);a.setAttribute(`data-any-external-styles`,``),a.textContent=l,n.appendChild(a)};export{C as t};