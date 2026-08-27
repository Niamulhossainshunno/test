import {safeWhatsAppUrl} from '../utils/helpers.js';

const makeLink=(href,text)=>{
  const a=document.createElement('a');
  a.href=href;
  a.textContent=text;
  return a;
};

export function renderFooter(){
  const f=document.getElementById('site-footer');
  if(!f)return;
  f.className='footer';

  const container=document.createElement('div');
  container.className='container footer-grid';

  const col1=document.createElement('div');
  col1.append(Object.assign(document.createElement('h3'),{textContent:'BLUX'}),Object.assign(document.createElement('p'),{textContent:'Beauty that speaks aesthetics.'}));

  const col2=document.createElement('div');
  col2.append(Object.assign(document.createElement('h4'),{textContent:'Shop'}));
  const col2p1=document.createElement('p'); col2p1.append(makeLink('shop.html','All products'));
  const col2p2=document.createElement('p'); col2p2.append(makeLink('faq.html','FAQ'));
  col2.append(col2p1,col2p2);

  const col3=document.createElement('div');
  col3.append(Object.assign(document.createElement('h4'),{textContent:'Policy'}));
  const col3p1=document.createElement('p'); col3p1.append(makeLink('shipping.html','Shipping'));
  const col3p2=document.createElement('p'); col3p2.append(makeLink('returns.html','Returns'));
  col3.append(col3p1,col3p2);

  const col4=document.createElement('div');
  col4.append(Object.assign(document.createElement('h4'),{textContent:'Visit'}),Object.assign(document.createElement('p'),{textContent:'Dhaka • Chattogram • Sylhet'}));
  const col4p2=document.createElement('p'); col4p2.append(makeLink(safeWhatsAppUrl(),'WhatsApp'));
  col4.append(col4p2);

  container.append(col1,col2,col3,col4);
  f.replaceChildren(container);
}
