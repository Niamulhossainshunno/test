export const escapeHtml=(value='')=>String(value).replace(/[&<>"']/g,(c)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
export const sanitizeRichText=(value='')=>escapeHtml(value).replace(/\n/g,'<br>');
