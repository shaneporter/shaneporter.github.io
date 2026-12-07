// Everything the home page says lives here. The human page, /llms.txt and the
// structured data are all built from this file, so they never drift apart.

export const person = {
	name: 'Shane Porter',
	role: 'Principal Engineer',
	company: 'Beyond',
	since: 'March 2020',
	url: 'https://www.shaneporter.dev',
	headline:
		"Hi, I'm Shane. I lead engineering teams building web, mobile and AI applications, and make small, calm apps on the side.",
	subline:
		'Principal Engineer at Beyond since 2020. A long career starting with C++, then C#, then JavaScript and TypeScript. Now, agents too.',
	employerUrl: 'https://bynd.com',
	summary:
		'Principal Engineer at Beyond, a Google Cloud consultancy. Leads engineering teams building web, mobile and AI applications. Makes small, calm apps on the side.',
	portrait: '/images/portrait.webp',
};

export const links = {
	github: 'https://github.com/shaneporter',
	linkedin: 'https://linkedin.com/in/shane-porter',
	credly: 'https://www.credly.com/users/shane-porter.0c989d64/badges#credly',
};

export const formspreeId = 'xnnlavep';

export type SectionKey =
	| 'intro'
	| 'work'
	| 'agents'
	| 'apps'
	| 'eras'
	| 'experience'
	| 'certs'
	| 'clients'
	| 'contact';

// The prompts the page can "answer", and the sections each one builds, in order.
export const variants: { prompt: string; chip: string; order: SectionKey[] }[] = [
	{
		prompt: 'Shane, tell me about yourself',
		chip: 'Tell me about yourself',
		order: ['intro', 'work', 'agents', 'apps', 'eras', 'experience', 'certs', 'clients', 'contact'],
	},
	{
		prompt: 'What are you building on the side?',
		chip: 'What are you building on the side?',
		order: ['apps', 'intro', 'work', 'contact'],
	},
	{
		prompt: 'How do you work with AI agents?',
		chip: 'How do you work with AI agents?',
		order: ['agents', 'intro', 'eras', 'work', 'certs', 'contact'],
	},
	{ prompt: 'Keep it short', chip: 'Keep it short', order: ['intro', 'contact'] },
];

// The status line shown while each section is being "built".
export const buildLabels: Record<SectionKey, string> = {
	intro: 'Reading about Shane',
	work: 'Finding recent work, keeping client names private',
	agents: 'Checking what he has been learning',
	apps: 'Opening the apps folder',
	eras: 'Tracing how the work has changed',
	experience: 'Filling in the experience',
	certs: 'Checking certifications',
	clients: 'Finding the logos',
	contact: 'Adding a way to say hello',
};

export type HeaderName = 'ai-assistant' | 'fintech' | 'sportswear' | 'booking' | 'dashboards' | 'delivery';

export const projects: { title: string; description: string; tags: string[]; header: HeaderName; summary: string }[] = [
	{
		title: 'An AI assistant that staffs projects',
		description:
			'A Gemini chatbot that reads project requirements, matches engineers from HR systems and builds their CV slides in Google Slides.',
		tags: ['Next.js', 'Gemini', 'Vertex AI'],
		header: 'ai-assistant',
		summary: 'AI assistant that staffs projects: Next.js, Gemini, Vertex AI',
	},
	{
		title: 'A platform for a global fintech',
		description: 'Led the team building a data-intensive web application.',
		tags: ['Team lead', 'Next.js'],
		header: 'fintech',
		summary: 'Data-intensive web application for a global fintech: team lead, Next.js',
	},
	{
		title: "A sportswear brand's mobile app",
		description: 'Led the team building a React Native app for a major international brand.',
		tags: ['Team lead', 'React Native'],
		header: 'sportswear',
		summary: 'React Native app for an international sportswear brand: team lead',
	},
	{
		title: 'Modernising a booking platform',
		description: 'Modernisation work on the applications behind a global accommodation booking platform.',
		tags: ['Modernisation', 'Microservices', 'PostgreSQL', 'Pub/Sub'],
		header: 'booking',
		summary: "Modernisation of a global booking platform's applications: microservices, PostgreSQL, Pub/Sub",
	},
	{
		title: 'Dashboards for an electronics maker',
		description:
			'Interactive data visualisation dashboards for a leading global consumer electronics manufacturer.',
		tags: ['Data visualisation', 'React', 'D3'],
		header: 'dashboards',
		summary: 'Data visualisation dashboards for a consumer electronics manufacturer: React, D3',
	},
	{
		title: 'Better delivery at Beyond',
		description:
			'Reworked internal delivery operations and HR systems, improving efficiency and the developer experience.',
		tags: ['Internal tools', 'Next.js', 'NestJS'],
		header: 'delivery',
		summary: 'Internal delivery operations and HR systems at Beyond: Next.js, NestJS',
	},
];

export const agents = {
	title: 'Engineering with agents',
	body: "More and more software is written alongside AI agents. I'm putting serious time into doing that well, so I can keep helping teams ship good software as the way we build it changes.",
	note: 'Google Cloud certified Generative AI Leader',
	points: [
		{ lead: 'Agents in the loop.', text: 'Where they shine, and where they need a firm hand.' },
		{ lead: 'Guardrails, not guesswork.', text: 'Specs, tests and reviews that keep agent-written code trustworthy.' },
		{ lead: 'Bringing teams along.', text: 'Confidence rather than hype.' },
	],
};

export const apps: {
	name: string;
	tagline: string;
	status: 'Live' | 'Coming soon';
	image: string;
	alt: string;
	summary: string;
	url?: string;
	tags?: string[];
	/** Gives the app its own page on this site, at /{slug}. */
	slug?: string;
	/** A short paragraph for that page. */
	about?: string;
	/** Wide artwork for the top of that page, with room on the left for the title. Pass the image's base path; -1000.webp and -2000.webp are served. */
	hero?: string;
	/** The screenshots show a dark interface, so they aren't dimmed in the site's dark mode. */
	darkScreens?: boolean;
	/** The small line above the title on the artwork, App Store style. */
	heroEyebrow?: string;
	/** Two colours from the artwork for the frosted panel the title sits in; white text must keep 4.5:1 on both. */
	heroTint?: [string, string];
}[] = [
	{
		name: 'Clausy',
		tagline: 'Secret Santa without the spreadsheet.',
		status: 'Live',
		image: '/images/clausy.webp',
		alt: "The Clausy home page: 'Make someone's Christmas. Secretly.' beside a waving Santa holding a present",
		summary: 'Secret Santa web app. Status: live',
		url: 'https://clausy.co.uk',
		tags: ['Next.js', 'NestJS', 'Supabase', 'Google Cloud'],
	},
	{
		name: 'Sunturn',
		tagline: 'Sunlight through the day and the year, anywhere.',
		status: 'Coming soon',
		image: '/images/sunturn.webp',
		darkScreens: true,
		tags: ['Swift', 'SwiftUI', 'RealityKit', 'watchOS'],
		alt: 'Three Sunturn screens: the day as a daylight dial, a globe showing daylight over Europe and Africa with night approaching from the east, and daylight through the year',
		summary: 'sunlight through the day and year, compared across places. Status: in development',
		slug: 'sunturn',
		about:
			'Sunturn shows how daylight moves through the day and across the year, anywhere on Earth. Compare places side by side, and watch night sweep across the globe. For iPhone and Apple Watch.',
	},
	{
		name: 'Hushpip',
		tagline: 'Tile sorting with no ads, lives or hurry.',
		status: 'Coming soon',
		image: '/images/hushpip.webp',
		tags: ['React Native'],
		alt: 'Three Hushpip screens: a board of butterfly, stone, plant and pot tiles to sort, the title screen with a smiling tile, and a guided breathing exercise',
		summary: 'calm tile-sorting game, no ads or lives. Status: in development',
		slug: 'hushpip',
		hero: '/images/hushpip-hero',
		heroEyebrow: 'Coming soon to the App Store',
		heroTint: ['#4F6247', '#7A5233'],
		about:
			'Hushpip is a calm tile-sorting game. No ads, no lives and no timers: sort the tiles at your own pace, and take a breather with a guided breathing exercise whenever you like.',
	},
];

// In order of when each era started. `end: 'now'` runs to the present; years are drawn to scale on the timeline.
// `place` sets where each label hangs on the horizontal timeline, so they don't collide: above or below
// the line, on a short (near) or tall (far) stem, and starting at its dot or ending at it.
export type EraPlace = { side: 'above' | 'below'; tier: 'near' | 'far'; align: 'start' | 'end' };
export const eras: { start: number; end: number | 'now'; title: string; text: string; now?: boolean; place: EraPlace }[] = [
	{
		start: 1999,
		end: 2004,
		title: 'Desktop applications', place: { side: 'above', tier: 'near', align: 'start' },
		text: 'Desktop software in C++, including an AutoCAD extension for wiring harness design.',
	},
	{
		start: 2001,
		end: 2004,
		title: 'Mobile content', place: { side: 'below', tier: 'near', align: 'start' },
		text: 'A device-aware delivery system for J2ME apps, wallpapers and ringtones, plus WAP games.',
	},
	{ start: 2004, end: 2015, title: 'Client–server', place: { side: 'above', tier: 'near', align: 'start' }, text: 'C# and .NET systems for large organisations, from rail to healthcare.' },
	{ start: 2004, end: 'now', title: 'Web apps', place: { side: 'below', tier: 'near', align: 'start' }, text: 'ASP.NET, then JavaScript only from 2015.' },
	{
		start: 2015,
		end: 'now',
		title: 'Data visualisation', place: { side: 'below', tier: 'near', align: 'start' },
		text: 'Never planned, but it kept finding me: RCloud dashboards for AT&T, then D3 dashboards for a global electronics maker.',
	},
	{ start: 2019, end: 'now', title: 'Cloud', place: { side: 'above', tier: 'near', align: 'start' }, text: 'Microservices and modernisation on AWS and Google Cloud.' },
	{ start: 2020, end: 'now', title: 'Mobile apps', place: { side: 'below', tier: 'near', align: 'start' }, text: 'Apps for brands people carry in their pockets.' },
	{ start: 2025, end: 'now', title: 'Agentic delivery', place: { side: 'above', tier: 'near', align: 'start' }, text: 'Building with AI agents, and helping teams do the same.', now: true },
];

// Before the career: not to scale, for obvious reasons.
export const prehistory: { when: string; title: string; text: string; place: EraPlace }[] = [
	{
		when: '66 million years BC',
		title: 'Dinosaurs',
		text: 'Roughly when I started, if you ask the junior devs.',
		place: { side: 'above', tier: 'near', align: 'start' },
	},
	{
		when: 'c. 3500 BC',
		title: 'The wheel',
		text: 'Since reinvented by every JavaScript framework.',
		place: { side: 'below', tier: 'near', align: 'start' },
	},
	{
		when: '1947',
		title: 'The first bug',
		text: "An actual moth, taped into a logbook. Still the best bug report I've seen.",
		place: { side: 'above', tier: 'near', align: 'start' },
	},
];

// After now.
export const future = {
	when: '1997, rescheduled',
	title: 'Judgment Day',
	text: 'Skynet was due in 1997. Still waiting. Agents, please behave.',
	url: 'https://en.wikipedia.org/wiki/Terminator_2:_Judgment_Day',
	place: { side: 'above', tier: 'near', align: 'start' } as EraPlace,
};

export const experience: {
	dates: string;
	company: string;
	role: string;
	summary: string;
	points: string[];
	tech: string[];
	llms: string;
}[] = [
	{
		dates: 'Mar 2020 – now',
		company: 'Beyond',
		role: 'Principal Engineer',
		summary: "Consultancy work at Europe's largest dedicated Google Cloud partner, for global brands.",
		points: [
			'Leading teams across several client projects at once',
			'AI features with Gemini and Vertex AI',
			'Mentoring, architecture and technical direction',
		],
		tech: ['Gemini', 'Vertex AI', 'TypeScript', 'React Native', 'NestJS'],
		llms: '2020–now     Beyond, Principal Engineer',
	},
	{
		dates: 'Aug 2019 – Feb 2020',
		company: 'BJSS',
		role: 'Full Stack JavaScript Engineer',
		summary: 'An air traffic messaging system, built by a large team.',
		points: ['Node microservices on AWS Lambda', 'Refactored and documented JavaScript and SQL', 'Code reviews and demos to the client'],
		tech: ['Node.js', 'AWS', 'PostgreSQL', 'React'],
		llms: '2019–2020    BJSS, Full Stack JavaScript Engineer',
	},
	{
		dates: 'Sep 2018 – Jun 2019',
		company: 'Nationwide',
		role: 'JavaScript Consultant',
		summary: "A UI component framework to unify front-end work across the society's web apps.",
		points: ['Cut adoption time and cost across the society', 'Worked with UX, accessibility and content designers'],
		tech: ['React', 'TypeScript', 'Storybook', 'Jest'],
		llms: '2018–2019    Nationwide, JavaScript Consultant',
	},
	{
		dates: 'Jun 2015 – Jun 2018',
		company: 'Mango Solutions',
		role: 'JavaScript Consultant',
		summary: 'Project lead, bringing JavaScript to a data science team.',
		points: [
			'The UK data site for the Sustainable Development Goals, with the ONS',
			'RCloud and the RCAP dashboard builder for AT&T',
		],
		tech: ['React', 'Meteor', 'Node.js', 'd3', 'R'],
		llms: '2015–2018    Mango Solutions, JavaScript Consultant',
	},
	{
		dates: '2004 – 2015',
		company: 'The .NET years',
		role: 'Developer, then team lead',
		summary: 'C# and ASP.NET for Qlik, Capita, NHS, Bupa, Thales and Mentor Graphics.',
		points: [
			'National Rail Enquiries and London Underground monitoring systems',
			'Enterprise workflow, healthcare and automotive software',
			'Led teams and mentored junior developers',
		],
		tech: ['C#', 'ASP.NET', 'SQL Server'],
		llms: '2004–2015    C# and .NET developer, then team lead: Qlik, Capita, NHS, Bupa, Thales, Mentor Graphics',
	},
	{
		dates: '1999 – 2004',
		company: 'The C++ years',
		role: 'Developer',
		summary: 'Where it started: desktop and mobile content software in C++.',
		points: [
			'A custom AutoCAD extension for the wiring harness industry',
			'A device-aware mobile content delivery system, and its reporting software',
			'WAP-based games',
		],
		tech: ['C++'],
		llms: '1999–2004    C++: a custom AutoCAD extension for the wiring harness industry\n- 2001–2004    C++: a device-aware mobile content delivery system serving J2ME apps, wallpapers and ringtones, its reporting software, and WAP-based games',
	},
];

export type BookCoverName = 'cpp' | 'programming-windows' | 'web-standards' | 'good-parts' | 'mythical-man-month';

// Books of my career.
export const books: { title: string; author: string; cover: BookCoverName; note: string }[] = [
	{
		title: 'The C++ Programming Language',
		author: 'Bjarne Stroustrup',
		cover: 'cpp',
		// Paragraphs are separated by a blank line; *asterisks* mark italics.
		note: `After uni, halfway through a six-month backpacking trip around India, I picked up a cut-price copy of Bjarne Stroustrup’s *The C++ Programming Language*. I read it almost daily for the next three months, carrying it from Kerala through Karnataka, West Bengal and Uttar Pradesh. It still sits on my shelf, a reminder of a fantastic trip and the beginnings of my career.

Stroustrup is also responsible for one of my favourite programming quotes: “C makes it easy to shoot yourself in the foot; C++ makes it harder, but when you do, it blows your whole leg off.”`,
	},
	{
		title: 'The Mythical Man-Month',
		author: 'Fred Brooks',
		cover: 'mythical-man-month',
		note: '*The Mythical Man-Month* gave me an early appreciation of software development as a fundamentally human endeavour, and how the way we organise, manage and bring people together can be as influential in determining a project’s success as the technology itself.',
	},
	{
		title: 'Programming Windows',
		author: 'Charles Petzold',
		cover: 'programming-windows',
		note: 'Before the days of rich UI frameworks and layers of abstraction, there was Charles Petzold’s *Programming Windows*. Message loops, window procedures, WM_PAINT, device contexts and the GDI. This book took me beneath the surface of Windows and taught me not just how to write applications for it, but how the windowing system itself worked.',
	},
	{
		title: 'Designing with Web Standards',
		author: 'Jeffrey Zeldman',
		cover: 'web-standards',
		note: 'In an era of nested tables, spacer GIFs and browser-specific hacks, Jeffrey Zeldman’s *Designing with Web Standards* was a breath of fresh air. It really deepened my interest in semantic HTML, accessibility and the separation of content, presentation and behaviour. It fundamentally changed the way I thought about building websites, and many of the principles I embraced back then remain important to me today.',
	},
	{
		title: 'JavaScript: The Good Parts',
		author: 'Douglas Crockford',
		cover: 'good-parts',
		note: 'Douglas Crockford’s *JavaScript: The Good Parts* introduced me to some fundamental JavaScript patterns and concepts, from closures and prototypal inheritance to object composition and the module pattern. It also highlighted some of the language’s more problematic features and pitfalls, encouraging a more considered approach to writing JavaScript. It was an influential book in my development as a JavaScript developer.',
	},
];

export const certifications = [
	{
		name: 'Professional Cloud Developer',
		issuer: 'Google Cloud',
		dates: 'Earned Nov 2025 · valid until Nov 2027',
		logo: '/certifications/Google__G__logo.svg',
		url: 'https://www.credly.com/badges/4580b057-1f9b-45b9-9170-731915721b38',
	},
	{
		name: 'Generative AI Leader',
		issuer: 'Google Cloud',
		dates: 'Earned Dec 2025 · valid until Dec 2028',
		logo: '/certifications/Google__G__logo.svg',
		url: 'https://www.credly.com/badges/b048c3dd-7ac2-4d9c-84e2-6441a3e64431',
	},
	{
		name: 'Terraform Associate (004)',
		issuer: 'HashiCorp',
		dates: 'Earned Feb 2026 · valid until Feb 2028',
		logo: '/certifications/Hashicorp__logo.svg',
		url: 'https://www.credly.com/badges/baa65662-a686-40e5-bdbe-0fb93bdcd36c',
	},
];

// Each logo's height is set so they carry about the same visual weight: wide wordmarks shorter,
// compact logos taller, very solid ones a touch smaller. Widths are capped by the tile.
export const clients: { name: string; logo: string; height: number }[] = [
	{ name: 'AT&T', logo: '/clients/att-logo.svg', height: 35 },
	{ name: 'Bupa', logo: '/clients/bupa.svg', height: 43 },
	{ name: 'Dyson', logo: '/clients/dyson.svg', height: 33 },
	{ name: 'Hostelworld', logo: '/clients/hostelworld.svg', height: 24 },
	{ name: 'National Rail', logo: '/clients/nationalrail.svg', height: 38 },
	{ name: 'Nationwide', logo: '/clients/nationwide.svg', height: 16 },
	{ name: 'NHS', logo: '/clients/nhs.svg', height: 32 },
	{ name: 'Office for National Statistics', logo: '/clients/ons.svg', height: 23 },
	{ name: 'PayPal', logo: '/clients/paypal.svg', height: 48 },
	{ name: 'Puma', logo: '/clients/puma.svg', height: 36 },
	{ name: 'Qlik', logo: '/clients/qlik.svg', height: 26 },
	{ name: 'WPP', logo: '/clients/wpp.svg', height: 33 },
];
