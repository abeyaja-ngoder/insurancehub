// Progressive enhancement only: all content is already in the HTML.
(function () {
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  if (store.get('theme') === 'dark') document.body.classList.add('dark-mode');
  document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dark = document.body.classList.toggle('dark-mode');
      store.set('theme', dark ? 'dark' : 'light');
    });
  });

  // Home page: filter + search over pre-rendered cards
  var grid = document.getElementById('article-grid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.children);
    var state = { filter: 'all', query: '' };
    var input = document.getElementById('search-input');
    var featured = document.getElementById('featured');
    function render() {
      var q = state.query.trim().toLowerCase(), shown = 0;
      cards.forEach(function (c) {
        var ok = state.filter === 'all' || c.dataset.cat === state.filter || c.dataset.topics.split(' ').indexOf(state.filter) > -1;
        if (ok && q) ok = c.dataset.search.indexOf(q) > -1;
        c.hidden = !ok; if (ok) shown++;
      });
      document.getElementById('results-count').textContent = shown + (shown === 1 ? ' guide' : ' guides');
      document.getElementById('empty-state').hidden = shown > 0;
      if (featured) featured.hidden = !(state.filter === 'all' && !q);
      document.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.filter === state.filter)); });
    }
    function setFilter(f) { state.filter = f; render(); document.getElementById('articles').scrollIntoView({ behavior: 'smooth' }); }
    document.querySelectorAll('.chip').forEach(function (c) { c.addEventListener('click', function () { setFilter(c.dataset.filter); }); });
    document.querySelectorAll('[data-category-filter]').forEach(function (t) { t.addEventListener('click', function () { setFilter(t.dataset.categoryFilter); }); });
    input.addEventListener('input', function (e) { state.query = e.target.value; render(); });
    document.querySelectorAll('[data-focus-search]').forEach(function (a) {
      a.addEventListener('click', function (e) { if (location.pathname === '/' ) { e.preventDefault(); input.focus(); document.getElementById('articles').scrollIntoView({ behavior: 'smooth' }); } });
    });
  }

  // Contact form: opens the visitor's email app with the message ready
  var form = document.getElementById('contact-form');
  if (form) {
    var RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = [
        { el: document.getElementById('contact-name'), ok: function (v) { return v.length > 0; }, msg: 'Please enter your name.' },
        { el: document.getElementById('contact-email'), ok: function (v) { return RE.test(v); }, msg: 'Please enter a valid email address.' },
        { el: document.getElementById('contact-message'), ok: function (v) { return v.length > 0; }, msg: 'Please enter a message.' }
      ], first = null, vals = [];
      f.forEach(function (x) {
        var v = x.el.value.trim(), ok = x.ok(v), err = x.el.parentNode.querySelector('.field-error');
        vals.push(v); err.textContent = ok ? '' : x.msg; err.hidden = ok; x.el.setAttribute('aria-invalid', String(!ok));
        if (!ok && !first) first = x.el;
      });
      if (first) { first.focus(); return; }
      document.getElementById('contact-status').textContent = 'Your email app should open with your message ready to send.';
      location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent('Website message') +
        '&body=' + encodeURIComponent(vals[2] + '\n\n' + vals[0] + '\n' + vals[1]);
    });
  }
})();
