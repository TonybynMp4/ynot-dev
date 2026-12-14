/** Projects, newest first. `key` indexes `portfolio.projects` in the locale files. */
export const webProjects = [
	{ key: 13, tech: ["Sandstone", "TypeScript", "Bun"], teamSize: 1, github: "https://github.com/TonybynMp4/yanvil" },
	{ key: 12, tech: ["Tauri", "Rust", "React", "TypeScript", "Tailwind CSS", "Base UI", "TanStack Query", "Vite"], teamSize: 1, github: "https://github.com/TonybynMp4/yMusic" },
	{ key: 11, tech: ["Sandstone", "TypeScript", "Bun"], teamSize: 1, github: "https://github.com/TonybynMp4/yAdventures-bosses" },
	{ key: 10, tech: ["Sandstone", "TypeScript", "Bun"], teamSize: 1, github: "https://github.com/TonybynMp4/yAdventures" },
	{ key: 9, tech: ["HTML", "CSS", "JavaScript", "TMDB API"], teamSize: 1, github: "https://github.com/TonybynMp4/netflop", url: "https://tonybynmp4.github.io/netflop/index.html" },
	{ key: 8, tech: ["TypeScript", "Vite"], teamSize: 1, github: "https://github.com/TonybynMp4/BreakoutGame" },
	{ key: 7, tech: ["Express.js", "Vue", "TypeScript", "Netlify", "MySQL"], teamSize: 4, github: "https://github.com/TonybynMp4/yflop" },
	{ key: 6, tech: ["Express.js", "Vue", "TypeScript", "Netlify", "MySQL"], teamSize: 4, github: "https://github.com/TonybynMp4/InstaFlop", url: "https://instaflop.y-not.dev/" },
	{ key: 5, tech: ["Next.js", "React", "Tailwind CSS", "Netlify", "TypeScript"], teamSize: 1, github: "https://github.com/TonybynMp4/ynot-dev", url: "https://y-not.dev/" },
	{ key: 4, tech: ["PHP", "Symfony"], teamSize: 4, github: "https://github.com/TonybynMp4/VaultPay" },
	{ key: 3, tech: ["PHP", "Alpine JS", "MySQL", "Markdown"], teamSize: 1, github: "https://github.com/TonybynMp4/EfreiNews" },
	{ key: 2, tech: ["Java"], teamSize: 1, github: "https://github.com/TonybynMp4/Java-RPG-Game" },
	{ key: 1, tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"], teamSize: 1, github: "https://github.com/TonybynMp4/PixelParts" },
	{ key: 0, tech: ["HTML", "CSS"], teamSize: 3, github: "https://github.com/TonybynMp4/LesDunes" },
] as const satisfies ReadonlyArray<{
	key: number;
	tech: readonly string[];
	teamSize: number;
	github: string;
	url?: string;
}>;

/** Every technology used across the web projects with its project count, most used first. */
export const techUsage: { tech: string; count: number }[] = (() => {
	const counts = new Map<string, number>();
	for (const project of webProjects) {
		for (const tech of project.tech) counts.set(tech, (counts.get(tech) ?? 0) + 1);
	}
	return Array.from(counts, ([tech, count]) => ({ tech, count }))
		.sort((a, b) => b.count - a.count || a.tech.localeCompare(b.tech));
})();

export const allTech = techUsage.map(({ tech }) => tech);

export const fivemProjects = [
	{
		title: "Qbox Project",
		description: "An Open Source Community project for FiveM, a framework providing a solid foundation for roleplay servers. Building on qbcore's legacy, it aims to elevate code practices, performance, and feature quality.",
		features: ["High performance", "Feature-rich", "Easy to use", "Highly customizable", "Open-source", "Community-driven", "Improved code quality"],
		image: "https://42a7luf39b.ufs.sh/f/7FQN8DivdGH6ZFhWfduBgOSzK2rmMtDb1JI9wfHNC4qP75hY",
		link: "https://github.com/qbox-Project",
	},
	{
		title: "y_hud",
		description: "A basic, but feature-rich HUD for the qbox framework.",
		features: ["Player HUD", "Statuses, Voicechat integration, Compass", "Vehicle HUD", "Speedometer, Lights, Fuel gauge, Seatbelt & Nitro support"],
		image: "https://42a7luf39b.ufs.sh/f/7FQN8DivdGH6PwHrYTnIISGBQajtRECucZlTKOWFxrV1YyNi",
		link: "https://github.com/Ynot-Workshop/y_hud/",
	},
	{
		title: "y_customs",
		description: "A vehicle customization script allowing players to customize their vehicles with a variety of options.",
		features: ["\"Exclusive\" chameleon colors", "Performance parts", "Cosmetic parts", "Liveries, etc..."],
		image: "https://42a7luf39b.ufs.sh/f/7FQN8DivdGH6jiuEiHUPaDIxOXbSstCdEVHB2RMleUNYovGZ",
		link: "https://github.com/Ynot-Workshop/y_customs",
	},
	{
		title: "y_dispatch",
		description: "A simple dispatch system for emergency services. A complete remake in React with tons of features was planned but i never got around to finishing it. \n(image is not great but that's all i got)",
		features: ["Calls", "Exports", "Dispatching system"],
		image: "https://42a7luf39b.ufs.sh/f/7FQN8DivdGH6HFPkOlVO7H9QYEDP01WIMZ2XuyGtbcejzTFB",
		link: "https://github.com/TonybynMp4/y_dispatch",
	},
] as const;

/** Smaller released FiveM resources, shown as a grid under the featured ones. */
export const moreFivemProjects: ReadonlyArray<{ title: string; description: string; link: string; image?: string }> = [
	{
		title: "y_camera",
		description: "A camera item that takes photos and uploads them through Fivemanage.",
		image: "https://github.com/TonybynMp4/y_camera/assets/97451137/32144d9e-9a69-4b48-8894-6fa647464b74",
		link: "https://github.com/TonybynMp4/y_camera",
	},
	{
		title: "y_whiteboard",
		description: "A whiteboard script for the Qbox framework.",
		image: "https://github.com/TonybynMp4/y_whiteboard/assets/97451137/58b86124-632f-43d8-9442-f9d761885694",
		link: "https://github.com/TonybynMp4/y_whiteboard",
	},
	{
		title: "y_radio",
		description: "A rework of qbx_radio on pma-voice, with restricted channels, subchannels and toggleable mic clicks.",
		image: "https://github.com/user-attachments/assets/4c20b26d-b517-41dc-9def-cfc8c1af3f17",
		link: "https://github.com/Ynot-Workshop/y_radio",
	},
	{
		title: "y_nitro",
		description: "Nitrous integrated with y_hud: N2O bottles, a purge, and exhaust flames synced between players.",
		image: "https://github.com/user-attachments/assets/94dc1ade-f8bd-440a-ab0e-9821672532cd",
		link: "https://github.com/Ynot-Workshop/y_nitro",
	},
	{
		title: "y_alcoholism",
		description: "Alcohol effects with severity levels, ethyl coma and a resistance mechanic. Being drunk even survives a disconnect.",
		link: "https://github.com/TonybynMp4/y_alcoholism",
	},
	{
		title: "y_photomode",
		description: "A photo mode: a range-limited freecam with depth-of-field settings.",
		image: "https://github.com/TonybynMp4/y_photomode/assets/97451137/4b1120c2-244f-46c5-83fa-1c3004fbf405",
		link: "https://github.com/TonybynMp4/y_photomode",
	},
	{
		title: "y_tow",
		description: "A configurable tow system, restrictable by job and by vehicle.",
		image: "https://github.com/TonybynMp4/y_tow/assets/97451137/143c0dd7-8f96-47fa-b7c8-ba46f556d1ac",
		link: "https://github.com/TonybynMp4/y_tow",
	},
	{
		title: "y_burgershot",
		description: "A Burgershot job compatible with two MLOs, with configurable items and ox_inventory shops.",
		link: "https://github.com/TonybynMp4/y_burgershot",
	},
	{
		title: "y_mechanic",
		description: "A mechanic job with actions and items.",
		link: "https://github.com/Ynot-Workshop/y_mechanic",
	},
];
