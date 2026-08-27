import {safeWhatsAppUrl} from '../utils/helpers.js';
export function renderWhatsAppButton(message='Hello BLUX'){const a=document.getElementById('whatsapp-float'); if(!a)return; a.href=safeWhatsAppUrl(message); a.target='_blank'; a.rel='noopener'; a.className='btn primary whatsapp-float'; a.textContent='WhatsApp'; a.setAttribute('aria-label','Chat on WhatsApp');}
