// Mobile menu toggle
(function(){
  const menuToggle = document.querySelector('.menu-toggle');
  const header = document.querySelector('.header');
  const nav = document.getElementById('main-navigation');

  if (!menuToggle || !header || !nav) return;

  function setMenuOpen(open){
    if (typeof open === 'boolean'){
      header.classList.toggle('menu-open', open);
    } else {
      header.classList.toggle('menu-open');
    }
    const expanded = header.classList.contains('menu-open');
    menuToggle.setAttribute('aria-expanded', expanded);

    if (!expanded){
      // close any opened submenus when the main menu closes
      nav.querySelectorAll('.content-bar.open').forEach(cb => cb.classList.remove('open'));
      nav.querySelectorAll('a[aria-expanded]').forEach(a => a.setAttribute('aria-expanded', 'false'));
    }
  }

  menuToggle.addEventListener('click', function(e){
    e.stopPropagation();
    setMenuOpen();
  });

  // Close when clicking outside
  document.addEventListener('click', function(e){
    if (!header.contains(e.target)){
      if (header.classList.contains('menu-open')){
        setMenuOpen(false);
      }
    }
  });

  // Close on ESC
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && header.classList.contains('menu-open')){
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // Submenu toggles: find li items whose next sibling is a .content-bar
  const navListItems = Array.from(nav.querySelectorAll('ul > li'));
  navListItems.forEach(li => {
    const submenu = li.nextElementSibling;
    if (submenu && submenu.classList && submenu.classList.contains('content-bar')){
      const trigger = li.querySelector('a') || li;
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');

      trigger.addEventListener('click', function(e){
        // Only intercept on small screens where the hamburger is active
        if (window.matchMedia('(max-width: 768px)').matches){
          e.preventDefault();
          const isOpen = submenu.classList.toggle('open');
          trigger.setAttribute('aria-expanded', isOpen);

          // close other submenus (accordion behavior)
          nav.querySelectorAll('.content-bar.open').forEach(cb => {
            if (cb !== submenu) cb.classList.remove('open');
          });
          // update other triggers' aria
          nav.querySelectorAll('ul > li').forEach(otherLi => {
            const otherSub = otherLi.nextElementSibling;
            const otherTrigger = otherLi.querySelector('a') || otherLi;
            if (otherSub && otherSub !== submenu){
              otherTrigger.setAttribute('aria-expanded', 'false');
            }
          });
        }
      });
    }
  });

})();
