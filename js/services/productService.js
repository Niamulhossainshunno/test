import {products} from '../../data/products.js';
export const productService={
getAll:()=>[...products],
getById:(id)=>products.find(p=>p.id===Number(id))||null,
getBySlug:(slug)=>products.find(p=>p.slug===slug)||null,
getByCategory:(cat)=>products.filter(p=>p.category===cat),
search:(term)=>{const t=String(term||'').toLowerCase();return products.filter(p=>[p.name,p.brand,p.category,p.subcategory,p.tags.join(' ')].join(' ').toLowerCase().includes(t));},
filter:(criteria={})=>products.filter(p=>{
if(criteria.category&&p.category!==criteria.category)return false;
if(criteria.subcategory&&p.subcategory!==criteria.subcategory)return false;
if(criteria.brand&&p.brand!==criteria.brand)return false;
if(criteria.minPrice&&p.price<Number(criteria.minPrice))return false;
if(criteria.maxPrice&&p.price>Number(criteria.maxPrice))return false;
if(criteria.rating&&p.rating<Number(criteria.rating))return false;
if(criteria.availability==='in_stock'&&p.stockStatus!=='in_stock')return false;
if(criteria.discount&&p.discount<Number(criteria.discount))return false;
return true;
}),
getSimilar:(productId)=>{const p=products.find(x=>x.id===Number(productId)); if(!p) return []; return products.filter(x=>x.id!==p.id&&(x.category===p.category||x.subcategory===p.subcategory)).slice(0,8);}
};
