/* Storage for the version that runs on its own: everything stays on this device, no account. */
'use strict';
const LOCAL=(()=>{const K='gym-data';let m={},cb=null;
  try{m=JSON.parse(localStorage.getItem(K))||{}}catch(_){}
  const put=()=>localStorage.setItem(K,JSON.stringify(m)),tell=()=>cb?.({metadata:{fromCache:false},docs:Object.keys(m).map(id=>({id,data:()=>structuredClone(m[id])}))});
  /* another tab or window changed the plan */
  addEventListener('storage',e=>{if(e.key===K){try{m=JSON.parse(e.newValue)||{}}catch(_){}tell()}});
  const write=async f=>{const was=JSON.stringify(m);try{f();put()}catch(x){m=JSON.parse(was);throw x}tell()};
  return{doc:id=>({set:d=>write(()=>{m[id]=structuredClone(d)}),delete:()=>write(()=>{delete m[id]})}),onSnapshot:f=>{cb=f;setTimeout(tell)}}})();
if(!window.claude){navigator.storage?.persist?.().catch(()=>{});
  if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
