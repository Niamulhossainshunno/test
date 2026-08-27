export const getQuery=()=>new URLSearchParams(window.location.search);
export const getParam=(key)=>getQuery().get(key);
export const updateQuery=(key,val)=>{const q=getQuery(); if(val===null||val==='')q.delete(key); else q.set(key,val); history.replaceState({},'',`${location.pathname}?${q.toString()}`)};
