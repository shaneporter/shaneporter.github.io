// Sunturn's product page (/apps/sunturn) and privacy policy (/apps/sunturn/privacy) read from here.

export const sunturn = {
	name: 'Sunturn',
	subtitle: 'Daylight, Sunrise & Sunset',
	headline: 'Discover the changing rhythm of daylight.',
	intro:
		'Sunturn is a beautifully designed daylight companion for iPhone and Apple Watch. Explore the relationship between the Sun, our planet and the changing seasons through intuitive, interactive visualisations.',
	description:
		'Sunturn is a daylight companion for iPhone and Apple Watch. See sunrise, sunset and daylight for any place, follow the seasons and compare places around the world. Calculated on your device, with no account, ads or tracking.',
	/**
	 * The App Store link. With it set, the hero shows a download link; null would bring back "Coming soon to the App Store".
	 * It has no country in it, so the App Store opens each visitor's own storefront.
	 */
	appStoreUrl: 'https://apps.apple.com/app/sunturn/id6834482064' as string | null,
	/** Where Sunturn is on sale, shown beside the download link. Update it as more countries are added. */
	availableIn: 'the UK, US and Canada',
	/** When the privacy policy last changed. Update it whenever the policy's wording changes. */
	privacyUpdated: '11 December 2026',
	icon: '/images/sunturn/icon',
	/** The App Store product page header artwork, served at -1000.webp and -2000.webp. The home card uses it too. */
	hero: '/images/sunturn-hero',
	heroAlt:
		"The Sun rising over the curve of the Earth, with Europe's city lights below, framed by Sunturn's daylight dial: its ticks shade from blue through pink to gold.",
	/** Cropped from the same header artwork, at 1200 × 630. */
	ogImage: '/images/sunturn/og.jpg',
	ogImageAlt:
		"The Sun rising over the curve of the Earth, with Europe's city lights below, framed by Sunturn's daylight dial: its ticks shade from blue through pink to gold.",
};

export type Screen = { file: string; alt: string };

// App Store screenshots, served as /images/sunturn/{file}-400.webp and -800.webp. Each is a full App Store
// frame, with its own heading (and Sunturn Pro badge, where there is one) built in.
const screen = (file: string, alt: string): Screen => ({ file, alt });

export const screens = {
	free: [
		screen(
			'today',
			"Know your daylight. Sunturn's Today screen for London: a 24-hour dial showing 13 h 48 m of daylight, from 06:07 to 19:55, with sunrise, solar noon and sunset below, plus today's change in daylight and the daylight remaining.",
		),
		screen(
			'year',
			"See the year in light. Sunturn's Year screen for London: a chart of daylight hours through 2026, peaking in June, with the spring equinox, summer solstice and longest day listed below.",
		),
	],
	pro: [
		screen(
			'globe',
			'A world of light, with a Sunturn Pro badge. A 3D globe with the line between day and night crossing Europe, and a slider for choosing the date and time.',
		),
		screen(
			'changing-light',
			'Every day is different, with a Sunturn Pro badge. The Today dial above The Changing Light, which shows tomorrow, 7 days and 28 days ahead gaining 4 minutes, 27 minutes and 1 hour 40 minutes of daylight.',
		),
		screen(
			'compare',
			'One planet. Different seasons, with a Sunturn Pro badge. London and Sydney compared on 21 June: Sydney has 6 h 44 m less daylight, with each place’s sunrise, sunset and the daylight they share.',
		),
	],
	glance: [
		screen(
			'widgets',
			'Daylight at a glance. An iPhone Home Screen with three Sunturn widgets for London: daylight and sun times on a bar through the day, and two round dials for sunset and total daylight. A note says some features shown require Pro.',
		),
		screen(
			'apple-watch',
			'Light, on your wrist. Four Apple Watch screens: Today, which is free, plus Changing Light, Year and Compare, each marked Pro.',
		),
		screen(
			'complications',
			'Make every glance count, with a Sunturn Pro badge. An Apple Watch face with Sunturn complications for sunset, daylight change, tomorrow’s sunrise and days to the next solstice.',
		),
	],
};
