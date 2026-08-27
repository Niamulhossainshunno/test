import {productService} from './productService.js';
import {validateQuantity} from '../utils/validators.js';
const KEY='blux_cart_v1';
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}};
const write=(v)=>localStorage.setItem(KEY,JSON.stringify(v));
export const cartService={
add:(productId,qty=1)=>{if(!validateQuantity(qty))return null; const product=productService.getById(productId); if(!product)return null; const cart=read(); const i=cart.findIndex(x=>x.productId===product.id); if(i>-1) cart[i].qty=Math.min(100,cart[i].qty+Number(qty)); else cart.push({productId:product.id,qty:Number(qty)}); write(cart); return cart;},
remove:(id)=>{const cart=read().filter(x=>x.productId!==Number(id)); write(cart); return cart;},
update:(id,qty)=>{if(!validateQuantity(qty))return null; const cart=read().map(x=>x.productId===Number(id)?{...x,qty:Number(qty)}:x); write(cart); return cart;},
getCart:()=>read().map(i=>({product:productService.getById(i.productId),qty:i.qty})).filter(i=>i.product),
clear:()=>write([]),
getTotals:()=>{const items=cartService.getCart(); const subtotal=items.reduce((s,i)=>s+i.product.price*i.qty,0); const delivery=subtotal>=1500?0:120; return {subtotal,delivery,total:subtotal+delivery,count:items.reduce((s,i)=>s+i.qty,0)}}
};
