(function () {
  var header = document.querySelector('[data-header]');
  var nav = document.querySelector('[data-nav]');
  var toggle = document.querySelector('[data-menu-toggle]');

  function setHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  function closeMenu() {
    if (!nav || !toggle || !header) return;
    nav.classList.remove('is-open');
    header.classList.remove('menu-active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }

  setHeaderState();
  window.addEventListener('scroll', setHeaderState, { passive: true });

  if (toggle && nav && header) {
    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      nav.classList.toggle('is-open', !isOpen);
      header.classList.toggle('menu-active', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  document.querySelectorAll('[data-faq]').forEach(function (item, index) {
    var button = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!button || !answer) return;
    var id = answer.id || 'faq-answer-' + index;
    answer.id = id;
    button.setAttribute('aria-controls', id);
    button.setAttribute('aria-expanded', item.classList.contains('is-open') ? 'true' : 'false');
    button.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      item.classList.toggle('is-open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });

  var forms = document.querySelectorAll('[data-validate]');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var valid = true;
      form.querySelectorAll('.field').forEach(function (field) {
        var control = field.querySelector('input, textarea, select');
        var error = field.querySelector('.field-error');
        if (!control) return;
        var message = '';
        if (control.hasAttribute('required') && !control.value.trim()) {
          message = 'This field is required.';
        } else if (control.type === 'email' && control.value && !/^\S+@\S+\.\S+$/.test(control.value)) {
          message = 'Enter a valid email address.';
        }
        field.classList.toggle('has-error', Boolean(message));
        if (error) error.textContent = message;
        if (message) valid = false;
      });

      var status = form.querySelector('.form-status');
      var submit = form.querySelector('button[type="submit"]');
      if (!valid) {
        if (status) status.textContent = 'Please review the highlighted fields.';
        return;
      }
      if (submit) {
        submit.classList.add('is-loading');
        submit.setAttribute('disabled', 'disabled');
      }
      window.setTimeout(function () {
        if (status) status.textContent = form.getAttribute('data-success') || 'Thank you. Your inquiry has been received.';
        form.reset();
        if (submit) {
          submit.classList.remove('is-loading');
          submit.removeAttribute('disabled');
        }
      }, 420);
    });
  });

  var searchForm = document.querySelector('[data-search-form]');
  if (searchForm) {
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var input = searchForm.querySelector('input[type="search"]');
      var status = searchForm.querySelector('.form-status');
      if (status) {
        status.textContent = input && input.value.trim()
          ? 'Search is ready to connect to your CMS for "' + input.value.trim() + '".'
          : 'Enter a search term to begin.';
      }
    });
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
