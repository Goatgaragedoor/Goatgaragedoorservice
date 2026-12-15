/*
 * Christmas & New Year Special pop-up (15% OFF, Call Now).
 * Self-contained: injects its own styles and markup, no dependencies.
 * Loaded on every page (Astro pages via BaseLayout, blog pages via the
 * netlify/edge-functions/holiday-offer.js injector).
 *
 * To change the offer, edit CONFIG below. After END the script does nothing.
 */
(function () {
	var CONFIG = {
		// End of Jan 1, 2027 in Indiana (Eastern time). Nothing shows after this.
		END: '2027-01-02T05:00:00Z',
		phoneTel: '+13178546917',
		phoneDisplay: '317-854-6917',
		storageKey: 'goatHolidayOffer2026',
		skipPaths: ['/thank-you'],
	};

	if (window.__goatHolidayOffer) return;
	window.__goatHolidayOffer = true;
	if (Date.now() > Date.parse(CONFIG.END)) return;
	var path = location.pathname.replace(/\.html$/, '');
	for (var i = 0; i < CONFIG.skipPaths.length; i++) {
		if (path.indexOf(CONFIG.skipPaths[i]) === 0) return;
	}

	function getFlag() {
		try {
			return sessionStorage.getItem(CONFIG.storageKey);
		} catch (e) {
			return null;
		}
	}
	function setFlag() {
		try {
			sessionStorage.setItem(CONFIG.storageKey, 'seen');
		} catch (e) {}
	}

	var flake =
		'<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M32 4v56M7.8 18l48.4 28M7.8 46l48.4-28"/><path d="M24 9l8 7 8-7M24 55l8-7 8 7M6 27l10-2-3-10M58 37l-10 2 3 10M6 37l10 2-3 10M58 27l-10-2 3-10"/></svg>';
	var phone =
		'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
	var gift =
		'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5V20h14v-7.5M12 8.5V20"/><path d="M12 8.5S10.6 4 8.2 4.6c-2 .5-1.3 3.9 3.8 3.9zM12 8.5s1.4-4.5 3.8-3.9c2 .5 1.3 3.9-3.8 3.9z"/></svg>';

	var css =
		'.gho,.gho *{box-sizing:border-box}' +
		'.gho [hidden]{display:none !important}' +
		'.gho-backdrop{position:fixed;inset:0;z-index:2147483000;background:rgba(10,13,16,.58);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .22s ease}' +
		'.gho-backdrop.is-in{opacity:1}' +
		'.gho-card{position:fixed;z-index:2147483001;left:50%;top:50%;width:min(440px,calc(100vw - 32px));transform:translate(-50%,-46%) scale(.97);opacity:0;transition:opacity .24s ease,transform .3s cubic-bezier(.2,.9,.3,1.15);' +
		'color:#fff;background:radial-gradient(120% 80% at 50% 0%,#2a3540 0%,#14181c 62%);border:1px solid rgba(222,183,126,.45);border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06);' +
		"padding:2.1rem 1.8rem 1.4rem;text-align:center;overflow:hidden;font-family:'Plus Jakarta Sans','Avenir Next',system-ui,sans-serif;line-height:1.5}" +
		'.gho-card.is-in{opacity:1;transform:translate(-50%,-50%) scale(1)}' +
		'.gho-card:focus{outline:none}' +
		'.gho-card:before{content:"";position:absolute;left:0;right:0;top:0;height:6px;background:repeating-linear-gradient(-45deg,#d15321 0 12px,#fff 12px 24px)}' +
		'.gho-flake{position:absolute;color:#deb77e;opacity:.13;pointer-events:none}' +
		'.gho-flake svg{width:100%;height:100%;display:block}' +
		'.gho-flake.f1{width:120px;height:120px;left:-34px;bottom:-30px}' +
		'.gho-flake.f2{width:64px;height:64px;right:22px;top:58px;opacity:.1}' +
		'.gho-flake.f3{width:34px;height:34px;left:30px;top:30px;opacity:.16}' +
		'.gho-close{position:absolute;top:14px;right:14px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#fff;font-size:22px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background .2s}' +
		'.gho-close:hover,.gho-close:focus-visible{background:rgba(255,255,255,.18)}' +
		'.gho-close:focus-visible,.gho-cta:focus-visible,.gho-skip:focus-visible,.gho-pill:focus-visible{outline:3px solid #deb77e;outline-offset:3px}' +
		".gho-tag{display:inline-flex;align-items:center;gap:.45rem;margin:0 0 .9rem;padding:.38rem .9rem;border-radius:999px;background:rgba(222,183,126,.14);border:1px solid rgba(222,183,126,.4);color:#deb77e;font-size:.74rem;font-weight:700;letter-spacing:.12em;text-transform:uppercase}" +
		".gho-amount{display:flex;align-items:center;justify-content:center;gap:.55rem;margin:0 0 .5rem;font-family:'Barlow Condensed','Arial Narrow',sans-serif;font-weight:800;text-transform:uppercase;line-height:.82}" +
		'.gho-pct{font-size:6.6rem;letter-spacing:-.01em;color:#fff;background:linear-gradient(180deg,#ff8a4c 0%,#d15321 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}' +
		'.gho-off{display:flex;flex-direction:column;align-items:flex-start;text-align:left;font-size:2.4rem;color:#deb77e;letter-spacing:.04em}' +
		'.gho-off small{font-size:.95rem;letter-spacing:.18em;color:rgba(255,255,255,.75);margin-top:.35rem}' +
		".gho-title{margin:0 0 .4rem;font-family:'Barlow Condensed','Arial Narrow',sans-serif;font-weight:700;font-size:1.65rem;letter-spacing:.03em;text-transform:uppercase;color:#fff;line-height:1.05}" +
		'.gho-text{margin:0 auto 1.3rem;max-width:30ch;color:rgba(255,255,255,.78);font-size:.98rem}' +
		'.gho-cta{display:flex;align-items:center;justify-content:center;gap:.6rem;width:100%;min-height:56px;padding:.8rem 1.2rem;border-radius:14px;background:#d15321;color:#fff !important;text-decoration:none !important;font-weight:800;font-size:1.08rem;letter-spacing:.01em;box-shadow:0 12px 26px rgba(209,83,33,.42);transition:background .2s,transform .2s}' +
		'.gho-cta:hover{background:#b4471c;transform:translateY(-1px)}' +
		'.gho-cta svg{width:20px;height:20px;flex:none}' +
		'.gho-cta span{opacity:.85;font-weight:600}' +
		'.gho-skip{display:inline-block;margin-top:.75rem;padding:.35rem .6rem;border:0;background:none;color:rgba(255,255,255,.6);font:inherit;font-size:.85rem;cursor:pointer;text-decoration:underline;text-underline-offset:3px}' +
		'.gho-skip:hover{color:#fff}' +
		'.gho-pill{position:fixed;z-index:2147482999;left:18px;bottom:18px;display:inline-flex;align-items:center;gap:.55rem;min-height:50px;padding:.55rem 1.1rem .55rem .7rem;border:1px solid rgba(222,183,126,.55);border-radius:999px;background:#14181c;color:#fff;cursor:pointer;box-shadow:0 12px 30px rgba(0,0,0,.3);' +
		"font-family:'Plus Jakarta Sans','Avenir Next',system-ui,sans-serif;font-size:.9rem;font-weight:700;line-height:1.1;text-align:left;opacity:0;transform:translateY(12px);transition:opacity .25s ease,transform .25s ease,background .2s}" +
		'.gho-pill.is-in{opacity:1;transform:none}' +
		'.gho-pill:hover{background:#222a32}' +
		'.gho-pill-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#d15321;flex:none}' +
		'.gho-pill-icon svg{width:19px;height:19px}' +
		".gho-pill b{display:block;font-family:'Barlow Condensed','Arial Narrow',sans-serif;font-size:1.25rem;font-weight:800;letter-spacing:.03em;color:#deb77e}" +
		'.gho-pill small{display:block;font-size:.72rem;font-weight:600;color:rgba(255,255,255,.7);letter-spacing:.04em}' +
		/* Mobile: bottom sheet that leaves the page visible above it. */
		'@media (max-width:720px){' +
		'.gho-backdrop{background:rgba(10,13,16,.28);-webkit-backdrop-filter:none;backdrop-filter:none}' +
		'.gho-card{left:0;right:0;top:auto;bottom:0;width:100%;max-height:85vh;overflow-y:auto;border-radius:22px 22px 0 0;border-bottom:0;padding:1.7rem 1.25rem calc(1rem + env(safe-area-inset-bottom));transform:translateY(100%);transition:opacity .2s ease,transform .32s cubic-bezier(.2,.9,.3,1)}' +
		'.gho-card.is-in{transform:translateY(0)}' +
		'.gho-card:after{content:"";position:absolute;top:12px;left:50%;width:42px;height:4px;margin-left:-21px;border-radius:4px;background:rgba(255,255,255,.22)}' +
		'.gho-close{top:12px;right:12px;width:36px;height:36px}' +
		'.gho-tag{margin-top:.35rem;font-size:.68rem}' +
		'.gho-pct{font-size:5.2rem}.gho-off{font-size:1.95rem}' +
		'.gho-title{font-size:1.4rem}.gho-text{margin-bottom:1rem;font-size:.92rem}' +
		'.gho-flake.f2{display:none}' +
		'.gho-pill{left:12px;bottom:14px;width:54px;height:54px;min-height:0;padding:0;justify-content:center;border-radius:50%}' +
		'.gho-pill .gho-pill-icon{display:none}' +
		'.gho-pill small{display:none}' +
		'.gho-pill b{font-size:1.1rem;text-align:center;line-height:.9}' +
		'.gho-pill b i{display:block;font-style:normal;font-size:.72rem;letter-spacing:.1em;color:#fff}' +
		'}' +
		'@media (min-width:721px){.gho-pill b i{font-style:normal}}' +
		'@media (prefers-reduced-motion:reduce){.gho-backdrop,.gho-card,.gho-pill{transition:none}}';

	var style = document.createElement('style');
	style.id = 'gho-style';
	style.textContent = css;
	document.head.appendChild(style);

	var root = document.createElement('div');
	root.className = 'gho';
	root.innerHTML =
		'<div class="gho-backdrop" data-gho-close hidden></div>' +
		'<div class="gho-card" role="dialog" aria-modal="true" aria-labelledby="gho-title" aria-describedby="gho-text" tabindex="-1" hidden>' +
		'<span class="gho-flake f1">' + flake + '</span>' +
		'<span class="gho-flake f2">' + flake + '</span>' +
		'<span class="gho-flake f3">' + flake + '</span>' +
		'<button class="gho-close" type="button" aria-label="Close offer" data-gho-close>&times;</button>' +
		'<p class="gho-tag">&#9733; Limited-time holiday offer &#9733;</p>' +
		'<div class="gho-amount" aria-hidden="true"><span class="gho-pct">15%</span><span class="gho-off">Off<small>Holiday deal</small></span></div>' +
		'<h2 class="gho-title" id="gho-title">Christmas &amp; New Year Special</h2>' +
		'<p class="gho-text" id="gho-text">Get 15% off with Goat Garage Door Service this holiday season. Call now to claim your discount.</p>' +
		'<a class="gho-cta" href="tel:' + CONFIG.phoneTel + '" data-gho-call>' + phone + 'Call Now <span>' + CONFIG.phoneDisplay + '</span></a>' +
		'<button class="gho-skip" type="button" data-gho-close>No thanks</button>' +
		'</div>' +
		'<button class="gho-pill" type="button" aria-label="Open the 15% off Christmas and New Year special" hidden>' +
		'<span class="gho-pill-icon">' + gift + '</span>' +
		'<span><b>15% <i>OFF</i></b><small>Holiday Special</small></span>' +
		'</button>';
	document.body.appendChild(root);

	var backdrop = root.querySelector('.gho-backdrop');
	var card = root.querySelector('.gho-card');
	var pill = root.querySelector('.gho-pill');
	var lastFocus = null;
	var isMobile = window.matchMedia('(max-width: 720px)');

	function show(el) {
		el.hidden = false;
		void el.offsetWidth; // start the transition from the hidden state
		el.classList.add('is-in');
	}
	function hide(el) {
		el.classList.remove('is-in');
		el.hidden = true;
	}

	function open() {
		lastFocus = document.activeElement;
		hide(pill);
		show(backdrop);
		show(card);
		// On desktop the dialog is modal, so move focus into it.
		// On mobile it's a bottom sheet; don't jump the page.
		if (!isMobile.matches) {
			try {
				card.focus({ preventScroll: true });
			} catch (e) {}
		}
		document.addEventListener('keydown', onKey);
	}

	function close() {
		setFlag();
		hide(card);
		hide(backdrop);
		document.removeEventListener('keydown', onKey);
		show(pill);
		if (lastFocus && lastFocus.focus && !isMobile.matches) {
			try {
				lastFocus.focus({ preventScroll: true });
			} catch (e) {}
		}
	}

	function onKey(e) {
		if (e.key === 'Escape') {
			close();
			return;
		}
		if (e.key === 'Tab') {
			var f = card.querySelectorAll('a[href],button');
			var first = f[0];
			var last = f[f.length - 1];
			if (e.shiftKey && document.activeElement === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		}
	}

	root.addEventListener('click', function (e) {
		if (e.target.closest('[data-gho-close]')) close();
	});
	root.querySelector('[data-gho-call]').addEventListener('click', function () {
		setFlag();
		if (window.gtag) {
			try {
				window.gtag('event', 'holiday_offer_call', { event_category: 'promo' });
			} catch (e) {}
		}
	});
	pill.addEventListener('click', open);

	// First page of the visit: open right away. Later pages: just the small badge.
	if (getFlag()) show(pill);
	else open();
})();
