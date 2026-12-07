// The home page "builds itself" on a first visit: it types a prompt, then reveals each
// section in turn. Everything is in the HTML already, so without JavaScript (or on a
// return visit, or with reduced motion) the finished page is simply shown.

type SectionKey = string;
interface Config {
	variants: { prompt: string; chip: string; order: SectionKey[] }[];
	labels: Record<SectionKey, string>;
}

const TYPE_MS = 14;
const STEP_MS = 110;
const WIG_MS = 500;

export function initHome() {
	const root = document.documentElement;
	const configEl = document.getElementById('build-config');
	if (!configEl?.textContent) return;
	const config = JSON.parse(configEl.textContent) as Config;

	const promptText = document.getElementById('prompt-text')!;
	const caret = document.getElementById('caret')!;
	const statusText = document.getElementById('status-text')!;
	const sections = Array.from(document.querySelectorAll<HTMLElement>('.section[data-key]'));
	const chips = Array.from(document.querySelectorAll<HTMLButtonElement>('#chips button[data-variant]'));
	const portrait = document.querySelector<HTMLElement>('.portrait');
	const wig = (on: boolean) => portrait?.classList.toggle('is-wig', on);

	let timer: number | undefined;
	let current = 0;

	const stop = () => window.clearTimeout(timer);
	const after = (ms: number, fn: () => void) => {
		timer = window.setTimeout(fn, ms);
	};

	function layout(order: SectionKey[]) {
		sections.forEach((el) => {
			const i = order.indexOf(el.dataset.key!);
			el.style.order = String(i < 0 ? 99 : i);
			el.hidden = i < 0;
		});
	}

	function showSection(el: HTMLElement, state: 'hidden' | 'skeleton' | 'shown', animate: boolean) {
		const skel = el.querySelector<HTMLElement>('.skel')!;
		const content = el.querySelector<HTMLElement>('.content')!;
		skel.hidden = state !== 'skeleton';
		content.hidden = state !== 'shown';
		content.classList.toggle('rise', animate && state === 'shown');
	}

	function finish(v: number, took: number | null) {
		stop();
		wig(false);
		root.classList.remove('is-typing', 'is-building', 'is-replay');
		caret.hidden = true;
		promptText.textContent = config.variants[v].prompt;
		layout(config.variants[v].order);
		sections.forEach((el) => !el.hidden && showSection(el, 'shown', false));
		statusText.textContent = took ? `Done in ${took.toFixed(1)} seconds` : 'Done';
		chips.forEach((c) => (c.hidden = Number(c.dataset.variant) === v));
	}

	// A replay keeps the prompt where it is and rebuilds the page below it; only the first
	// visit starts with the prompt centred on an empty screen.
	function run(v: number, replay = true) {
		stop();
		current = v;
		const { prompt, order } = config.variants[v];
		const started = performance.now();
		root.classList.add('is-typing');
		root.classList.toggle('is-replay', replay);
		root.classList.remove('is-building');
		window.scrollTo({ top: 0 });
		layout(order);
		sections.forEach((el) => showSection(el, 'hidden', false));
		promptText.textContent = '';
		caret.hidden = false;

		let typed = 0;
		const type = () => {
			typed += 1;
			promptText.textContent = prompt.slice(0, typed);
			if (typed < prompt.length) return after(TYPE_MS, type);
			caret.hidden = true;
			root.classList.replace('is-typing', 'is-building');
			statusText.textContent = 'Thinking…';
			// Each section shows a skeleton, then its content. Straight after the intro (with the
			// portrait) comes one extra step: the wig goes on, then comes off as the build carries on.
			const steps: (() => number)[] = [];
			order.forEach((key) => {
				const el = sections.find((s) => s.dataset.key === key)!;
				const say = () => (statusText.textContent = `${config.labels[key]}…`);
				steps.push(() => (wig(false), showSection(el, 'skeleton', true), say(), STEP_MS));
				steps.push(() => (showSection(el, 'shown', true), say(), STEP_MS));
				if (key === 'intro' && config.labels.wig && portrait) {
					steps.push(() => (wig(true), (statusText.textContent = `${config.labels.wig}…`), WIG_MS));
				}
			});
			let step = 0;
			const build = () => {
				if (step >= steps.length) return finish(v, (performance.now() - started) / 1000);
				after(steps[step++](), build);
			};
			after(STEP_MS, build);
		};
		after(TYPE_MS, type);
	}

	// First visit: play. Otherwise the server-rendered page stands as it is.
	if (root.classList.contains('is-typing')) {
		try {
			localStorage.setItem('sp-visited', '1');
		} catch {
			/* private mode: it simply plays again next time */
		}
		run(0, false);
	}

	const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	// The eras timeline's back and forward buttons. They show only when the timeline overflows, and at
	// either end they're marked unavailable rather than disabled, so keyboard focus stays put.
	const timeline = document.getElementById('timeline-scroll');
	const timelineNav = document.querySelector<HTMLElement>('.timeline-nav');
	if (timeline && timelineNav) {
		const [back, forward] = timelineNav.querySelectorAll<HTMLButtonElement>('button');
		// Without JavaScript the markup assumes it scrolls; here we correct that when it doesn't (phones show it
		// as a vertical list), so it isn't an empty Tab stop or announced as scrolling.
		const label = timeline.getAttribute('aria-label') ?? '';
		const update = () => {
			const max = timeline.scrollWidth - timeline.clientWidth;
			const scrolls = max > 1;
			timelineNav.hidden = !scrolls;
			timeline.setAttribute('aria-label', scrolls ? label : label.replace(/ Scrolls sideways\.$/, ''));
			if (scrolls) timeline.setAttribute('tabindex', '0');
			else timeline.removeAttribute('tabindex');
			back.setAttribute('aria-disabled', String(timeline.scrollLeft <= 1));
			forward.setAttribute('aria-disabled', String(timeline.scrollLeft >= max - 1));
		};
		[back, forward].forEach((b) =>
			b.addEventListener('click', () => {
				if (b.getAttribute('aria-disabled') === 'true') return;
				const left = Number(b.dataset.dir) * timeline.clientWidth * 0.8;
				timeline.scrollBy({ left, behavior: reduced() ? 'auto' : 'smooth' });
			}),
		);
		timeline.addEventListener('scroll', update, { passive: true });
		new ResizeObserver(update).observe(timeline);
		update();
	}
	const play = (v: number) => (reduced() ? finish(v, null) : run(v));

	document.getElementById('skip')?.addEventListener('click', () => finish(current, null));
	document.getElementById('ask-again')?.addEventListener('click', () => {
		setView('human');
		play(current);
	});
	// The chips sit at the bottom of the page: glide back up to the prompt first, and only then
	// clear and rebuild, so the page doesn't shrink under the reader mid-scroll.
	let gliding = false;
	function toTopThen(fn: () => void) {
		if (reduced() || window.scrollY === 0) return fn();
		if (gliding) return;
		gliding = true;
		window.scrollTo({ top: 0, behavior: 'smooth' });
		const done = () => {
			if (!gliding) return;
			gliding = false;
			window.clearTimeout(fallback);
			fn();
		};
		// Frames stop in background tabs, so a timer makes sure the replay still happens.
		const fallback = window.setTimeout(done, 1500);
		const check = () => (window.scrollY <= 1 ? done() : gliding && requestAnimationFrame(check));
		requestAnimationFrame(check);
	}
	chips.forEach((c) => c.addEventListener('click', () => toTopThen(() => play(Number(c.dataset.variant)))));

	// Human / Agent switch
	const viewButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.view-switch button[data-view]'));
	function setView(view: 'human' | 'agent', animate = false) {
		if (animate) root.classList.add('view-anim');
		root.classList.toggle('view-agent', view === 'agent');
		viewButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
		history.replaceState(null, '', view === 'agent' ? '#agent' : location.pathname + location.search);
	}
	viewButtons.forEach((b) => b.addEventListener('click', () => setView(b.dataset.view as 'human' | 'agent', true)));

	// Skipping to the content mid-build finishes the build, so there is content to land on.
	document.querySelector('.skip-links a[href="#content"]')?.addEventListener('click', () => {
		if (root.classList.contains('is-typing') || root.classList.contains('is-building')) finish(current, null);
	});
	if (root.classList.contains('view-agent')) setView('agent');

	// Links in the headline jump to a section. Finish the build first so there is something to land on,
	// and if this prompt left the section out, show the full page. The address stays as it is.
	document.querySelectorAll<HTMLAnchorElement>('.intro h1 a[href^="#"]').forEach((link) =>
		link.addEventListener('click', (e) => {
			const target = document.querySelector<HTMLElement>(link.hash);
			if (!target) return;
			e.preventDefault();
			const section = target.closest<HTMLElement>('.section');
			const midBuild = root.classList.contains('is-typing') || root.classList.contains('is-building');
			if (section?.hidden || midBuild) {
				// Collapse the prompt area at once, so the page isn't still shrinking while it scrolls.
				const stage = document.querySelector<HTMLElement>('.stage');
				if (stage) stage.style.transition = 'none';
				finish(section?.hidden ? 0 : current, null);
				void stage?.offsetHeight;
				if (stage) stage.style.transition = '';
			}
			target.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
			target.setAttribute('tabindex', '-1');
			target.focus({ preventScroll: true });
		}),
	);

	// On touch screens there's no hover, so a tap on the portrait toggles the wig instead.
	if (portrait && window.matchMedia('(hover: none)').matches) {
		portrait.addEventListener('click', () => portrait.classList.toggle('is-wig'));
	}

	// Contact dialog
	const dialog = document.getElementById('contact-dialog') as HTMLDialogElement | null;
	document.getElementById('open-contact')?.addEventListener('click', () => dialog?.showModal());
	dialog?.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
	dialog?.addEventListener('click', (e) => {
		if (e.target === dialog) dialog.close();
	});

	// Send the form in the background, so nobody leaves the site for Formspree's page. Without
	// JavaScript it still posts the ordinary way.
	const form = dialog?.querySelector('form');
	const sent = document.getElementById('contact-sent');
	const error = document.getElementById('contact-error');
	const send = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
	form?.addEventListener('submit', async (e) => {
		e.preventDefault();
		if (!send || !sent || !error) return;
		send.disabled = true;
		send.textContent = 'Sending…';
		error.hidden = true;
		try {
			const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
			if (!res.ok) throw new Error(`Formspree replied ${res.status}`);
			form.reset();
			form.hidden = true;
			sent.hidden = false;
			sent.focus();
		} catch {
			error.textContent = "Sorry, your message didn't send. Please try again in a moment.";
			error.hidden = false;
		} finally {
			send.disabled = false;
			send.textContent = 'Send message';
		}
	});
	// Each time the dialog closes, it goes back to an empty form for next time.
	dialog?.addEventListener('close', () => {
		if (form) form.hidden = false;
		if (sent) sent.hidden = true;
		if (error) error.hidden = true;
	});
	// If the browser restores this page from its history cache, don't bring the dialog back with it.
	window.addEventListener('pageshow', (e) => {
		if (e.persisted && dialog?.open) dialog.close();
	});

	// Project card animations play on hover. Touch screens have no hover, so a card
	// plays while most of it is on screen instead.
	if (window.matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {
		const io = new IntersectionObserver(
			(entries) => entries.forEach((e) => e.target.classList.toggle('play', e.intersectionRatio >= 0.6)),
			{ threshold: [0, 0.6, 1] },
		);
		document.querySelectorAll('.project-card').forEach((el) => io.observe(el));
	}
}
