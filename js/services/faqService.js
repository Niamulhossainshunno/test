import {faqs} from '../../data/faqs.js';
export const faqService={getAll:()=>[...faqs],getByCategory:(cat)=>faqs.filter(f=>f.category===cat),getFAQ:(id)=>faqs.find(f=>f.id===Number(id))||null};
