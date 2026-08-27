import {searchService} from '../services/searchService.js';
export function wireSearchBar(input,resultCb){if(!input)return; const run=searchService.debounced(()=>resultCb(searchService.search(input.value||'')),300); input.addEventListener('input',run);}
