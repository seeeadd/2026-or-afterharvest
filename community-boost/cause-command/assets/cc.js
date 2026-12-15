/* Cause Command pages: reveals, the hero answer, the beta form and the "You're in" page.
   Hooks for Community Boost's tech team are in window.CC_FORM (set it in the page before this script loads):
     portalId, formId  : the HubSpot form for beta sign-ups (no formId = nothing is posted, the visitor still goes on)
     redirect          : where the form goes after a sign-up (default: youre-in/ next to the form page)
   Field names sent to HubSpot: firstname, lastname, email, company, website, beta_platforms (semicolon list),
   marketing_opt_in (true/false). */
(function () {
  var d = document, w = window;
  d.documentElement.classList.add('js');
  var reduce = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || d).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  /* reveal on scroll, and the hero window plays its answer once */
  var watch = $$('.rv, .app, .ticket');
  if (!('IntersectionObserver' in w) || reduce) {
    watch.forEach(function (el) { el.classList.add('in', 'go'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in', 'go'); io.unobserve(e.target); } });
    }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
    watch.forEach(function (el) { io.observe(el); });
  }

  /* ---------- beta form ---------- */
  var form = $('#beta-form');
  if (form) {
    var cfg = w.CC_FORM || {};
    var stubName = $('#stub-name');
    var fn = form.elements.firstname, ln = form.elements.lastname;
    var saved = store('cc-beta') || {};
    ['firstname', 'lastname', 'email', 'company', 'website'].forEach(function (k) { if (saved[k] && form.elements[k]) form.elements[k].value = saved[k]; });
    function nameNow() {
      var n = ((fn.value || '') + ' ' + (ln.value || '')).trim();
      stubName.textContent = n || 'Your name';
      stubName.classList.toggle('ph', !n);
    }
    fn.addEventListener('input', nameNow); ln.addEventListener('input', nameNow); nameNow();

    function bad(el, msg) {
      el.setAttribute('aria-invalid', 'true');
      var e = d.getElementById(el.id + '-err'); if (e) e.textContent = msg;
    }
    function good(el) { el.removeAttribute('aria-invalid'); var e = d.getElementById(el.id + '-err'); if (e) e.textContent = ''; }
    $$('input', form).forEach(function (el) { el.addEventListener('input', function () { good(el); }); });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var ok = true, first = null;
      ['firstname', 'lastname', 'email', 'company'].forEach(function (k) {
        var el = form.elements[k], v = (el.value || '').trim();
        if (!v) { bad(el, 'Please fill this in.'); ok = false; first = first || el; }
        else if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { bad(el, 'Please check this email address.'); ok = false; first = first || el; }
        else good(el);
      });
      if (!ok) { first.focus(); return; }
      var platforms = $$('input[name=platforms]:checked', form).map(function (i) { return i.value; });
      var data = {
        firstname: fn.value.trim(), lastname: ln.value.trim(), email: form.elements.email.value.trim(),
        company: form.elements.company.value.trim(), website: (form.elements.website.value || '').trim(),
        platforms: platforms, optin: !!(form.elements.optin && form.elements.optin.checked)
      };
      store('cc-beta', data);
      var btn = $('button[type=submit]', form); btn.disabled = true; btn.firstChild.nodeValue = 'Saving your seat ';
      var next = (cfg.redirect || 'youre-in/') + '?first=' + encodeURIComponent(data.firstname);
      function go() { w.location.href = next; }
      if (cfg.portalId && cfg.formId) {
        var fields = [['firstname', data.firstname], ['lastname', data.lastname], ['email', data.email], ['company', data.company],
          ['website', data.website], ['beta_platforms', platforms.join(';')], ['marketing_opt_in', String(data.optin)]]
          .filter(function (f) { return f[1] !== ''; }).map(function (f) { return { name: f[0], value: f[1] }; });
        var hutk = (d.cookie.match(/(?:^|; )hubspotutk=([^;]+)/) || [])[1];
        var body = { fields: fields, context: { pageUri: location.href, pageName: d.title } };
        if (hutk) body.context.hutk = hutk;
        var done = false, t = setTimeout(function () { if (!done) { done = true; go(); } }, 4000);
        fetch('https://api.hsforms.com/submissions/v3/integration/submit/' + cfg.portalId + '/' + cfg.formId, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true
        }).then(function () { if (!done) { done = true; clearTimeout(t); go(); } }, function () { if (!done) { done = true; clearTimeout(t); go(); } });
      } else { go(); }
    });
  }

  /* ---------- You're in ---------- */
  var yi = $('[data-yi]');
  if (yi) {
    var q = new URLSearchParams(location.search), me = store('cc-beta') || {};
    var first = (q.get('first') || me.firstname || '').trim().slice(0, 40);
    var full = ((me.firstname || first) + ' ' + (me.lastname || '')).trim();
    if (first) $$('[data-first]').forEach(function (el) { el.textContent = ', ' + first; });
    if (full) { var tn = $('#t-name'); if (tn) tn.textContent = full; }
    if (me.company) { var to = $('#t-org'); if (to) to.textContent = me.company; }

    /* step 1: found the email */
    var found = $('#found');
    if (found) { found.checked = !!store('cc-found'); found.addEventListener('change', function () { store('cc-found', found.checked); }); }

    /* step 2: what they would connect first (from the form, editable here) */
    var picks = $$('input[name=connect]');
    var chosen = store('cc-connect') || me.platforms || [];
    var list = $('#ro-list'), empty = $('#ro-empty');
    function draw() {
      if (!list) return;
      var on = picks.filter(function (p) { return p.checked; });
      list.innerHTML = '';
      on.forEach(function (p) {
        var row = d.createElement('div'); row.className = 'prow';
        row.innerHTML = '<span class="lg"></span><span><b></b><small>Can read reports and results</small></span><span class="seg"><span class="on ro">Read-only</span><span>Can make changes</span></span>';
        row.querySelector('.lg').textContent = p.getAttribute('data-mark') || p.value.charAt(0);
        row.querySelector('b').textContent = p.value;
        list.appendChild(row);
      });
      if (empty) empty.hidden = on.length > 0;
    }
    picks.forEach(function (p) {
      p.checked = chosen.indexOf(p.value) > -1;
      p.addEventListener('change', function () {
        store('cc-connect', picks.filter(function (x) { return x.checked; }).map(function (x) { return x.value; }));
        draw();
        /* hook for CB's tech team: window.CC_CONNECT(list) can send the answers on */
        if (typeof w.CC_CONNECT === 'function') w.CC_CONNECT(store('cc-connect'));
      });
    });
    draw();
  }

  /* copy the landing page link */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var url = new URL(b.getAttribute('data-copy'), location.href).href;
      var label = b.firstChild;
      function said() { label.nodeValue = 'Link copied '; setTimeout(function () { label.nodeValue = 'Copy link '; }, 2200); }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(said, function () { w.prompt('Copy this link:', url); });
      else w.prompt('Copy this link:', url);
    });
  });
})();
