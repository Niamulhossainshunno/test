import {cartService} from '../services/cartService.js';
import {money} from '../utils/helpers.js';

export function renderCartPage(){
  const root=document.getElementById('cart-root');
  if(!root)return;
  const items=cartService.getCart();
  const totals=cartService.getTotals();
  root.replaceChildren();

  if(!items.length){
    const p=document.createElement('p');
    p.textContent='Your bag is empty.';
    root.append(p);
    return;
  }

  items.forEach(({product,qty})=>{
    const row=document.createElement('div');
    row.className='card';
    row.style.padding='.6rem';

    const title=document.createElement('strong');
    title.textContent=product.name;
    const line=document.createElement('p');
    line.textContent=`${money(product.price)} × ${qty}`;

    const controls=document.createElement('div');
    controls.className='toolbar';
    const minus=document.createElement('button');
    minus.className='btn';
    minus.textContent='−';
    minus.onclick=()=>{if(qty>1){cartService.update(product.id,qty-1)}else{cartService.remove(product.id)}; renderCartPage();};

    const plus=document.createElement('button');
    plus.className='btn';
    plus.textContent='+';
    plus.onclick=()=>{cartService.update(product.id,Math.min(100,qty+1)); renderCartPage();};

    const rm=document.createElement('button');
    rm.className='btn';
    rm.textContent='Remove';
    rm.onclick=()=>{cartService.remove(product.id); renderCartPage();};

    controls.append(minus,plus,rm);
    row.append(title,line,controls);
    root.append(row);
  });

  const sum=document.createElement('div');
  sum.className='toolbar';
  const subtotal=document.createElement('strong');
  subtotal.textContent=`Subtotal: ${money(totals.subtotal)}`;
  const total=document.createElement('strong');
  total.textContent=`Total: ${money(totals.total)}`;
  sum.append(subtotal,total);
  root.append(sum);
}
