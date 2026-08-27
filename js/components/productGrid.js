import {productCard} from './productCard.js';
export function renderProductGrid(target,products){if(!target)return; target.replaceChildren(); products.forEach(p=>target.append(productCard(p)));}
