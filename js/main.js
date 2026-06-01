/* ============================================================
   APRENDER SIN FRONTERAS — Funcionalidad de Accesibilidad
   Implementación de los principios POUR (WCAG 2.1)
   ============================================================ */

(function() {
  'use strict';

  /* ===== Persistencia de preferencias de accesibilidad ===== */
  const STORAGE_KEY = 'preferencias-accesibilidad';

  function cargarPreferencias() {
    try {
      const guardadas = localStorage.getItem(STORAGE_KEY);
      return guardadas ? JSON.parse(guardadas) : {};
    } catch (e) {
      return {};
    }
  }

  function guardarPreferencias(prefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (e) {
      // localStorage podría no estar disponible
    }
  }

  function aplicarPreferencias() {
    const prefs = cargarPreferencias();
    const body = document.body;

    body.classList.toggle('alto-contraste', !!prefs.altoContraste);
    body.classList.toggle('escala-grises', !!prefs.escalaGrises);
    body.classList.toggle('texto-grande', prefs.tamanoTexto === 'grande');
    body.classList.toggle('texto-muy-grande', prefs.tamanoTexto === 'muy-grande');
    body.classList.toggle('enlaces-subrayados', !!prefs.enlacesSubrayados);
    body.classList.toggle('espaciado-amplio', !!prefs.espaciadoAmplio);
    body.classList.toggle('sin-animaciones', !!prefs.sinAnimaciones);

    // Sincronizar estado de los botones
    document.querySelectorAll('[data-accion]').forEach(btn => {
      const accion = btn.getAttribute('data-accion');
      let activo = false;

      switch(accion) {
        case 'alto-contraste': activo = !!prefs.altoContraste; break;
        case 'escala-grises': activo = !!prefs.escalaGrises; break;
        case 'texto-grande': activo = prefs.tamanoTexto === 'grande'; break;
        case 'texto-muy-grande': activo = prefs.tamanoTexto === 'muy-grande'; break;
        case 'texto-normal': activo = !prefs.tamanoTexto || prefs.tamanoTexto === 'normal'; break;
        case 'enlaces-subrayados': activo = !!prefs.enlacesSubrayados; break;
        case 'espaciado-amplio': activo = !!prefs.espaciadoAmplio; break;
        case 'sin-animaciones': activo = !!prefs.sinAnimaciones; break;
      }

      btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
    });
  }

  /* ===== Anuncios para lector de pantalla ===== */
  function anunciar(mensaje) {
    let region = document.getElementById('region-anuncios');
    if (!region) {
      region = document.createElement('div');
      region.id = 'region-anuncios';
      region.setAttribute('role', 'status');
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'true');
      region.className = 'sr-only';
      document.body.appendChild(region);
    }
    // Limpiar y luego añadir para que se anuncie
    region.textContent = '';
    setTimeout(() => { region.textContent = mensaje; }, 100);
  }

  /* ===== Manejo de acciones de accesibilidad ===== */
  function manejarAccion(accion) {
    const prefs = cargarPreferencias();

    switch(accion) {
      case 'alto-contraste':
        prefs.altoContraste = !prefs.altoContraste;
        anunciar(prefs.altoContraste ? 'Alto contraste activado' : 'Alto contraste desactivado');
        break;
      case 'escala-grises':
        prefs.escalaGrises = !prefs.escalaGrises;
        anunciar(prefs.escalaGrises ? 'Escala de grises activada' : 'Escala de grises desactivada');
        break;
      case 'texto-grande':
        prefs.tamanoTexto = prefs.tamanoTexto === 'grande' ? 'normal' : 'grande';
        anunciar(prefs.tamanoTexto === 'grande' ? 'Texto grande activado' : 'Texto normal');
        break;
      case 'texto-muy-grande':
        prefs.tamanoTexto = prefs.tamanoTexto === 'muy-grande' ? 'normal' : 'muy-grande';
        anunciar(prefs.tamanoTexto === 'muy-grande' ? 'Texto muy grande activado' : 'Texto normal');
        break;
      case 'texto-normal':
        prefs.tamanoTexto = 'normal';
        anunciar('Texto en tamaño normal');
        break;
      case 'enlaces-subrayados':
        prefs.enlacesSubrayados = !prefs.enlacesSubrayados;
        anunciar(prefs.enlacesSubrayados ? 'Enlaces subrayados' : 'Enlaces sin subrayar');
        break;
      case 'espaciado-amplio':
        prefs.espaciadoAmplio = !prefs.espaciadoAmplio;
        anunciar(prefs.espaciadoAmplio ? 'Espaciado amplio activado' : 'Espaciado normal');
        break;
      case 'sin-animaciones':
        prefs.sinAnimaciones = !prefs.sinAnimaciones;
        anunciar(prefs.sinAnimaciones ? 'Animaciones desactivadas' : 'Animaciones activadas');
        break;
      case 'restablecer':
        document.querySelectorAll('[data-accion]').forEach(btn => btn.setAttribute('aria-pressed', 'false'));
        localStorage.removeItem(STORAGE_KEY);
        anunciar('Preferencias restablecidas');
        aplicarPreferencias();
        return;
    }

    guardarPreferencias(prefs);
    aplicarPreferencias();
  }

  /* ===== Panel de accesibilidad ===== */
  function inicializarPanelAccesibilidad() {
    const btnAbrir = document.getElementById('btn-accesibilidad');
    const panel = document.getElementById('panel-accesibilidad');

    if (!btnAbrir || !panel) return;

    btnAbrir.addEventListener('click', function() {
      const estaAbierto = panel.getAttribute('aria-hidden') === 'false';
      panel.setAttribute('aria-hidden', estaAbierto ? 'true' : 'false');
      btnAbrir.setAttribute('aria-expanded', estaAbierto ? 'false' : 'true');

      if (!estaAbierto) {
        // Mover foco al primer botón cuando se abre
        const primerBoton = panel.querySelector('button');
        if (primerBoton) setTimeout(() => primerBoton.focus(), 100);
      }
    });

    // Cerrar con Escape
    panel.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        panel.setAttribute('aria-hidden', 'true');
        btnAbrir.setAttribute('aria-expanded', 'false');
        btnAbrir.focus();
      }
    });

    // Cerrar al hacer clic fuera
    document.addEventListener('click', function(e) {
      if (!panel.contains(e.target) && e.target !== btnAbrir && !btnAbrir.contains(e.target)) {
        panel.setAttribute('aria-hidden', 'true');
        btnAbrir.setAttribute('aria-expanded', 'false');
      }
    });

    // Botones de acción
    document.querySelectorAll('[data-accion]').forEach(btn => {
      btn.addEventListener('click', function() {
        manejarAccion(this.getAttribute('data-accion'));
      });
    });
  }

  /* ===== Menú móvil ===== */
  function inicializarMenuMovil() {
    const btnMenu = document.getElementById('btn-menu-movil');
    const navPrincipal = document.getElementById('nav-principal');

    if (!btnMenu || !navPrincipal) return;

    btnMenu.addEventListener('click', function() {
      const expandido = navPrincipal.getAttribute('aria-expanded') === 'true';
      navPrincipal.setAttribute('aria-expanded', expandido ? 'false' : 'true');
      btnMenu.setAttribute('aria-expanded', expandido ? 'false' : 'true');
      btnMenu.textContent = expandido ? '☰ Menú' : '✕ Cerrar';
    });
  }

  /* ===== Validación accesible de formulario ===== */
  function inicializarFormulario() {
    const formulario = document.getElementById('formulario-contacto');
    if (!formulario) return;

    formulario.addEventListener('submit', function(e) {
      e.preventDefault();
      let valido = true;
      const errores = [];

      // Limpiar errores previos
      formulario.querySelectorAll('[aria-invalid]').forEach(c => c.removeAttribute('aria-invalid'));
      formulario.querySelectorAll('.campo-error').forEach(e => e.textContent = '');

      // Validar nombre
      const nombre = document.getElementById('nombre');
      if (nombre && !nombre.value.trim()) {
        nombre.setAttribute('aria-invalid', 'true');
        document.getElementById('error-nombre').textContent = 'Por favor escribe tu nombre completo.';
        errores.push('nombre');
        valido = false;
      }

      // Validar correo
      const correo = document.getElementById('correo');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (correo && (!correo.value.trim() || !emailPattern.test(correo.value))) {
        correo.setAttribute('aria-invalid', 'true');
        document.getElementById('error-correo').textContent = 'Por favor escribe un correo electrónico válido (ej: nombre@ejemplo.com).';
        errores.push('correo');
        valido = false;
      }

      // Validar asunto
      const asunto = document.getElementById('asunto');
      if (asunto && !asunto.value) {
        asunto.setAttribute('aria-invalid', 'true');
        document.getElementById('error-asunto').textContent = 'Por favor selecciona un asunto.';
        errores.push('asunto');
        valido = false;
      }

      // Validar mensaje
      const mensaje = document.getElementById('mensaje');
      if (mensaje && mensaje.value.trim().length < 10) {
        mensaje.setAttribute('aria-invalid', 'true');
        document.getElementById('error-mensaje').textContent = 'Tu mensaje debe tener al menos 10 caracteres.';
        errores.push('mensaje');
        valido = false;
      }

      if (!valido) {
        anunciar('El formulario tiene ' + errores.length + ' error' + (errores.length > 1 ? 'es' : '') + '. Por favor revisa los campos marcados.');
        // Mover foco al primer error
        const primerError = formulario.querySelector('[aria-invalid="true"]');
        if (primerError) primerError.focus();
      } else {
        // Simulación de envío exitoso
        const exito = document.getElementById('mensaje-exito');
        if (exito) {
          exito.hidden = false;
          exito.focus();
          anunciar('Tu mensaje ha sido enviado correctamente. Te contactaremos pronto.');
          formulario.reset();
          // Auto-ocultar después de 8 segundos
          setTimeout(() => { exito.hidden = true; }, 8000);
        }
      }
    });
  }

  /* ===== Resaltar página actual en navegación ===== */
  function marcarPaginaActual() {
    const paginaActual = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-principal a').forEach(enlace => {
      const href = enlace.getAttribute('href');
      if (href === paginaActual || (paginaActual === '' && href === 'index.html')) {
        enlace.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ===== Detectar preferencias del sistema ===== */
  function detectarPreferenciasSistema() {
    // Si el usuario prefiere movimiento reducido, aplicar
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const prefs = cargarPreferencias();
      if (prefs.sinAnimaciones === undefined) {
        prefs.sinAnimaciones = true;
        guardarPreferencias(prefs);
      }
    }
  }

  /* ===== Inicialización ===== */
  document.addEventListener('DOMContentLoaded', function() {
    detectarPreferenciasSistema();
    aplicarPreferencias();
    inicializarPanelAccesibilidad();
    inicializarMenuMovil();
    inicializarFormulario();
    marcarPaginaActual();
  });

})();
