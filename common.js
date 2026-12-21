(function(){
  "use strict";

  var ICON_SUN = '<path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0-5a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm0 18a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1zM4.22 4.22a1 1 0 011.41 0l1.42 1.42a1 1 0 11-1.42 1.41L4.22 5.64a1 1 0 010-1.42zm12.73 12.73a1 1 0 011.41 0l1.42 1.41a1 1 0 11-1.42 1.42l-1.41-1.42a1 1 0 010-1.41zM1 12a1 1 0 011-1h2a1 1 0 110 2H2a1 1 0 01-1-1zm18 0a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zM4.22 19.78a1 1 0 010-1.41l1.42-1.42a1 1 0 111.41 1.42l-1.41 1.41a1 1 0 01-1.42 0zM16.95 4.22a1 1 0 010 1.41l-1.41 1.42a1 1 0 11-1.42-1.41l1.42-1.42a1 1 0 011.41 0z"/>';
  var ICON_MOON = '<path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/>';

  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle){
    var themeIcon = document.getElementById('themeIcon');
    var themeLabel = document.getElementById('themeLabel');

    var applyTheme = function(theme){
      if (theme === 'light'){
        document.documentElement.setAttribute('data-theme','light');
        themeIcon.innerHTML = ICON_MOON;
        themeLabel.textContent = 'Modo oscuro';
      } else {
        document.documentElement.removeAttribute('data-theme');
        themeIcon.innerHTML = ICON_SUN;
        themeLabel.textContent = 'Modo claro';
      }
    };

    (function initTheme(){
      var saved = null;
      try{ saved = localStorage.getItem('kausay-theme'); }catch(e){}
      applyTheme(saved === 'light' ? 'light' : 'dark');
    })();

    themeToggle.addEventListener('click', function(){
      var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try{ localStorage.setItem('kausay-theme', next); }catch(e){}
    });
  }

  // ---- pestanas (usado en nosotros.html) ----
  var tabBtns = document.querySelectorAll('.tab-btn');
  var tabPanels = document.querySelectorAll('[data-panel-content]');
  tabBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var target = btn.getAttribute('data-panel');
      tabBtns.forEach(function(b){ b.classList.toggle('active', b === btn); });
      tabPanels.forEach(function(p){ p.hidden = p.getAttribute('data-panel-content') !== target; });
    });
  });
})();
