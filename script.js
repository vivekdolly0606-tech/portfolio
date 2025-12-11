document.addEventListener('DOMContentLoaded', function(){
  // set page year (same id used on all pages)
  const yearEls = document.querySelectorAll('#year');
  yearEls.forEach(el => el.textContent = new Date().getFullYear());

  // small hover effect for nav
  document.querySelectorAll('.site-nav a').forEach(a=>{
    a.addEventListener('mouseenter', ()=> a.style.color = '#00e6e6');
    a.addEventListener('mouseleave', ()=> {
      if (!a.classList.contains('active')) a.style.color = '';
    });
  });
});
