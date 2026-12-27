// Hushpip's page (/apps/hushpip) reads from here. The wording follows Hushpip's App Store screenshots.

export const hushpip = {
	name: 'Hushpip',
	headline: 'A gentler kind of puzzle.',
	intro: 'Slide and sort colourful tiles at your own pace. No timers. No lives. Just time to unwind.',
	description:
		'Hushpip is a calm tile-sorting game for iPhone. Slide and sort colourful tiles at your own pace, play a fresh Daily Challenge, breathe with Pip and collect Keepsakes. No timers, no lives and no ads.',
	/**
	 * The App Store link. Leave it null until Hushpip is live: the page then says "Coming soon to the App Store".
	 * Once it's set, the hero shows a download link. Use the URL from App Store Connect, without a country code
	 * (https://apps.apple.com/app/hushpip/id…), so each visitor gets their own storefront. Never publish an invented id.
	 */
	appStoreUrl: null as string | null,
	/** Where Hushpip is on sale, shown beside the download link once there is one. */
	availableIn: null as string | null,
	/** When the privacy policy last changed. Update it whenever the policy's wording changes. */
	privacyUpdated: '27 December 2026',
	icon: '/images/hushpip/icon',
	/** The artwork (also the app card's), served at -1000.webp and -2000.webp. */
	hero: '/images/hushpip-hero',
	heroAlt:
		'Pip, a small smiling ceramic tile with little legs, sits on a wooden shelf beside a potted succulent, above ceramic tiles painted with a blossom, a sprout, a mushroom and a sunflower on linen.',
	ogImage: '/images/hushpip/og.jpg',
	ogImageAlt: 'Pip, Hushpip’s smiling ceramic tile, on a wooden shelf above painted ceramic tiles.',
};

/** The promises in the hero's tile row. */
export const promises = ['No timers', 'No lives', 'No ads'];

export interface Screen {
	/** Served as /images/hushpip/{file}-400.webp and -800.webp (400x816 and 800x1633): the framed App Store screen, on a transparent background. */
	file: string;
	alt: string;
}

// The game, one feature to a row, each beside its screenshot.
export const features: { id: string; kicker: string; title: string; text: string; screen: Screen }[] = [
	{
		id: 'daily',
		kicker: 'Daily Challenge',
		title: 'A fresh puzzle every day',
		text: 'Try the Daily Challenge and build a streak. Share your result when you settle the board.',
		screen: {
			file: 'daily',
			alt: 'Hushpip\'s Daily Challenge on iPhone: Pip above a board of compasses, hedgehogs, maple leaves, accordions and guitars, with the sort order shown above it. Pip says "Enjoy the calm."',
		},
	},
	{
		id: 'free-play',
		kicker: 'Free Play',
		title: 'Slide, sort and settle',
		text: 'Move tiles into the open space to group matching symbols. Choose a board size and shape in Free Play.',
		screen: {
			file: 'free-play',
			alt: 'A Free Play board on iPhone: blossoms, sunflowers, tulips, four-leaf clovers and hibiscus being sorted into rows, with one open space. Pip says "A fresh start."',
		},
	},
	{
		id: 'breathe',
		kicker: 'A guided pause',
		title: 'Breathe with Pip',
		text: 'Follow Pip through four guided breaths. Choose a gentle or deep pace whenever you need a pause.',
		screen: {
			file: 'breathe',
			alt: 'Breathe with Pip on iPhone: Pip in soft concentric circles, with "Hold gently…", the first of four breaths, and a choice of gentle or deep pace.',
		},
	},
	{
		id: 'keepsakes',
		kicker: 'Keepsakes',
		title: 'Collect your Keepsakes',
		text: 'Every completed board adds its emojis to your collection. Explore your discoveries by theme.',
		screen: {
			file: 'keepsakes',
			alt: 'The Keepsakes collection on iPhone: 107 of 217 collected, with the Garden & Grove tiles showing.',
		},
	},
];

// "Make it your own": themes and tunes, settings and Dark mode.
export const yours: Screen[] = [
	{
		file: 'themes',
		alt: 'A Free Play board in the Ocean & Shore theme on iPhone: shells, crabs, coral, jellyfish, shrimp, bubbles, whales and octopuses on a honeycomb board.',
	},
	{
		file: 'settings',
		alt: "Hushpip's settings on iPhone: arrangements and moves, Keepsakes, tile themes, and music and haptics controls.",
	},
	{
		file: 'night',
		alt: 'A Daily Challenge board in Dark mode on iPhone: Pip above charcoal tiles of compasses, hedgehogs, maple leaves, accordions and guitars.',
	},
];
