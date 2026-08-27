const alphaNumSpace=/^[\p{L}\p{N}\s]+$/u;
export const validateSearch=(v)=>typeof v==='string'&&v.length<=100&&alphaNumSpace.test(v.trim());
export const validateEmail=(v)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const validatePhoneBD=(v)=>/^01\d{9}$/.test(String(v||''));
export const validateQuantity=(n)=>Number.isInteger(Number(n))&&Number(n)>0&&Number(n)<=100;
export const validateName=(v)=>typeof v==='string'&&v.length>0&&v.length<=100&&/^[\p{L}\s.-]+$/u.test(v);
export const validateCoupon=(v)=>/^[a-z0-9]{1,20}$/i.test(String(v||''));
export const validateAddress=(v)=>typeof v==='string'&&v.length>0&&v.length<=300;
