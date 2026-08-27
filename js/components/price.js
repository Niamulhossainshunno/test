import {money} from '../utils/helpers.js';
export const priceText=(p,c)=>c?`${money(p)} (was ${money(c)})`:money(p);
