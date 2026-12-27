// Everything the home page says lives here. The human page, /llms.txt and the
// structured data are all built from this file, so they never drift apart.

import type { PixelIconName } from './pixel-icons';
import { sunturn } from './sunturn';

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

// The status line shown while each section is being "built". `wig` isn't a section: it's an extra step
// after the intro, when the wig briefly goes on the portrait.
export const buildLabels: Record<SectionKey | 'wig', string> = {
	intro: 'Reading about Shane',
	work: 'Finding recent work',
	agents: 'Checking what he has been learning',
	apps: 'Opening the apps folder',
	eras: 'Tracing how the work has changed',
	experience: 'Filling in the experience',
	certs: 'Checking certifications',
	clients: 'Finding the logos',
	wig: 'Applying wig',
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
	summary: string;
	url?: string;
	tags?: string[];
	/** Gives the app its own page on this site, at /apps/{slug}. */
	slug?: string;
	/** The app has a page of its own under src/pages/apps/ (a {slug}/ folder or {slug}.astro), not the shared apps/[app].astro template. */
	ownPage?: boolean;
	/** A short paragraph for that page. */
	about?: string;
	/** The app's artwork, on its card and at the top of its page. Pass the image's base path: -1000.webp is the card's, and the app's page serves larger sizes. */
	hero: string;
	/** The small line above the title on the artwork, App Store style. */
	heroEyebrow?: string;
	/** Two colours from the artwork for the frosted panel the title sits in; white text must keep 4.5:1 on both. */
	heroTint?: [string, string];
}[] = [
	{
		name: 'Clausy',
		tagline: 'Secret Santa without the spreadsheet.',
		status: 'Live',
		summary: 'Secret Santa web app. Status: live',
		url: 'https://clausy.co.uk',
		tags: ['Next.js', 'NestJS', 'Supabase', 'Google Cloud'],
		slug: 'clausy',
		// Its page is src/pages/apps/clausy.astro, in Clausy's own colours; the live app is at url.
		ownPage: true,
		hero: '/images/clausy/hero',
	},
	{
		name: 'Sunturn',
		tagline: 'Daylight, sunrise and sunset for iPhone and Apple Watch.',
		status: 'Live',
		tags: ['Swift', 'SwiftUI', 'RealityKit', 'watchOS'],
		summary: `daylight, sunrise and sunset for iPhone and Apple Watch, through the day and the year, compared across places. Status: on the App Store in ${sunturn.availableIn}`,
		url: sunturn.appStoreUrl ?? undefined,
		slug: 'sunturn',
		// Its pages are src/pages/apps/sunturn/, with copy in src/data/sunturn.ts; the hero here is for the home card.
		ownPage: true,
		hero: '/images/sunturn-hero',
	},
	{
		name: 'Hushpip',
		tagline: 'Tile sorting with no ads, lives or hurry.',
		status: 'Coming soon',
		tags: ['Swift', 'SwiftUI'],
		summary: 'calm tile-sorting game for iPhone, with no timers, lives or ads. Status: coming soon to the App Store',
		slug: 'hushpip',
		// Its page is src/pages/apps/hushpip/, with copy in src/data/hushpip.ts; the hero here is for the home card.
		ownPage: true,
		hero: '/images/hushpip-hero',
	},
];

/** Where an app's card or link goes: its page here under /apps, or else its own website. */
export const appHref = (a: (typeof apps)[number]) => (a.slug ? `/apps/${a.slug}` : a.url);

// In order of when each era started. `end: 'now'` runs to the present.
export const eras: { start: number; end: number | 'now'; title: string; icon: PixelIconName; text: string; now?: boolean }[] = [
	{
		start: 1999,
		end: 2004,
		title: 'Desktop applications', icon: 'monitor',
		text: 'Desktop software in C++, including an AutoCAD extension for wiring harness design.',
	},
	{
		start: 2001,
		end: 2004,
		title: 'Mobile content', icon: 'candybar',
		text: 'A device-aware delivery system for J2ME apps, wallpapers and ringtones, plus WAP games.',
	},
	{ start: 2004, end: 2015, title: 'Client–server', icon: 'server', text: 'C# and .NET systems for large organisations, from rail to healthcare.' },
	{ start: 2004, end: 'now', title: 'Web apps', icon: 'browser', text: 'ASP.NET, then JavaScript only from 2015.' },
	{
		start: 2015,
		end: 'now',
		title: 'Data analytics and visualisation', icon: 'chart',
		text: 'Never planned, but it kept finding me: RCloud dashboards for AT&T, then D3 dashboards for a global electronics maker.',
	},
	{ start: 2019, end: 'now', title: 'Cloud', icon: 'cloud', text: 'Modernisation on AWS and Google Cloud.' },
	{
		start: 2019,
		end: 'now',
		title: 'Microservices', icon: 'services',
		text: 'Breaking big systems into small services: Node on AWS Lambda, then a global booking platform.',
	},
	{ start: 2020, end: 'now', title: 'Mobile apps', icon: 'smartphone', text: 'Apps for brands people carry in their pockets.' },
	{ start: 2025, end: 'now', title: 'Agentic delivery', icon: 'robot', text: 'Building with AI agents, and helping teams do the same.', now: true },
];

// Before the career, for comic effect.
export const prehistory: { when: string; title: string; icon: PixelIconName; text: string }[] = [
	{
		when: '66 million years BC',
		title: 'Dinosaurs', icon: 'dinosaur',
		text: 'Roughly when I started, if you ask the junior devs.',
	},
	{
		when: 'c. 3500 BC',
		title: 'The wheel', icon: 'wheel',
		text: 'Since reinvented by every JavaScript framework.',
	},
	{
		when: '1947',
		title: 'The first bug', icon: 'moth',
		text: "An actual moth, taped into a logbook. Still the best bug report I've seen.",
	},
];

// After now.
export const future = {
	when: '1997, rescheduled',
	title: 'Judgment Day',
	icon: 'skull' as PixelIconName,
	text: 'Skynet was due in 1997. Still waiting. Agents, please behave.',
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
