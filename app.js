(function(){
  var d=document.getElementById('drawer'),b=document.getElementById('burger'),c=document.getElementById('dclose'),s=document.getElementById('scrim');
  if(!d||!b)return;
  function open(){d.classList.add('open');b.setAttribute('aria-expanded','true');document.documentElement.style.overflow='hidden';}
  function close(){d.classList.remove('open');b.setAttribute('aria-expanded','false');document.documentElement.style.overflow='';}
  b.addEventListener('click',open);c.addEventListener('click',close);s.addEventListener('click',close);
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  d.addEventListener('click',function(e){if(e.target.closest('a'))close();});
  window.addEventListener('resize',function(){if(window.innerWidth>900)close();});
})();
