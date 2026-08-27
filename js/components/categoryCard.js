export function categoryCard(c){
  const a=document.createElement('a');
  a.className='card';
  a.href=`${c.id}.html`;
  a.style.padding='1rem';
  const h=document.createElement('h3');
  h.textContent=c.name;
  const p=document.createElement('p');
  p.textContent=c.description;
  a.append(h,p);
  return a;
}
