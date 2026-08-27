import {CONFIG} from '../config.js';
export const money=(n)=>new Intl.NumberFormat('en-BD',{style:'currency',currency:CONFIG.CURRENCY,maximumFractionDigits:0}).format(Number(n||0));
export const qs=(s,e=document)=>e.querySelector(s);
export const qsa=(s,e=document)=>[...e.querySelectorAll(s)];
export const debounce=(fn,ms=300)=>{let t;return(...a)=>{clearTimeout(t);t=setTimeout(()=>fn(...a),ms)}};
export const safeWhatsAppUrl=(message='Hello BLUX')=>`https://wa.me/${CONFIG.WHATSAPP_NUMBER.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;
