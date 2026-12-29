/* Portfolyo sitesinin penceresinde açıldığında: sayfa geçişleri tarayıcı geçmişine yazılmaz, böylece pencerenin Kapat düğmesi ve telefonun geri tuşu hep çalışır. */
if(window.self!==window.top)document.addEventListener('click',e=>{
 const a=e.target.closest&&e.target.closest('a[href^="#"]');
 if(!a||e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||a.target==='_blank')return;
 e.preventDefault();location.replace(a.getAttribute('href'));
});
