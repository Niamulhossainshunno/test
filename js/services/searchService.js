import {productService} from './productService.js';
import {debounce} from '../utils/helpers.js';
export const searchService={search:(term,filters={})=>productService.filter(filters).filter(p=>p.name.toLowerCase().includes(String(term||'').toLowerCase())),debounced:(fn,ms=300)=>debounce(fn,ms),suggestions:(term)=>productService.search(term).slice(0,5).map(p=>p.name)};
