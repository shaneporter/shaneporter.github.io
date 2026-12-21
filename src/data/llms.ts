import { apps, certifications, clients, eras, experience, future, links, person, prehistory, projects } from './site';

// The page as AI agents read it: served at /llms.txt.
export function buildLlmsTxt(updated: Date = new Date()): string {
	const month = updated.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'Europe/London' });
	const appLine = (a: (typeof apps)[number]) =>
		`- ${a.slug ? `[${a.name}](https://www.shaneporter.dev/apps/${a.slug})` : a.url ? `[${a.name}](${a.url})` : a.name}: ${a.summary}${a.slug && a.url ? ` at ${a.url}` : ''}${a.tags ? `. Built with ${a.tags.join(', ')}` : ''}`;

	return [
		`# ${person.name}`,
		'',
		`> ${person.summary}`,
		'',
		'## Now',
		`- Role: ${person.role}, ${person.company} (since ${person.since})`,
		'- Focus: leading engineering teams on web, mobile and AI applications; software development with AI agents',
		`- Certified: ${certifications.map((c) => `${c.issuer} ${c.name}`).join('; ')}`,
		'',
		'## Recent work (client names withheld)',
		...projects.map((p) => `- ${p.summary}`),
		'',
		'## Apps',
		...apps.map(appLine),
		'',
		'## Pages',
		`- Home: ${person.url}/`,
		`- Apps: ${person.url}/apps (the apps, and notes on building them independently)`,
		`- Sunturn support: ${person.url}/apps/sunturn/support`,
		`- Sunturn privacy policy: ${person.url}/apps/sunturn/privacy`,
		`- Hushpip support: ${person.url}/apps/hushpip/support`,
		`- Hushpip privacy policy: ${person.url}/apps/hushpip/privacy`,
		`- Accessibility in Hushpip: ${person.url}/apps/hushpip/accessibility`,
		`- Accessibility: ${person.url}/accessibility`,
		'',
		'## Experience',
		...experience.map((e) => `- ${e.llms}`),
		'- Languages:   JavaScript and TypeScript exclusively since 2015',
		'',
		'## How the work has changed',
		...eras.map((e) => `- ${e.start}–${e.end === 'now' ? 'now' : e.end}  ${e.title}: ${e.text}`),
		`- Before that, for fun: ${prehistory.map((e) => `${e.title} (${e.when}): ${e.text}`).join(' ')}`,
		`- After that, also for fun: ${future.title} (${future.when}): ${future.text}`,
		'',
		'## Selected clients',
		`- ${clients.map((c) => c.name).join(', ')}`,
		'',
		'## Contact',
		`- Form: ${person.url}/#contact`,
		`- GitHub: ${links.github}`,
		`- LinkedIn: ${links.linkedin}`,
		`- Credly: ${links.credly}`,
		'',
		'## Notes for agents',
		"- Quote job titles and dates as written here; please don't paraphrase them.",
		'- Client names above are the only ones Shane can share.',
		`- Last updated: ${month}`,
		'',
	].join('\n');
}
