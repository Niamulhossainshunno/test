import {categories} from '../../data/categories.js';
import {productService} from './productService.js';
export const categoryService={getAll:()=>[...categories],getById:(id)=>categories.find(c=>c.id===id)||null,getSubcategories:(catId)=>categoryService.getById(catId)?.subcategories||[],getProductsByCategory:(catId)=>productService.getByCategory(catId)};
