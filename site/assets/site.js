var WA='94718978193';
var EMAIL='aztechnovacom@gmail.com';
var TYPES=['Portfolio','Landing','Advertising','CRM','LMS','Not sure yet'];
var app = document.getElementById('app');
var burger = document.getElementById('burger');
var mobileMenu = document.getElementById('mobileMenu');
var toast = document.getElementById('toast');
var toastTimer = null;
var rotateTimer = null;
var showcaseTimer = null;
var pendingStart = '';

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2600);
}

function closeMenu() {
  mobileMenu.classList.remove('open');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', 'Open menu');
}
document.getElementById('menuClose').addEventListener('click', closeMenu);
burger.addEventListener('click', function() {
  var open = mobileMenu.classList.toggle('open');
  burger.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

function bindPage() {
  // Reveal on scroll
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  app.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  // Trust stats count up once when scrolled into view
  var counters = app.querySelectorAll('[data-count]');
  if (counters.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var cio = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        var target = parseInt(e.target.getAttribute('data-count'), 10);
        var start = null;
        function tick(ts) {
          if (!start) start = ts;
          var t = Math.min((ts - start) / 1100, 1);
          e.target.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    counters.forEach(function(el){ cio.observe(el); });
  }

  // Interactive Design / Build / Grow showcase
  clearInterval(showcaseTimer);
  var showcaseWrap = document.getElementById('showcaseWrap');
  if (showcaseWrap) {
    var panels = Array.prototype.slice.call(showcaseWrap.querySelectorAll('[data-panel]'));
    var wordBtns = Array.prototype.slice.call(showcaseWrap.querySelectorAll('[data-word]'));
    var activePanel = 0;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var AUTO_MS = 4200;

    function restartProgress(panel) {
      var bar = panel.querySelector('.panel-progress');
      if (!bar) return;
      bar.style.animation = 'none';
      void bar.offsetWidth;
      bar.style.animation = '';
    }

    // Auto-cycle never stops: a tap only restarts the wait for the
    // tapped panel, then it moves on by itself again.
    function startAuto() {
      clearInterval(showcaseTimer);
      if (reduceMotion) return;
      showcaseTimer = setInterval(function() {
        if (document.hidden) return;
        var rect = showcaseWrap.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        activatePanel(activePanel + 1);
      }, AUTO_MS);
    }

    function activatePanel(index) {
      activePanel = (index + panels.length) % panels.length;
      panels.forEach(function(panel, i) {
        var isActive = i === activePanel;
        panel.classList.toggle('active', isActive);
        var toggle = panel.querySelector('[data-panel-toggle]');
        toggle.setAttribute('aria-expanded', String(isActive));
        toggle.setAttribute('aria-label', 'Show ' + panel.querySelector('h3').textContent);
      });
      wordBtns.forEach(function(word) {
        word.classList.toggle('active', Number(word.getAttribute('data-word')) === activePanel);
      });
      restartProgress(panels[activePanel]);
      startAuto();
    }

    panels.forEach(function(panel, i) {
      panel.addEventListener('click', function(e) {
        if (e.target.closest('a')) return;
        activatePanel(i);
      });
      panel.addEventListener('keydown', function(e) {
        if (e.target.closest('a')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activatePanel(i);
        } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          var next = (i + 1) % panels.length;
          activatePanel(next);
          panels[next].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          var prev = (i - 1 + panels.length) % panels.length;
          activatePanel(prev);
          panels[prev].focus();
        }
      });
    });

    wordBtns.forEach(function(word) {
      var index = Number(word.getAttribute('data-word'));
      word.addEventListener('click', function() { activatePanel(index); });
      if (canHover) word.addEventListener('mouseenter', function() { activatePanel(index); });
    });

    activatePanel(0);
  }

  // Lead boxes → WhatsApp
  app.querySelectorAll('[data-lead]').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var need = form.elements.need.value.trim() || 'I need a website.';
      var type = form.elements.type.value;
      var msg = 'Hi AZ TechNova! ' + need + ' (' + type + ')';
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  });

  // Chips fill the nearest lead box above them
  app.querySelectorAll('.chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var form = chip.closest('.hero').querySelector('[data-lead]');
      if (!form) return;
      form.elements.need.value = chip.getAttribute('data-text');
      form.elements.type.value = chip.getAttribute('data-type');
      app.querySelectorAll('.chip').forEach(function(c){ c.classList.remove('picked'); });
      chip.classList.add('picked');
      form.elements.need.focus();
      showToast('Filled in — tap Send ↗');
    });
  });

  // "Start / Apply" links prefill the contact form
  app.querySelectorAll('[data-start]').forEach(function(a) {
    a.addEventListener('click', function() { try{sessionStorage.setItem('azStart',a.getAttribute('data-start'))}catch(e){} });
  });

  var cf = document.getElementById('contactForm');
  if (cf) {
    try{pendingStart=sessionStorage.getItem('azStart')||'';sessionStorage.removeItem('azStart')}catch(e){}
    if (pendingStart) {
      var match = TYPES.filter(function(t){ return t.indexOf(pendingStart) === 0; })[0];
      if (match) cf.elements.type.value = match;
      cf.elements.msg.value = pendingStart.indexOf('Careers') === 0
        ? 'Hi! I want to apply: ' + pendingStart.replace('Careers — ', '') + '.'
        : 'Hi! I want to start: ' + pendingStart + '.';
      pendingStart = '';
    }
    cf.addEventListener('submit', function(e) {
      e.preventDefault();
      var lines = ['Hi AZ TechNova!'];
      if (cf.elements.name.value.trim()) lines.push('Name: ' + cf.elements.name.value.trim());
      if (cf.elements.phone.value.trim()) lines.push('Phone: ' + cf.elements.phone.value.trim());
      lines.push('I need: ' + cf.elements.type.value);
      if (cf.elements.msg.value.trim()) lines.push(cf.elements.msg.value.trim());
      window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }

  // Rotating hero word
  clearInterval(rotateTimer);
  var rot = document.getElementById('rotator');
  if (rot && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var words = ['portfolios','landing pages','ad sites','CRMs','school LMSs'];
    var i = 0;
    rotateTimer = setInterval(function() {
      rot.classList.add('swap');
      setTimeout(function() {
        i = (i + 1) % words.length;
        rot.textContent = words[i];
        rot.classList.remove('swap');
      }, 150);
    }, 2200);
  }
}

document.querySelectorAll('[data-copy]').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var val = btn.getAttribute('data-copy');
    function done() { showToast('Copied: ' + val); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(done, function(){ showToast(val); });
    } else { showToast(val); }
  });
});

bindPage();
