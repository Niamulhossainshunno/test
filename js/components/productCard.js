import {money} from '../utils/helpers.js';
import {cartService} from '../services/cartService.js';
import {wishlistService} from '../services/wishlistService.js';

export function productCard(product){
  const el=document.createElement('article');
  el.className='card product-card';

  const a=document.createElement('a');
  a.href=`product.html?slug=${encodeURIComponent(product.slug)}`;
  const img=document.createElement('img');
  img.src=product.thumbnail;
  img.alt=product.images?.[0]?.alt||product.name;
  img.loading='lazy';
  img.width=500;
  img.height=600;
  a.append(img);

  const body=document.createElement('div');
  body.className='p-body';

  const b=document.createElement('span');
  b.className='badge';
  b.textContent=product.tags[0]||'BLUX';

  const h=document.createElement('h3');
  h.textContent=product.name;

  const r=document.createElement('p');
  r.className='rating';
  r.textContent=`★ ${product.rating} (${product.reviewCount})`;

  const p=document.createElement('p');
  p.className='price';
  const now=document.createElement('strong');
  now.textContent=money(product.price);
  p.append(now);
  if(product.compareAtPrice){
    const prev=document.createElement('del');
    prev.textContent=money(product.compareAtPrice);
    p.append(prev);
  }

  const actions=document.createElement('div');
  actions.className='toolbar';
  const add=document.createElement('button');
  add.className='btn';
  add.textContent='Add to Cart';
  add.addEventListener('click',()=>{
    cartService.add(product.id,1);
    document.dispatchEvent(new CustomEvent('cart:updated'));
  });

  const buy=document.createElement('a');
  buy.className='btn primary';
  buy.href='cart.html';
  buy.textContent='Buy Now';

  const wish=document.createElement('button');
  wish.className='btn';
  const setWish=()=>wish.textContent=wishlistService.isInWishlist(product.id)?'♥':'♡';
  setWish();
  wish.setAttribute('aria-label','Toggle wishlist');
  wish.addEventListener('click',()=>{
    wishlistService.isInWishlist(product.id)?wishlistService.remove(product.id):wishlistService.add(product.id);
    setWish();
  });

  actions.append(add,buy,wish);
  body.append(b,h,r,p,actions);
  el.append(a,body);
  return el;
}
