/*!
 * Tierra Automation — Talk with Santa promo (Christmas 2026)
 * Floating Santa icon + one-per-session promotional popup.
 * Fully isolated in a Shadow DOM: no global CSS, no globals, no dependencies.
 * Remove the <script src="/santa-promo/santa-promo.js"> tag to disable everywhere.
 */
(function () {
  'use strict'
  if (window.__tierraSantaPromo || /^\/santa(\/|$)/.test(location.pathname)) return
  window.__tierraSantaPromo = true

  var BASE = '/santa-promo/'
  var SANTA_URL = '/santa/'
  var BOOK_URL = '/santa/#book'
  var POPUP_KEY = 'tierra-santa-popup-seen'
  var POPUP_DELAY = 5000
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  var css = [
    ':host{all:initial}',
    '*{box-sizing:border-box}',
    '.fab{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:44;display:flex;flex-direction:column;align-items:center;text-decoration:none;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;-webkit-tap-highlight-color:transparent;opacity:0;transform:translateY(24px) scale(.9);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}',
    '.fab.in{opacity:1;transform:none}',
    '.fig{position:relative;width:74px;height:108px;display:grid;place-items:end center}',
    '.glow{position:absolute;inset:22% 0 6% 0;border-radius:50%;background:radial-gradient(closest-side,rgba(255,206,110,.75),rgba(255,170,60,.25) 55%,transparent 75%);filter:blur(6px);animation:glow 3.2s ease-in-out infinite}',
    '.santa{position:relative;height:108px;width:auto;filter:drop-shadow(0 12px 16px rgba(60,0,10,.45));transform-origin:50% 100%;animation:bob 3.4s ease-in-out infinite}',
    '.flake{position:absolute;top:-6px;width:4px;height:4px;border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.9);opacity:0;animation:fall 3.6s linear infinite}',
    '.label{margin-top:-6px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 13px 8px;border-radius:16px;background:linear-gradient(180deg,#e3263f,#a30d27);color:#fff;box-shadow:0 8px 22px -6px rgba(140,10,30,.7),0 0 0 1px rgba(255,214,140,.7),inset 0 1px 0 rgba(255,255,255,.35);text-align:center}',
    '.label b{font:800 12.5px/1 Inter,system-ui,sans-serif;letter-spacing:.12em;white-space:nowrap}',
    '.label small{font:600 9.5px/1 Inter,system-ui,sans-serif;letter-spacing:.06em;color:#ffe08a;white-space:nowrap}',
    '.label small::before{content:"";display:inline-block;width:6px;height:6px;margin-right:5px;border-radius:50%;background:#ffd36b;vertical-align:1px;animation:blink 1s steps(2) infinite}',
    '.fab:hover .santa,.fab:focus-visible .santa{animation:wave .9s ease-in-out infinite}',
    '.fab:focus-visible{outline:none}.fab:focus-visible .label{box-shadow:0 0 0 3px #fff,0 0 0 5px #c8102e}',
    '@media (min-width:768px){.fig{width:120px;height:178px}.santa{height:178px}.label b{font-size:14px}.label small{font-size:10.5px}}',
    '@keyframes bob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-8px) rotate(-1.5deg)}}',
    '@keyframes wave{0%,100%{transform:rotate(0)}25%{transform:rotate(-5deg)}75%{transform:rotate(4deg)}}',
    '@keyframes glow{0%,100%{opacity:.75;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}',
    '@keyframes fall{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(-14px,190px);opacity:0}}',
    '@keyframes blink{50%{opacity:.25}}',
    /* popup */
    '.ov{position:fixed;inset:0;z-index:380;display:grid;place-items:center;padding:16px;background:rgba(20,2,6,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);opacity:0;transition:opacity .45s ease;font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}',
    '.ov.in{opacity:1}',
    '.card{position:relative;isolation:isolate;width:min(760px,100%);max-height:calc(100dvh - 32px);overflow:hidden;border-radius:28px;color:#fff;display:grid;grid-template-columns:1.15fr .85fr;box-shadow:0 40px 90px -30px rgba(0,0,0,.8),0 0 0 1px rgba(255,214,140,.45);transform:translateY(24px) scale(.97);transition:transform .6s cubic-bezier(.22,1,.36,1)}',
    '.ov.in .card{transform:none}',
    '.bg{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:70% 60%}',
    '.shade{position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(58,4,16,.92) 0%,rgba(58,4,16,.7) 55%,rgba(58,4,16,.15) 100%)}',
    '.copy{padding:34px 30px 30px}',
    '.kick{font:600 11px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.26em;text-transform:uppercase;color:#f1d48f}',
    'h2{margin:14px 0 0;font:500 clamp(30px,5vw,44px)/1.04 "Fraunces","Playfair Display",Georgia,serif;letter-spacing:-.02em}',
    'h2 em{color:#ffd98f}',
    'p{margin:14px 0 0;font:400 15.5px/1.55 Inter,system-ui,sans-serif;color:rgba(255,255,255,.88)}',
    '.hurry{display:inline-flex;align-items:center;gap:8px;margin-top:16px;padding:8px 14px;border-radius:999px;background:linear-gradient(90deg,#b80f2b,#ef3a55,#b80f2b);background-size:200% 100%;font:800 11.5px/1 Inter,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;box-shadow:0 0 0 1px rgba(255,214,140,.8),0 6px 22px -6px rgba(232,52,79,.8);animation:shift 3s linear infinite}',
    '.hurry::before{content:"";width:8px;height:8px;border-radius:50%;background:#ffd36b;animation:blink 1s steps(2) infinite}',
    '.btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}',
    '.btn{display:inline-flex;align-items:center;justify-content:center;padding:13px 20px;border-radius:999px;font:700 14.5px/1 Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer;border:0;transition:transform .3s ease,background .3s ease}',
    '.btn:hover{transform:translateY(-2px)}',
    '.primary{color:#fff;background:linear-gradient(180deg,#e3263f,#b80f2b 60%,#8e0b22);box-shadow:0 6px 18px -6px rgba(200,16,46,.8),inset 0 2px 6px rgba(255,255,255,.3)}',
    '.gold{color:#5a0715;background:linear-gradient(180deg,#ffe7a8,#e9c46a)}',
    '.ghost{color:#fff;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.45)}',
    '.btn:focus-visible,.x:focus-visible{outline:2px solid #ffd98f;outline-offset:3px}',
    '.art{position:relative;display:grid;place-items:end center;min-height:100%}',
    '.art img{height:min(400px,62dvh);width:auto;max-width:100%;object-fit:contain;filter:drop-shadow(0 24px 30px rgba(0,0,0,.5));animation:bob 4s ease-in-out infinite}',
    '.x{position:absolute;top:12px;right:12px;z-index:2;width:40px;height:40px;border-radius:50%;border:0;cursor:pointer;background:rgba(0,0,0,.35);color:#fff;font:400 24px/1 system-ui;display:grid;place-items:center}',
    '@keyframes shift{to{background-position:-200% 0}}',
    '@media (max-width:640px){.card{grid-template-columns:1fr;border-radius:24px}.art{position:absolute;right:-12px;bottom:0;z-index:-1;opacity:.35}.art img{height:280px}.copy{padding:28px 22px 22px}.shade{background:linear-gradient(180deg,rgba(58,4,16,.9),rgba(58,4,16,.78))}.btns .btn{flex:1 1 auto}}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}',
  ].join('')

  function el(tag, attrs, html) {
    var e = document.createElement(tag)
    for (var k in attrs) e.setAttribute(k, attrs[k])
    if (html != null) e.innerHTML = html
    return e
  }

  function mount() {
    var host = el('div', { id: 'tierra-santa-promo', 'data-tierra-santa': '' })
    document.body.appendChild(host)
    var root = host.attachShadow({ mode: 'open' })
    root.appendChild(el('style', {}, css))

    /* ── floating Santa ── */
    var flakes = ''
    for (var i = 0; i < 6; i++) flakes += '<span class="flake" style="left:' + (12 + i * 15) + '%;animation-delay:' + (i * 0.6).toFixed(1) + 's"></span>'
    var fab = el('a', { class: 'fab', href: SANTA_URL, 'aria-label': 'Talk with Santa — Limited stock available. Open the Talking Santa page' },
      '<span class="fig" aria-hidden="true"><span class="glow"></span>' + flakes +
      '<img class="santa" src="' + BASE + 'santa-icon-360.webp" srcset="' + BASE + 'santa-icon-220.webp 1x, ' + BASE + 'santa-icon-360.webp 2x" alt="" width="150" height="227" decoding="async"></span>' +
      '<span class="label"><b>TALK WITH SANTA</b><small>Limited Stock Available</small></span>')
    var img = fab.querySelector('img')
    img.addEventListener('error', function () { img.src = BASE + 'santa-icon-360.png' }, { once: true })
    root.appendChild(fab)
    requestAnimationFrame(function () { requestAnimationFrame(function () { fab.classList.add('in') }) })

    /* ── one-per-session popup ── */
    var seen = false
    try { seen = sessionStorage.getItem(POPUP_KEY) === '1' } catch (e) { seen = true }
    if (!seen) setTimeout(function () { showPopup(root) }, POPUP_DELAY)
  }

  function showPopup(root) {
    try { sessionStorage.setItem(POPUP_KEY, '1') } catch (e) { /* ignore */ }
    if (document.hidden) return
    var prevFocus = document.activeElement
    var ov = el('div', { class: 'ov', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'tsp-title', 'aria-describedby': 'tsp-desc' },
      '<div class="card">' +
      '<img class="bg" src="' + BASE + 'popup-bg.webp" alt="" decoding="async">' +
      '<span class="shade"></span>' +
      '<button class="x" type="button" aria-label="Close">&times;</button>' +
      '<div class="copy">' +
      '<div class="kick">Tierra Automation · Christmas 2026</div>' +
      '<h2 id="tsp-title">Wait… <em>Santa Can Talk?!</em></h2>' +
      '<p id="tsp-desc">Meet our AI-powered Talking &amp; Gifting Santa. Make this Christmas unforgettable.</p>' +
      '<div class="hurry">Limited Santas Available</div>' +
      '<div class="btns">' +
      '<a class="btn primary" href="' + SANTA_URL + '" data-act="explore">Explore Talking Santa</a>' +
      '<a class="btn gold" href="' + BOOK_URL + '" data-act="book">Book Now</a>' +
      '<button class="btn ghost" type="button" data-act="close">Close</button>' +
      '</div></div>' +
      '<div class="art" aria-hidden="true"><img src="' + BASE + 'santa-gold-620.webp" alt="" decoding="async"></div>' +
      '</div>')
    root.appendChild(ov)
    var focusables = ov.querySelectorAll('a,button')
    function close() {
      ov.classList.remove('in')
      document.removeEventListener('keydown', onKey, true)
      setTimeout(function () { ov.remove() }, reduced ? 0 : 450)
      if (prevFocus && prevFocus.focus) prevFocus.focus()
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close() }
      if (e.key === 'Tab') { // keep focus inside the dialog
        var first = focusables[0], last = focusables[focusables.length - 1], a = root.activeElement
        if (e.shiftKey && a === first) { e.preventDefault(); last.focus() } else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus() }
      }
    }
    ov.addEventListener('click', function (e) { if (e.target === ov) close() })
    ov.querySelector('.x').addEventListener('click', close)
    ov.querySelector('[data-act="close"]').addEventListener('click', close)
    document.addEventListener('keydown', onKey, true)
    requestAnimationFrame(function () { requestAnimationFrame(function () { ov.classList.add('in'); ov.querySelector('[data-act="explore"]').focus({ preventScroll: true }) }) })
  }

  function start() { ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(mount, { timeout: 1500 }) }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start)
  else start()
})()
