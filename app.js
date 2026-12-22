(function(){
  "use strict";

  /* =========================================================
     TEMA (persistente en todas las paginas)
     ========================================================= */
  var ICON_SUN = '<path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0-5a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm0 18a1 1 0 011 1v2a1 1 0 11-2 0v-2a1 1 0 011-1zM4.22 4.22a1 1 0 011.41 0l1.42 1.42a1 1 0 11-1.42 1.41L4.22 5.64a1 1 0 010-1.42zm12.73 12.73a1 1 0 011.41 0l1.42 1.41a1 1 0 11-1.42 1.42l-1.41-1.42a1 1 0 010-1.41zM1 12a1 1 0 011-1h2a1 1 0 110 2H2a1 1 0 01-1-1zm18 0a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zM4.22 19.78a1 1 0 010-1.41l1.42-1.42a1 1 0 111.41 1.42l-1.41 1.41a1 1 0 01-1.42 0zM16.95 4.22a1 1 0 010 1.41l-1.41 1.42a1 1 0 11-1.42-1.41l1.42-1.42a1 1 0 011.41 0z"/>';
  var ICON_MOON = '<path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z"/>';

  function applyTheme(theme){
    var themeIcon = document.getElementById('themeIcon');
    var themeLabel = document.getElementById('themeLabel');
    if (theme === 'light'){
      document.documentElement.setAttribute('data-theme','light');
      if (themeIcon) themeIcon.innerHTML = ICON_MOON;
      if (themeLabel) themeLabel.textContent = 'Modo oscuro';
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.innerHTML = ICON_SUN;
      if (themeLabel) themeLabel.textContent = 'Modo claro';
    }
  }
  (function initTheme(){
    var saved = null;
    try{ saved = localStorage.getItem('kausay-theme'); }catch(e){}
    applyTheme(saved === 'dark' ? 'dark' : 'light');
  })();

  document.addEventListener('click', function(e){
    if (!e.target.closest('#themeToggle')) return;
    var next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try{ localStorage.setItem('kausay-theme', next); }catch(err){}
  });

  // ---- menu movil (hamburguesa) ----
  document.addEventListener('click', function(e){
    var toggle = e.target.closest('#navToggle');
    var navLink = e.target.closest('.topnav a');
    var nav = document.querySelector('.topnav');
    if (!nav) return;
    if (toggle){ nav.classList.toggle('open'); return; }
    if (navLink){ nav.classList.remove('open'); return; }
    if (!e.target.closest('.topnav')) nav.classList.remove('open');
  });

  /* =========================================================
     REPRODUCTOR (persiste entre paginas: audio, estado y
     elementos de la barra de transporte viven fuera de <main>,
     asi que nunca se destruyen al navegar)
     ========================================================= */
  var EPOCH = Date.parse("2026-01-01T00:00:00Z");

  var state = {
    playlist: [],
    cumulative: [],
    totalSeconds: 0,
    currentIndex: -1,
    isPlaying: false,
    resyncTimer: null
  };

  var audio = document.getElementById('player');
  var playToggle = document.getElementById('playToggle');
  var playIcon = document.getElementById('playIcon');
  var volSlider = document.getElementById('volSlider');

  var ICON_PLAY = '<path d="M8 5v14l11-7z"/>';
  var ICON_PAUSE = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';

  function fmtTime(sec){
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec/60), s = sec%60;
    return (m<10?'0':'')+m+':'+(s<10?'0':'')+s;
  }
  function fmtClock(ms){
    try{ return new Date(ms).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}); }
    catch(e){ return '--:--'; }
  }
  function escapeHtml(s){
    var d = document.createElement('div');
    d.textContent = s;
    return d.innerHTML;
  }

  function buildCumulative(playlist){
    var acc = 0, cum = [];
    for (var i=0;i<playlist.length;i++){ cum.push(acc); acc += playlist[i].duration; }
    return {cum: cum, total: acc};
  }

  function getPlaybackState(nowMs){
    var totalMs = state.totalSeconds * 1000;
    if (totalMs <= 0) return null;
    var elapsed = nowMs - EPOCH;
    var pos = ((elapsed % totalMs) + totalMs) % totalMs;
    var posSec = pos / 1000;
    var idx = 0;
    for (var i=0;i<state.playlist.length;i++){
      if (posSec >= state.cumulative[i]) idx = i; else break;
    }
    return { index: idx, offset: posSec - state.cumulative[idx] };
  }

  // ---- elementos que SOLO existen en index.html (se consultan en vivo,
  // nunca se cachean, para que sigan funcionando tras un cambio de pagina) ----
  function $id(id){ return document.getElementById(id); }

  function buildWaveform(){
    var wf = $id('waveform');
    if (!wf) return;
    var n = 40, html = '';
    for (var i=0;i<n;i++){
      var base = 20 + Math.random()*35;
      var dur = (0.6 + Math.random()*0.9).toFixed(2);
      var delay = (-(Math.random()*1.4)).toFixed(2);
      html += '<i style="height:'+base.toFixed(0)+'%;animation-duration:'+dur+'s;animation-delay:'+delay+'s;"></i>';
    }
    wf.innerHTML = html;
  }

  function setLiveUI(on){
    ['liveChip','liveChip2','liveChip3'].forEach(function(id){
      var el = $id(id);
      if (el) el.classList.toggle('on', on);
    });
    var l1 = $id('liveChipLabel'); if (l1) l1.textContent = on ? 'EN VIVO' : 'FUERA DE AIRE';
    var l2 = $id('liveChipLabel2'); if (l2) l2.textContent = on ? 'EN VIVO' : 'OFFLINE';
    var l3 = $id('liveChipLabel3'); if (l3) l3.textContent = on ? 'AL AIRE AHORA' : 'FUERA DE AIRE';
    var wf = $id('waveform'); if (wf) wf.classList.toggle('playing', on);
    var sonarWrap = $id('sonarWrap'); if (sonarWrap) sonarWrap.classList.toggle('active', on);
    if (playIcon) playIcon.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
    var sonarIcon = $id('sonarIcon'); if (sonarIcon) sonarIcon.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
  }

  function renderNowPlaying(track){
    var barTitle = $id('barTitle');
    if (barTitle) barTitle.textContent = track.title;
    var npTitle = $id('npTitle'); if (npTitle) npTitle.textContent = track.title;
    var npTotal = $id('npTotal'); if (npTotal) npTotal.textContent = fmtTime(track.duration);
    updateMediaSession(track);
  }

  function updateMediaSession(track){
    if (!('mediaSession' in navigator)) return;
    try{
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title, artist: 'Kausay Radio', album: 'Folclor andino en vivo',
        artwork: [{ src: 'images/logo.png', sizes: '320x320', type: 'image/png' }]
      });
      navigator.mediaSession.setActionHandler('play', function(){ attemptPlay(); });
      navigator.mediaSession.setActionHandler('pause', function(){ audio.pause(); });
    }catch(e){}
  }
  function setMediaSessionState(s){
    if ('mediaSession' in navigator){ try{ navigator.mediaSession.playbackState = s; }catch(e){} }
  }

  function attemptPlay(){
    var p = audio.play();
    if (p && p.catch){
      p.catch(function(){
        state.isPlaying = false;
        setLiveUI(false);
        setMediaSessionState('paused');
        var tuneBtn = $id('tuneBtn');
        var tuneBtnLabel = $id('tuneBtnLabel');
        if (tuneBtn){ tuneBtn.hidden = false; tuneBtn.disabled = false; }
        if (tuneBtnLabel) tuneBtnLabel.textContent = 'Reanudar';
      });
    }
  }

  function renderSchedule(){
    var list = $id('trackList');
    if (!list) return;
    var now = Date.now();
    var ps = getPlaybackState(now);
    if (!ps) return;
    var rows = '';
    var msToNext = (state.cumulative[ps.index] + state.playlist[ps.index].duration - (state.cumulative[ps.index] + ps.offset)) * 1000;
    var runningClock = now + msToNext;
    var n = state.playlist.length;
    var count = Math.min(8, n);
    for (var k=0; k<count; k++){
      var idx = (ps.index + 1 + k) % n;
      var tr = state.playlist[idx];
      rows += '<div class="track-row">'+
                '<span class="t-num mono">'+String(idx+1).padStart(3,'0')+'</span>'+
                '<span class="t-title">'+escapeHtml(tr.title)+'</span>'+
                '<span class="t-time mono">'+fmtClock(runningClock)+'</span>'+
              '</div>';
      runningClock += tr.duration * 1000;
    }
    list.innerHTML = rows;
    var cycleInfo = $id('cycleInfo');
    if (cycleInfo) cycleInfo.textContent = 'ciclo de ' + Math.round(state.totalSeconds/3600) + 'h';
  }

  function tickProgress(){
    if (!state.isPlaying || !audio.duration) return;
    var pct = (audio.currentTime / audio.duration) * 100;
    var npProgress = $id('npProgress'); if (npProgress) npProgress.style.width = pct + '%';
    var barProgress = $id('barProgress'); if (barProgress) barProgress.style.width = pct + '%';
    var npElapsed = $id('npElapsed'); if (npElapsed) npElapsed.textContent = fmtTime(audio.currentTime);
    var barTime = $id('barTime'); if (barTime) barTime.textContent = fmtTime(audio.currentTime) + ' / ' + fmtTime(audio.duration);
  }

  function playFromClock(seekTolerant){
    var ps = getPlaybackState(Date.now());
    if (!ps) return false;
    var track = state.playlist[ps.index];
    var trackChanged = state.currentIndex !== ps.index;
    if (trackChanged){
      state.currentIndex = ps.index;
      renderNowPlaying(track);
      audio.src = track.url;
      var target = ps.offset;
      audio.addEventListener('loadedmetadata', function onMeta(){
        audio.removeEventListener('loadedmetadata', onMeta);
        try{ audio.currentTime = Math.min(target, Math.max(0, audio.duration - 0.5)); }catch(e){}
        attemptPlay();
      });
      audio.load();
    } else if (seekTolerant && Math.abs(audio.currentTime - ps.offset) > 2.5){
      audio.currentTime = ps.offset;
    }
    renderSchedule();
    return trackChanged;
  }

  function startResyncLoop(){
    if (state.resyncTimer) clearInterval(state.resyncTimer);
    state.resyncTimer = setInterval(function(){ playFromClock(true); }, 20000);
  }

  function startStation(){
    var tuneBtn = $id('tuneBtn');
    var tuneBtnLabel = $id('tuneBtnLabel');
    if (tuneBtn) tuneBtn.disabled = true;
    audio.volume = parseFloat(volSlider.value);
    var trackChanged = playFromClock(true);
    if (!trackChanged && audio.paused) attemptPlay();
    startResyncLoop();
    if (tuneBtn){ tuneBtn.hidden = true; tuneBtn.disabled = false; }
    if (tuneBtnLabel) tuneBtnLabel.textContent = 'Sintonizar';
  }

  function handlePlayToggle(){
    if (!state.playlist.length) return;
    if (audio.paused){
      if (!audio.src) { startStation(); return; }
      attemptPlay();
    } else {
      audio.pause();
    }
  }

  audio.addEventListener('ended', function(){ playFromClock(false); });
  audio.addEventListener('error', function(){
    setTimeout(function(){ playFromClock(false); }, 1500);
  });
  audio.addEventListener('timeupdate', tickProgress);
  audio.addEventListener('play', function(){ state.isPlaying = true; setLiveUI(true); setMediaSessionState('playing'); });
  audio.addEventListener('pause', function(){ state.isPlaying = false; setLiveUI(false); setMediaSessionState('paused'); });

  // Al volver de segundo plano, resincroniza de inmediato.
  document.addEventListener('visibilitychange', function(){
    if (document.visibilityState === 'visible' && state.playlist.length && audio.src){
      var trackChanged = playFromClock(true);
      if (!trackChanged && audio.paused) attemptPlay();
    }
  });

  if (playToggle) playToggle.addEventListener('click', handlePlayToggle);

  if (volSlider){
    volSlider.addEventListener('input', function(){
      audio.volume = parseFloat(volSlider.value);
      try{ localStorage.setItem('kausay-vol', volSlider.value); }catch(e){}
    });
    try{
      var savedVol = localStorage.getItem('kausay-vol');
      if (savedVol !== null) volSlider.value = savedVol;
    }catch(e){}
  }

  // Clics en elementos que viven DENTRO de <main> (se reemplazan al navegar):
  // se usa delegacion de eventos en document.body para que sigan funcionando
  // aunque el DOM original se haya sustituido por uno nuevo.
  document.addEventListener('click', function(e){
    if (e.target.closest('#tuneBtn, #sonarCore')){ handlePlayToggle(); return; }

    var tabBtn = e.target.closest('.tab-btn');
    if (tabBtn){
      var target = tabBtn.getAttribute('data-panel');
      document.querySelectorAll('.tab-btn').forEach(function(b){ b.classList.toggle('active', b === tabBtn); });
      document.querySelectorAll('[data-panel-content]').forEach(function(p){
        p.hidden = p.getAttribute('data-panel-content') !== target;
      });
      return;
    }

    if (e.target.closest('#galPrev, #galNext')){
      var dir = e.target.closest('#galPrev') ? -1 : 1;
      var track = $id('galleryTrack');
      if (track){
        var slide = track.querySelector('.gallery-slide');
        var amount = slide ? slide.getBoundingClientRect().width + 14 : 300;
        track.scrollBy({ left: dir * amount, behavior: 'smooth' });
      }
      return;
    }
  });

  function loadPlaylistAndPaint(){
    fetch('./playlist.json')
      .then(function(r){ return r.json(); })
      .then(function(data){
        state.playlist = data;
        var built = buildCumulative(data);
        state.cumulative = built.cum;
        state.totalSeconds = built.total;
        paintHome();
      })
      .catch(function(err){
        var npTitle = $id('npTitle');
        if (npTitle) npTitle.textContent = 'No se pudo cargar playlist.json';
        var list = $id('trackList');
        if (list) list.innerHTML = '<div class="track-row"><span class="t-num mono">!</span><span class="t-title">Error: '+escapeHtml(String(err))+'</span><span class="t-time mono"></span></div>';
      });
  }

  // Repinta la pantalla de inicio (dial, "ahora suena", lista, forma de onda)
  // con el estado actual. Se llama al cargar y cada vez que se vuelve a
  // "Inicio" mediante navegacion suave, para poblar los elementos recien
  // insertados en el DOM.
  function paintHome(){
    buildWaveform();
    if (!state.playlist.length) return;
    var ps = getPlaybackState(Date.now());
    if (!ps) return;
    renderNowPlaying(state.playlist[state.currentIndex !== -1 ? state.currentIndex : ps.index]);
    renderSchedule();
    setLiveUI(state.isPlaying);
  }

  function resetCaptcha(){
    var capA = $id('capA'), capB = $id('capB'), fCheck = $id('fCheck');
    if (!capA || !capB || !fCheck) return;
    var a = 1 + Math.floor(Math.random()*8);
    var b = 1 + Math.floor(Math.random()*8);
    capA.textContent = a; capB.textContent = b; fCheck.value = '';
    window.__kausayCaptchaSum = a + b;
  }

  /* =========================================================
     FORMULARIO DE CONTACTO (Buzon) - delegado, sigue funcionando
     aunque el formulario se vuelva a insertar tras una navegacion
     ========================================================= */
  var WEB3FORMS_KEY = "ee8a7e05-cc03-47ca-a5ea-922037aaf3ca";

  document.addEventListener('submit', function(e){
    var form = e.target.closest('#contactForm');
    if (!form) return;
    e.preventDefault();

    var status = $id('formStatus');
    var submitBtn = $id('submitBtn');
    var submitLabel = $id('submitLabel');
    var fCheck = $id('fCheck');

    function showStatus(ok, msg){
      if (!status) return;
      status.hidden = false;
      status.textContent = msg;
      status.className = 'form-status ' + (ok ? 'ok' : 'err');
    }

    if (form.botcheck && form.botcheck.checked) return; // honeypot

    if (parseInt(fCheck.value, 10) !== window.__kausayCaptchaSum){
      showStatus(false, 'La verificación no coincide. Intenta de nuevo.');
      resetCaptcha();
      return;
    }

    var payload = {
      access_key: WEB3FORMS_KEY,
      name: form.name.value,
      email: form.email.value,
      subject: 'Kausay Radio: ' + form.subject.value,
      message: form.message.value
    };

    if (submitBtn) submitBtn.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Enviando…';
    if (status) status.hidden = true;

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(function(r){ return r.json(); })
    .then(function(data){
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Enviar mensaje';
      if (data.success){
        showStatus(true, '✓ Mensaje enviado, ¡gracias! Te responderemos pronto.');
        form.reset();
        resetCaptcha();
      } else {
        showStatus(false, 'No se pudo enviar. Prueba escribiendo por WhatsApp.');
      }
    })
    .catch(function(){
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Enviar mensaje';
      showStatus(false, 'No se pudo enviar. Prueba escribiendo por WhatsApp.');
    });
  });

  /* =========================================================
     NAVEGACION SUAVE (sin recargar la pagina): intercepta los
     clics en el menu y el logo, trae el HTML con fetch y
     reemplaza solo <main>, para que el audio nunca se detenga.
     ========================================================= */
  var PAGES = ['index', 'nosotros', 'buzon'];

  function pageKeyFromPath(path){
    var file = path.split('/').pop();
    if (file === '' || file === 'index.html') return 'index';
    if (file === 'nosotros.html') return 'nosotros';
    if (file === 'buzon.html') return 'buzon';
    return null;
  }

  function updateActiveNav(key){
    document.querySelectorAll('.topnav a').forEach(function(a){
      var k = pageKeyFromPath(new URL(a.getAttribute('href'), location.href).pathname);
      a.classList.toggle('active', k === key);
    });
  }

  function afterPageSwap(key){
    updateActiveNav(key);
    if (key === 'index') paintHome();
    else if (key === 'buzon') resetCaptcha();
  }

  function loadPage(path, key, pushUrl){
    fetch(path)
      .then(function(r){ return r.text(); })
      .then(function(html){
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var newMain = doc.querySelector('main');
        var curMain = document.querySelector('main');
        if (!newMain || !curMain){ location.href = path; return; }
        curMain.replaceWith(newMain);
        document.title = doc.title;
        if (pushUrl) history.pushState({}, '', path);
        window.scrollTo(0, 0);
        afterPageSwap(key);
      })
      .catch(function(){ location.href = path; });
  }

  document.addEventListener('click', function(e){
    var a = e.target.closest('a');
    if (!a) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var url;
    try{ url = new URL(a.getAttribute('href'), location.href); }catch(err){ return; }
    if (url.origin !== location.origin) return;
    var key = pageKeyFromPath(url.pathname);
    if (!key) return;
    if (url.pathname === location.pathname) { e.preventDefault(); return; }
    e.preventDefault();
    loadPage(url.pathname, key, true);
  });

  window.addEventListener('popstate', function(){
    var key = pageKeyFromPath(location.pathname);
    if (key) loadPage(location.pathname, key, false);
  });

  /* =========================================================
     INICIALIZACION
     ========================================================= */
  resetCaptcha();
  loadPlaylistAndPaint();
})();
