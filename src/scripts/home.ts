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
			let step = 0;
			const build = () => {
				step += 1;
				if (step > order.length * 2) return finish(v, (performance.now() - started) / 1000);
				const i = Math.floor((step - 1) / 2);
				const el = sections.find((s) => s.dataset.key === order[i])!;
				const isSkeleton = step % 2 === 1;
				showSection(el, isSkeleton ? 'skeleton' : 'shown', true);
				statusText.textContent = `${config.labels[order[i]]}…`;
				after(STEP_MS, build);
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
	const play = (v: number) => (reduced() ? finish(v, null) : run(v));

	document.getElementById('skip')?.addEventListener('click', () => finish(current, null));
	document.getElementById('ask-again')?.addEventListener('click', () => {
		setView('human');
		play(current);
	});
	chips.forEach((c) => c.addEventListener('click', () => play(Number(c.dataset.variant))));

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

	// Contact dialog
	const dialog = document.getElementById('contact-dialog') as HTMLDialogElement | null;
	document.getElementById('open-contact')?.addEventListener('click', () => dialog?.showModal());
	dialog?.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
	dialog?.addEventListener('click', (e) => {
		if (e.target === dialog) dialog.close();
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
