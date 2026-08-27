import {ALLOWED_SORT} from './config.js';
import {renderHeader} from './components/header.js';
import {renderFooter} from './components/footer.js';
import {renderWhatsAppButton} from './components/whatsappButton.js';
import {renderBreadcrumb} from './components/breadcrumb.js';
import {productService} from './services/productService.js';
import {categoryService} from './services/categoryService.js';
import {faqService} from './services/faqService.js';
import {renderProductGrid} from './components/productGrid.js';
import {renderFaqAccordion} from './components/faqAccordion.js';
import {renderCartPage} from './components/cartDrawer.js';
import {wireSearchBar} from './components/searchBar.js';
import {safeWhatsAppUrl,money} from './utils/helpers.js';
import {getParam} from './utils/router.js';
import {createQuantitySelector} from './components/quantitySelector.js';
import {createWishlistButton} from './components/wishlistButton.js';
import {validateAddress,validateEmail,validateName,validatePhoneBD,validateSearch} from './utils/validators.js';

const page=document.body.dataset.page||'home';
renderHeader(page);
renderFooter();
renderWhatsAppButton();

const setCount=()=>{
  const c=document.querySelector('#cart-link');
  if(!c)return;
  const raw=JSON.parse(localStorage.getItem('blux_cart_v1')||'[]');
  c.textContent=`Cart (${raw.reduce((s,i)=>s+i.qty,0)})`;
};
document.addEventListener('cart:updated',setCount);
setCount();

const applySort=(items,sortValue)=>{
  const v=ALLOWED_SORT.includes(sortValue)?sortValue:'featured';
  return [...items].sort((a,b)=>
    v==='price-asc'?a.price-b.price:
    v==='price-desc'?b.price-a.price:
    v==='rating'?b.rating-a.rating:
    v==='discount'?b.discount-a.discount:0
  );
};

if(page==='home'){
  renderBreadcrumb([{label:'Home'}]);
  renderProductGrid(document.getElementById('featured-grid'),productService.getAll().filter(p=>p.featured));
}

if(page==='shop' || page==='search'){
  const q=getParam('q')||'';
  const base=page==='search'&&validateSearch(q)?productService.search(q):productService.getAll();
  let current=[...base];
  const grid=document.getElementById('shop-grid');
  renderProductGrid(grid,current);

  const searchInput=document.getElementById('shop-search');
  wireSearchBar(searchInput,(items)=>{
    if(!validateSearch(searchInput.value||''))return;
    current=items;
    renderProductGrid(grid,current);
    const c=document.getElementById('result-count');
    if(c)c.textContent=`${current.length} products`;
  });

  const sort=document.getElementById('sort');
  sort?.addEventListener('change',()=>{
    if(!ALLOWED_SORT.includes(sort.value)) return;
    current=applySort(current,sort.value);
    renderProductGrid(grid,current);
  });

  const c=document.getElementById('result-count');
  if(c)c.textContent=`${current.length} products`;
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:page==='shop'?'Shop':'Search'}]);
}

if(page==='product'){
  const slug=getParam('slug');
  const p=productService.getBySlug(slug)||productService.getAll()[0];
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:'Shop',href:'shop.html'},{label:p.name}]);

  document.getElementById('product-title').textContent=p.name;
  document.getElementById('product-image').src=p.images[0].url;
  document.getElementById('product-image').alt=p.images[0].alt;
  document.getElementById('product-price').textContent=money(p.price);
  document.getElementById('product-old-price').textContent=p.compareAtPrice?money(p.compareAtPrice):'';
  document.getElementById('product-rating').textContent=`★ ${p.rating} (${p.reviewCount})`;
  document.getElementById('product-sku').textContent=p.sku;
  document.getElementById('product-short').textContent=p.shortDescription;

  const qtyHost=document.getElementById('qty-selector');
  let qty=1;
  qtyHost.append(createQuantitySelector(1,(v)=>qty=v));
  document.getElementById('add-cart').onclick=()=>{
    import('./services/cartService.js').then(({cartService})=>{
      cartService.add(p.id,qty);
      document.dispatchEvent(new CustomEvent('cart:updated'));
    });
  };

  document.getElementById('ask-wa').href=safeWhatsAppUrl(`Hello BLUX, I'm interested in ${p.name}. Is it available?`);
  document.getElementById('product-desc').textContent=p.description;
  document.getElementById('product-how').textContent=p.howToUse;
  document.getElementById('product-ing').textContent=p.ingredients;
  document.getElementById('product-ben').textContent=p.benefits;
  document.getElementById('product-spec').textContent=p.specifications;
  document.getElementById('wishlist-slot').append(createWishlistButton(p.id));
  renderProductGrid(document.getElementById('similar-grid'),productService.getSimilar(p.id));

  const ld=document.getElementById('product-jsonld');
  ld.textContent=JSON.stringify({
    '@context':'https://schema.org',
    '@type':'Product',
    name:p.name,
    sku:p.sku,
    image:p.images.map(i=>i.url),
    offers:{'@type':'Offer',price:p.price,priceCurrency:'BDT',availability:p.stockStatus==='in_stock'?'https://schema.org/InStock':'https://schema.org/LimitedAvailability'}
  });
}

if(['skincare','makeup','fragrance','haircare','body-care','bridal-occasion','jewelry'].includes(page)){
  const cat=categoryService.getById(page);
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:cat.name}]);
  document.getElementById('category-title').textContent=cat.name;
  document.getElementById('category-desc').textContent=cat.description;
  const sub=document.getElementById('subcats');
  cat.subcategories.forEach(s=>{
    const b=document.createElement('span');
    b.className='badge';
    b.textContent=s;
    sub.append(b);
  });
  renderProductGrid(document.getElementById('category-grid'),categoryService.getProductsByCategory(page));
  renderFaqAccordion(document.getElementById('category-faq'),faqService.getByCategory(page));
  const script=document.createElement('script');
  script.type='application/ld+json';
  script.textContent=JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',name:cat.name,url:`https://blux.example.com/${page}.html`});
  document.head.append(script);
}

if(page==='faq'){
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:'FAQ'}]);
  const all=faqService.getAll();
  const target=document.getElementById('faq-root');
  renderFaqAccordion(target,all);
  const search=document.getElementById('faq-search');
  wireSearchBar(search,(items)=>{
    if(!validateSearch(search.value||''))return;
    const names=new Set(items.map(i=>i.category));
    renderFaqAccordion(target,all.filter(f=>f.q.toLowerCase().includes(search.value.toLowerCase())||names.has(f.category)));
  });
}

if(page==='cart'){
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:'Cart'}]);
  renderCartPage();
}

if(page==='contact'){
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:'Contact'}]);
  const f=document.getElementById('contact-form');
  f?.addEventListener('submit',e=>{
    e.preventDefault();
    const form=new FormData(f);
    const name=String(form.get('name')||'').trim();
    const email=String(form.get('email')||'').trim();
    const phone=String(form.get('phone')||'').trim();
    const message=String(form.get('message')||'').trim();
    const note=document.getElementById('contact-note');
    const valid=validateName(name)&&validateEmail(email)&&validatePhoneBD(phone)&&validateAddress(message);
    note.textContent=valid?'Message received. Our team will contact you shortly.':'Please provide valid name, email, phone, and message.';
    if(valid)f.reset();
  });
  document.getElementById('contact-wa').href=safeWhatsAppUrl('Hello BLUX, I need support.');
}

if(page==='blog'){
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:'Blog'}]);
}

if(['privacy','terms','shipping','returns','checkout','notfound'].includes(page)){
  renderBreadcrumb([{label:'Home',href:'index.html'},{label:page==='notfound'?'404':page[0].toUpperCase()+page.slice(1)}]);
}
