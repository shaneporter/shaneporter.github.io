import { apps, books, certifications, clients, experience, links, person, projects } from './site';

// The page as AI agents read it: served at /llms.txt and shown in the "Agent" view.
export function buildLlmsTxt(updated: Date = new Date()): string {
	const month = updated.toLocaleString('en-GB', { month: 'long', year: 'numeric', timeZone: 'Europe/London' });
	const appLine = (a: (typeof apps)[number]) =>
		`- ${a.url ? `[${a.name}](${a.url})` : a.slug ? `[${a.name}](https://www.shaneporter.dev/${a.slug})` : a.name}: ${a.summary}${a.tags ? `. Built with ${a.tags.join(', ')}` : ''}`;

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
		'## Experience',
		...experience.map((e) => `- ${e.llms}`),
		'- Languages:   JavaScript and TypeScript exclusively since 2015',
		'',
		'## Books of my career',
		...books.map((b) => `- ${b.title}, ${b.author}: ${b.note.replace(/\n\n/g, ' ')}`),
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
