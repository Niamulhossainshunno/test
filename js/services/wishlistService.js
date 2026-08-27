const KEY='blux_wishlist_v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}};
const write=(v)=>localStorage.setItem(KEY,JSON.stringify(v));
export const wishlistService={add:(productId)=>{const l=read(); if(!l.includes(Number(productId)))l.push(Number(productId)); write(l); return l;},remove:(id)=>{const l=read().filter(x=>x!==Number(id)); write(l); return l;},getWishlist:()=>read(),isInWishlist:(productId)=>read().includes(Number(productId))};
