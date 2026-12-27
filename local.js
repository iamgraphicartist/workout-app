/* Storage for the version that runs on its own: everything stays on this device, no account. */
'use strict';
const LOCAL=(()=>{const K='gym-data';let m={},cb=null,fixed='';
  /* a damaged save is kept aside, and the copy from the last visit steps in */
  const get=k=>{const x=JSON.parse(localStorage.getItem(k));return x&&typeof x==='object'&&!Array.isArray(x)?x:null};
  try{const raw=localStorage.getItem(K);if(raw){let x=null;try{x=get(K)}catch(_){}
    if(x){m=x;try{localStorage.setItem(K+'-prev',raw)}catch(_){}}
    else{let q=null;try{localStorage.setItem(K+'-corrupt',raw)}catch(_){}try{q=get(K+'-prev')}catch(_){}m=q||{};fixed=q?'prev':'lost';if(q)localStorage.setItem(K,JSON.stringify(q))}}}catch(_){}
  const put=()=>localStorage.setItem(K,JSON.stringify(m)),tell=()=>cb?.({metadata:{fromCache:false},docs:Object.keys(m).map(id=>({id,data:()=>structuredClone(m[id])}))});
  /* another tab or window changed the plan */
  addEventListener('storage',e=>{if(e.key===K){try{m=JSON.parse(e.newValue)||{}}catch(_){}tell()}});
  const write=async f=>{const was=JSON.stringify(m);try{f();put()}catch(x){m=JSON.parse(was);throw x}tell()};
  return{get fixed(){return fixed},doc:id=>({set:d=>write(()=>{m[id]=structuredClone(d)}),delete:()=>write(()=>{delete m[id]})}),onSnapshot:f=>{cb=f;setTimeout(tell)}}})();
if(!window.claude){navigator.storage?.persist?.().catch(()=>{});
  if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)){const n=navigator.serviceWorker,had=!!n.controller;let R=null;addEventListener('load',()=>n.register('sw.js',{updateViaCache:'none'}).then(r=>{R=r;return r.update()}).catch(()=>{}));
    /* look for a newer version on return, and show it unless a workout or a form is open */
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)R?.update().catch(()=>{})});
    n.addEventListener('controllerchange',()=>{if(had&&!document.body.classList.contains('gd')&&!document.querySelector('dialog[open],input:focus,textarea:focus'))location.reload()})}}
