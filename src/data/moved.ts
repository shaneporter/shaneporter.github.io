// Pages that have moved, from their old address to the new one. Each old address keeps a small page that
// forwards straight on (src/pages/[...moved].astro), since GitHub Pages can't send real redirects.
export const moved: Record<string, string> = {
	'/sunturn': '/apps/sunturn/',
	'/sunturn/privacy': '/apps/sunturn/privacy/',
	'/hushpip': '/apps/hushpip/',
};
