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

  /* =========================================================
     IDIOMA: ES / KI (persistente en todas las paginas)
     Traduccion kichwa: borrador de demostracion basado en el
     diccionario oficial DINEIB (2009) y en radioiluman.ec; no es
     una traduccion profesional revisada por un hablante nativo.
     ========================================================= */
  var I18N = {
    nav_inicio: { es:'Inicio', ki:'Kallari' },
    nav_nosotros: { es:'Nosotros', ki:'Ñukanchik' },
    nav_buzon: { es:'Buzón', ki:'Kayachinkapak' },

    EN_VIVO: { es:'EN VIVO', ki:'Wayrapi' },
    FUERA_DE_AIRE: { es:'FUERA DE AIRE', ki:'Mana wayrapichu' },
    OFFLINE: { es:'OFFLINE', ki:'Mana wayrapichu' },
    AL_AIRE_AHORA: { es:'AL AIRE AHORA', ki:'Kunan Pacha Wayraman' },

    tune_sintonizar: { es:'Sintonizar', ki:'Uyachik anta' },
    tune_reanudar: { es:'Reanudar', ki:'Kutin ruray' },
    bar_default_title: { es:'Toca sintonizar para empezar', ki:'Kallarinkapak tuksay' },

    np_label: { es:'AHORA SUENA', ki:'Kunan Takin' },
    np_loading: { es:'Cargando programación…', ki:'Uyarikunata apamushpa…' },
    playlist_error: { es:'No se pudo cargar playlist.json', ki:'Playlist.json-ta mana apamunallachu' },

    hero_eyebrow1: { es:'Transmisión continua · sincronizada para todos', ki:'Tukuy pachapi uyachikuna · tukuykunapak' },
    hero_lede: { es:'La música de los pueblos andinos de Ecuador y de toda Latinoamérica: kichwas, quechuas, aymaras y tantas otras naciones que han llevado la zampoña, el charango y la quena de generación en generación. Kausay Radio transmite esa herencia viva, sin parar, para quien quiera escucharla.',
      ki:'Kichwa, runa, aymara shinallatak Ecuador, tukuy Abya Yala ayllullaktakunapak takikunami kaypi uyarin: zampoña, charango, kena nishkakunawan, watan watan apushka kawsay. Kausay Radio kay kawsayta kawsachishpa, mana saksashpa, pipash uyashun nishpaka uyachin.' },

    en_el_dial: { es:'En el dial', ki:'Antapi' },
    proximas_rotacion: { es:'Próximas en la rotación', ki:'Katik takikuna' },
    cycle_of: { es:'ciclo de ', ki:'muyuy ' },
    loading_playlist: { es:'Cargando playlist.json…', ki:'Playlist.json-ta apamushpa…' },

    raices_y_gente: { es:'Raíces y gente', ki:'Sapikuna, Runakunapash' },
    tab_kausay: { es:'Kausay', ki:'Kausay' },
    tab_salasaca: { es:'Pueblo Salasaca', ki:'Salasaka Ayllullakta' },

    raices_eyebrow: { es:'Raíces', ki:'Sapikuna' },
    kausay_title: { es:'Kausay: la palabra kichwa para "vida"', ki:'Kawsay: kichwa shimipi "vida" nishka' },
    kausay_p1: { es:'En la cosmovisión andina, kausay no es solo existir: es vivir en equilibrio con la Pachamama, la comunidad y la música que acompaña cada siembra, cada cosecha y cada fiesta. El sonido de la zampoña, el charango, la quena y el bombo ha marcado ese ritmo durante generaciones.',
      ki:'Runakunapak yuyaypika, kawsayka mana kikillata tiyanachu kan: Pachamamawan, ayllullaktawan, takiwanmi alli kawsana kan. Sapan tarpuy pachapi, pallay pachapi, raymikunapipash takikuna uyarin. Zampoña, charango, kena, wankarkunapa takinmi, ashtawan watakunata kawsachishka.' },
    kausay_p2: { es:'Esta rotación reúne sanjuanitos, albazos, yaravíes y otras piezas del folclor andino de Ecuador y de toda la región, para que ese sonido siga vivo, sonando sin parar, para quien quiera escucharlo.',
      ki:'Kay antaka sanjuanito, albazo, yaraví shinallatak Ecuador tukuy suyumanta, tukuy markakunamanta shuk takikunatami tantachin. Chay takika kawsashkami kachun, mana saksashpa tukuy pacha uyarichun, pipash uyashun nishpaka.' },

    dedicado_a: { es:'Dedicado a', ki:'Kushkami' },
    salasaca_title: { es:'El pueblo Salasaca', ki:'Salasaka ayllullakta' },
    salasaca_p1: { es:'El pueblo Salasaca vive en 17 comunidades del cantón Pelileo, en Tungurahua, y es uno de los pueblos kichwa de la Sierra ecuatoriana. Música y fiesta van de la mano en su calendario: las fiestas de Caporales marcan la primera cosecha, Corpus Christi la gran cosecha y los Pendoneros y Capitán acompañan la siembra, todas al son del pingullo y el bombo. En junio, el Inti Raymi reúne danzas y rituales colectivos durante varios días.',
      ki:'Salasaka ayllullaktaka Tungurahua suyupi, Pelileo kitipi, chunka kanchis ayllukunapi kawsanmi, Ecuador urkukunapa kichwa runakunamanta shuk kanmi. Takiwan raymiwanka pakta purinmi: Caporales raymi ñawpa pallayta rikuchin, Corpus Christi hatun pallayta, Pendoneros Capitánpash tarpuyta katinmi, tukuyta pingullowan wankarwanmi takinakun. Sakan killapi, Inti Raymika tushuykunata, raymikunatapash achka punchakunata tantachin.' },
    salasaca_p2: { es:'Se les reconoce por su vestimenta: camisa y pantalón blanco de lienzo, poncho negro largo y angosto, sombrero de lana blanco con cinta roja o verde. También por sus tapices tejidos a mano en telares, teñidos con cochinilla, índigo y nogal, que cuentan su historia hilo a hilo. Esta sección de Kausay Radio es un pequeño homenaje a esa identidad que sigue viva.',
      ki:'Paykunapak churanawanmi rikchak kan: yurak kushma, yurak pantalón, suni kichki yana poncho, yurak millma muchiku puka u waylla sinchiwan. Shinallatak maki awashka kumpi tapizkunawanpash rikchak kan, cochinilla, índigo, nogalwan tullpushka, puchka puchkamanta paykunapak kawsayta willan. Kay Kausay Radio-pak rakika chay kawsashka kikinyarimanta uchilla yupaychaymi kan.' },

    lbl_habitantes: { es:'habitantes', ki:'kawsakkuna' },
    lbl_comunidades: { es:'comunidades', ki:'ayllullaktakuna' },
    lbl_idioma_vivo: { es:'idioma vivo', ki:'kawsak shimi' },
    lbl_tejidos_telar: { es:'tejidos en telar', ki:'awanakaspipi awashka' },

    galeria_eyebrow: { es:'En imágenes', ki:'Rikchaykunapi' },
    galeria_title: { es:'Fiestas y comparsas del pueblo Salasaca', ki:'Salasaka ayllullaktapak raymikuna, comparsakunapash' },
    cap1: { es:'Comparsa con pingullo y bombo', ki:'Pingullo, wankarwan comparsa' },
    cap2: { es:'Vestimenta ceremonial de fiesta', ki:'Raymipak churana' },
    cap3: { es:'Músicos en desfile por las calles', ki:'Takikkuna ñankunapi purishpa' },
    cap4: { es:'La comunidad reunida', ki:'Ayllullakta tantanakushka' },
    cap5: { es:'Monumento al hombre salasaca', ki:'Salasaka runapak rikchay' },
    cap6: { es:'Vida tradicional representada', ki:'Ñawpa kawsay rikuchishka' },
    cap7: { es:'Comparsa en desfile', ki:'Comparsa purishpa' },

    cobertura_eyebrow: { es:'Cobertura', ki:'Chayana' },
    cobertura_title: { es:'Nuestra cobertura', ki:'Ñukanchik chayana' },
    cobertura_p: { es:'Kausay Radio no tiene antena ni frecuencia propia: transmite 100% online, para que cualquiera, en cualquier parte del mundo, pueda escuchar el folclor andino y conocer un poco más sobre el pueblo Salasaca, en Pelileo, Tungurahua.',
      ki:'Kausay Radio-ka mana anta ni frecuenciata charinchu: tukuy añawlikipi uyachin, pipash, maymipash, kichwa takikunata uyashpa, Salasaka ayllullaktamanta ashtawan yachachun.' },
    lbl_24_7: { es:'transmisión 24/7', ki:'tukuy punchakuna' },
    lbl_internet: { es:'alcance por internet', ki:'añawlikipi chayana' },
    lbl_dedicado_pueblo: { es:'dedicado al pueblo', ki:'ayllullaktapak' },

    buzon_title: { es:'¿Quieres escribirnos?', ki:'¿Killkayta munankichu?' },
    buzon_intro: { es:'Estamos para escucharte. Pedidos de canciones, saludos o comentarios sobre la radio: escríbenos y te respondemos lo antes posible.',
      ki:'Kikinta uyankapakmi kapanchik. Takikunata mañay, napaykuna, ima yuyaykunapash: killkawapay, utka kutichishunmi.' },
    lbl_ubicacion: { es:'Ubicación', ki:'Kuskaman' },
    form_card_title: { es:'Envíanos un mensaje', ki:'Shuk kachayta kachamupaychik' },
    lbl_nombre: { es:'Nombre', ki:'Shuti' },
    ph_nombre: { es:'Tu nombre completo', ki:'Tukuy kikinpa shutita' },
    lbl_correo: { es:'Correo electrónico', ki:'Zirmachaski' },
    lbl_motivo: { es:'Motivo', ki:'Imamanta' },
    opt_cancion: { es:'Pedido de canción', ki:'Takita mañay' },
    opt_saludo: { es:'Saludo', ki:'Napay' },
    opt_comentario: { es:'Comentario o sugerencia', ki:'Llaktayuk rimari' },
    opt_otro: { es:'Otro', ki:'Chayshuk' },
    lbl_mensaje: { es:'Mensaje', ki:'Willay' },
    ph_mensaje: { es:'Cuéntanos en qué podemos ayudarte...', ki:'Willachiwapay imakupita yanapay ushapanchik' },
    verif_label: { es:'Verificación: ¿cuánto es', ki:'Alliyachaykay: Mashnatak kan' },
    ph_resultado: { es:'Escribe el resultado', ki:'Tukukta killkapay' },
    btn_enviar: { es:'Enviar mensaje', ki:'Kachayta kachana' },
    sending: { es:'Enviando…', ki:'Kachashpa…' },
    msg_ok: { es:'✓ Mensaje enviado, ¡gracias! Te responderemos pronto.', ki:'✓ Willay kachashkami, Yupaychanimi! Utka kutichishunmi.' },
    msg_captcha_fail: { es:'La verificación no coincide. Intenta de nuevo.', ki:'Alliyachaykayka mana paktanchu. Kutin ruray.' },
    msg_send_fail: { es:'No se pudo enviar. Inténtalo de nuevo más tarde.', ki:'Mana kachari tukunchu. Kutin ruray.' },

    footer_copyright: { es:'© 2026 Kausay Radio · Todos los derechos reservados · Salasaca, Tungurahua, Ecuador · Desarrollado por Rene Masaquiza',
      ki:'© 2026 Kausay Radio · Tukuy hayñikuna wakaychishka · Salasaca, Tungurahua, Ecuador · Rene Masaquiza rurashka' }
  };

  var currentLang = 'es';
  function t(key){
    var e = I18N[key];
    if (!e) return '';
    return e[currentLang] || e.es || '';
  }

  function applyI18n(){
    document.documentElement.setAttribute('lang', currentLang === 'ki' ? 'qu' : 'es');
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      if (I18N[key]) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
      var key = el.getAttribute('data-i18n-ph');
      if (I18N[key]) el.placeholder = t(key);
    });
    document.querySelectorAll('.lang-btn').forEach(function(b){
      b.classList.toggle('active', b.getAttribute('data-lang') === currentLang);
    });
    // Textos dinamicos que no viven en el HTML estatico.
    var tuneBtnLabel = $id('tuneBtnLabel');
    if (tuneBtnLabel) tuneBtnLabel.textContent = t(state.tuneLabelKey || 'tune_sintonizar');
    setLiveUI(state.isPlaying);
    if (state.playlist.length) renderSchedule();
  }

  function setLang(lang){
    currentLang = (lang === 'ki') ? 'ki' : 'es';
    try{ localStorage.setItem('kausay-lang', currentLang); }catch(e){}
    applyI18n();
  }

  (function initLang(){
    var saved = null;
    try{ saved = localStorage.getItem('kausay-lang'); }catch(e){}
    currentLang = (saved === 'ki') ? 'ki' : 'es';
  })();

  document.addEventListener('click', function(e){
    var langBtn = e.target.closest('.lang-btn');
    if (!langBtn) return;
    setLang(langBtn.getAttribute('data-lang'));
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
    resyncTimer: null,
    tuneLabelKey: 'tune_sintonizar'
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
    var l1 = $id('liveChipLabel'); if (l1) l1.textContent = on ? t('EN_VIVO') : t('FUERA_DE_AIRE');
    var l2 = $id('liveChipLabel2'); if (l2) l2.textContent = on ? t('EN_VIVO') : t('OFFLINE');
    var l3 = $id('liveChipLabel3'); if (l3) l3.textContent = on ? t('AL_AIRE_AHORA') : t('FUERA_DE_AIRE');
    var wf = $id('waveform'); if (wf) wf.classList.toggle('playing', on);
    var sonarWrap = $id('sonarWrap'); if (sonarWrap) sonarWrap.classList.toggle('active', on);
    if (playIcon) playIcon.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
    var sonarIcon = $id('sonarIcon'); if (sonarIcon) sonarIcon.innerHTML = on ? ICON_PAUSE : ICON_PLAY;
  }

  function renderNowPlaying(track){
    var barTitle = $id('barTitle');
    if (barTitle){ barTitle.textContent = track.title; barTitle.removeAttribute('data-i18n'); }
    var npTitle = $id('npTitle'); if (npTitle){ npTitle.textContent = track.title; npTitle.removeAttribute('data-i18n'); }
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
        state.tuneLabelKey = 'tune_reanudar';
        if (tuneBtn){ tuneBtn.hidden = false; tuneBtn.disabled = false; }
        if (tuneBtnLabel) tuneBtnLabel.textContent = t('tune_reanudar');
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
    if (cycleInfo) cycleInfo.textContent = t('cycle_of') + Math.round(state.totalSeconds/3600) + 'h';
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
    state.tuneLabelKey = 'tune_sintonizar';
    if (tuneBtnLabel) tuneBtnLabel.textContent = t('tune_sintonizar');
  }

  // Recuerda si el oyente quiere la radio prendida, para poder reanudar
  // solo (sin que toque nada) cuando Android mata la pestaña en segundo
  // plano y la vuelve a cargar de cero al desbloquear el celular.
  function rememberPlaying(on){
    try{ localStorage.setItem('kausay-autoplay', on ? '1' : '0'); }catch(e){}
  }
  function wantsAutoplay(){
    try{ return localStorage.getItem('kausay-autoplay') === '1'; }catch(e){ return false; }
  }

  function handlePlayToggle(){
    if (!state.playlist.length) return;
    if (audio.paused){
      rememberPlaying(true);
      if (!audio.src) { startStation(); return; }
      attemptPlay();
    } else {
      rememberPlaying(false);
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
        if (wantsAutoplay() && audio.paused) startStation();
      })
      .catch(function(err){
        var npTitle = $id('npTitle');
        if (npTitle) npTitle.textContent = t('playlist_error');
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
      showStatus(false, t('msg_captcha_fail'));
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
    if (submitLabel) submitLabel.textContent = t('sending');
    if (status) status.hidden = true;

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(function(r){ return r.json(); })
    .then(function(data){
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = t('btn_enviar');
      if (data.success){
        showStatus(true, t('msg_ok'));
        form.reset();
        resetCaptcha();
      } else {
        showStatus(false, t('msg_send_fail'));
      }
    })
    .catch(function(){
      if (submitBtn) submitBtn.disabled = false;
      if (submitLabel) submitLabel.textContent = t('btn_enviar');
      showStatus(false, t('msg_send_fail'));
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
    applyI18n();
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
  applyI18n();
  resetCaptcha();
  loadPlaylistAndPaint();
})();
