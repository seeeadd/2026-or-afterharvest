/* Cause Command early beta · You're in page. Replaces the summit's page.js; v3.js (the video, road, dock and inbox demo)
   is the summit's own. Nothing is sent anywhere. The beta form (../) keeps the visitor's details on this device
   (localStorage "cc-beta"); ?first=Name also works. The page has one state ("pre"): the beta has no live days. */
(function(){
'use strict';

/* ---------- CONFIG ---------- */
var CC = {
  landingUrl: 'https://2026-or-afterharvest.vercel.app/community-boost/cause-command/',
  summitUrl:  'https://2026-or-afterharvest.vercel.app/community-boost/nms-2027/',
  unveil: { startUTC: '20270311T170000Z', endUTC: '20270311T223000Z' }   // Thu, Mar 11, 2027, 9:00 am to 2:30 pm PT (PST)
};

var q = new URLSearchParams(location.search);
var $ = function(s,r){ return (r||document).querySelector(s); };
var $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
function each(s, fn){ $$(s).forEach(fn); }
function cut(s, n){ return Array.from(s || '').slice(0, n).join(''); }
function say(text){ var live = $('#live'); if (!live) return; live.textContent = ''; setTimeout(function(){ live.textContent = text; }, 60); }

/* ---- who ---- */
var me = {};
try { me = JSON.parse(localStorage.getItem('cc-beta') || '{}') || {}; } catch(e) {}
var who = {
  first: cut(((q.get('first') || me.firstname || '').trim().split(/\s+/)[0]), 40),
  last: cut((q.get('last') || me.lastname || '').trim(), 40),
  org: cut((q.get('org') || me.company || '').trim(), 60)
};
var known = !!who.first;
document.documentElement.classList.toggle('noname', !known);
each('[data-first]', function(el){ el.textContent = known ? ', ' + who.first : ''; });
each('[data-subject]', function(el){ el.textContent = known ? 'You’re in, ' + who.first : 'You’re in'; });
each('[data-known]', function(el){ el.hidden = !known; });
each('[data-unknown]', function(el){ el.hidden = known; });
each('[data-seat-me]', function(el){ if (known) el.textContent = who.first + (who.last ? ' ' + who.last : ''); });

/* ---- one state ---- */
var state = 'pre';
document.documentElement.dataset.state = state;
each('[data-show]', function(el){ el.hidden = el.dataset.show.split(' ').indexOf(state) < 0; });
each('[data-hide]', function(el){ if (el.dataset.hide.split(' ').indexOf(state) >= 0) el.hidden = true; });

/* ---- the unveiling in their calendar (Day 2 of the summit) ---- */
var details = 'Cause Command is unveiled live on Day 2 of the free Nonprofit Marketing Summit 2027, hosted by Community Boost. Save your free seat to get the link to join: ' + CC.summitUrl;
var gcal = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
  + '&text=' + encodeURIComponent('Cause Command unveiled live (Nonprofit Marketing Summit, Day 2)')
  + '&dates=' + CC.unveil.startUTC + '/' + CC.unveil.endUTC + '&ctz=America/Los_Angeles'
  + '&details=' + encodeURIComponent(details)
  + '&location=' + encodeURIComponent('Online (your link to join comes by email after you save your summit seat)');
each('[data-cal="google"]', function(a){ a.href = gcal; });
each('[data-cal], [data-summit]', function(a){ a.addEventListener('click', function(){
  var m = a.hasAttribute('data-summit') ? 'Summit page opened.' : 'Calendar opened.';
  each('[data-cal-done]', function(el){ el.textContent = m; }); say(m);
}); });

/* ---- the coworker link: the landing page, tagged ---- */
function slug(s){ return (s||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,24); }
var refTag = [slug(who.first), slug(who.org)].filter(Boolean).join('-');
var share = CC.landingUrl + '?utm_source=coworker-invite&utm_medium=referral&utm_campaign=cc-beta' + (refTag ? '&ref=invite-' + encodeURIComponent(refTag) : '');
each('[data-share-link]', function(el){ el.value = share; });

function copy(text, btn, okText, onFail){
  var done = function(){
    var old = btn.dataset.label || btn.textContent; btn.dataset.label = old;
    btn.textContent = okText; say(okText);
    setTimeout(function(){ btn.textContent = old; }, 2400);
  };
  var fallback = function(){
    var t = document.createElement('textarea'), ok = false;
    t.value = text; t.setAttribute('readonly',''); t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { ok = document.execCommand('copy'); } catch(e) {}
    t.remove();
    if (ok) done(); else { onFail(); say('Couldn’t copy automatically. Select and copy the text below.'); }
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
}
function selectIn(el){ try { var r = document.createRange(); r.selectNodeContents(el); var s = getSelection(); s.removeAllRanges(); s.addRange(r); } catch(e) {} }
each('[data-copy="share"]', function(b){ b.addEventListener('click', function(){
  copy(share, b, 'Invite link copied.', function(){
    each('[data-copy-fail="share"]', function(p){ p.hidden = false; });
    var inp = $('[data-share-link]'); if (inp) { inp.classList.remove('sr'); inp.classList.add('share-show'); inp.focus(); inp.select(); }
  });
}); });
var invite = 'Hi,\n\nI’ve signed up for early beta access to Cause Command, Community Boost’s new AI platform for nonprofit marketing teams. It’s free to sign up and starts read-only, so it can report on campaigns without changing anything.\n\nWant to try it too? Each person gets their own beta seat: ' + share;
each('[data-mail="team"]', function(a){ a.href = 'mailto:?subject=' + encodeURIComponent('Want to try Cause Command with me?') + '&body=' + encodeURIComponent(invite); });
var noteEl = $('[data-note]');
if (noteEl) {
  var note = noteEl.textContent.replace(/[ \t]+\n/g,'\n').replace(/\n[ \t]+/g,'\n').replace(/\n{3,}/g,'\n\n').trim();
  var subj = ($('[data-note-subject]') || {}).textContent || 'Request to try Cause Command in its early beta';
  each('[data-copy="note"]', function(b){ b.addEventListener('click', function(){
    copy(note, b, 'Manager note copied.', function(){ each('[data-copy-fail="note"]', function(p){ p.hidden = false; }); selectIn(noteEl); });
  }); });
  each('[data-mail="manager"]', function(a){ a.href = 'mailto:?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(note); });
}
each('[data-open-note]', function(a){ a.addEventListener('click', function(){ var d = $('[data-note-fold]'); if (d) d.open = true; }); });

/* ---- one orchestrated entrance: first visit only, never under reduced motion ---- */
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var seen = false; try { seen = sessionStorage.getItem('cc-yi-seen') === '1'; sessionStorage.setItem('cc-yi-seen','1'); } catch(e) {}
if (!reduce && !seen && !q.has('still')) document.documentElement.classList.add('enter');

/* ---- readiness: see it live, and the confirmation email; kept on this device only ---- */
var STEPS = ['1','2'], doneSet = {};
try { (localStorage.getItem('cc-yi-done') || '').split(',').forEach(function(k){ if (STEPS.indexOf(k) >= 0) doneSet[k] = 1; }); } catch(e) {}
var NEXT = {'1': 'Next: save your seat at the unveiling', '2': 'Next: find your confirmation email'};
function paint(){
  STEPS.forEach(function(k){
    var on = !!doneSet[k];
    each('[data-step-dot="' + k + '"]', function(li){ li.classList.toggle('done', on); });
    each('[data-done="' + k + '"]', function(b){ b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  });
  var nextK = STEPS.filter(function(k){ return !doneSet[k]; })[0];
  each('[data-dock-next]', function(el){ el.textContent = nextK ? NEXT[nextK] : 'You’re ready. We’ll email your invite.'; });
  document.documentElement.classList.toggle('yi-ready', !nextK);
  try { localStorage.setItem('cc-yi-done', Object.keys(doneSet).join(',')); } catch(e) {}
}
each('[data-done]', function(b){ b.addEventListener('click', function(){
  var k = b.dataset.done, on = !doneSet[k];
  if (on) doneSet[k] = 1; else delete doneSet[k];
  paint();
  var msg = on ? (k === '1' ? 'Marked: your summit seat is saved.' : 'Confirmation email found.') : '';
  each(k === '1' ? '[data-cal-done]' : '[data-mail-done]', function(el){ el.textContent = msg; });
  if (on) { var all = STEPS.every(function(s){ return doneSet[s]; }); say(msg + (all ? ' You’re ready. We’ll email your invite.' : '')); }
}); });
paint();
})();
