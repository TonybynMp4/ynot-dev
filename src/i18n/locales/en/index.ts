export default {
	header: {
		nav: {
			home: "Home",
			projects: "Portfolio",
			fivem: "FiveM",
		},
		theme: {
			light: "Light",
			dark: "Dark",
			system: "System",
			sr_toggle: "Toggle theme"
		},
		locale: {
			sr_toggle: "Choose language"
		},
	},
	footer: {
		top: "Back to top",
		madeBy: "Designed and built by Ynot.",
		copyright: "All rights reserved."
	},
	home: {
		kicker: "Full-stack developer, student",
		title: "Welcome to My Portfolio!",
		subtitle: {
			text: [
				"I'm a student full-stack developer and ",
				"used to be",
				" FiveM developer.",
				"I build stuff.. I guess."
			],
			tooltip: "I was until ~May 2024. Click to learn more!"
		},
		cta: "View My Projects",
		cards: {
			count: "{count, plural, one {# project} other {# projects}}",
			title: "Explore My Work",
			portfolio: {
				title: "Portfolio",
				description: "Discover my latest projects and learn more about what I can do.",
				cta: "View Projects"
			},
			fivem: {
				title: "FiveM Work",
				description: "Explore my work on the FiveM platform and learn more about my projects.",
				cta: "FiveM Projects"
			},
		},
		onRepeat: {
			title: "On repeat",
			subtitle: "A selection of my favorite music. Hit play to listen.",
			listen: "Listen",
			play: "Play {album}",
			stop: "Stop",
			nowPlaying: "Now playing",
			open: "YouTube Music",
			player: "{album}, YouTube player",
			prev: "Previous album",
			next: "Next album",
			pauseAuto: "Pause autoscroll",
			resumeAuto: "Resume autoscroll",
			takes: {
				sundowning: "Where the streaks at the top of this page come from.",
				tomb: "Heavier and darker, and still gorgeous.",
				eden: "The one that got everyone talking about them.",
				iliaiite: "Massive riffs, shoegaze haze, zero filler.",
				asty: "Their newest record and it hits just as hard.",
				heroine: "Glamorous, moody, and impossible not to replay.",
				dreaming: "Late-night coding fuel from start to finish.",
				trauma: "Hooks that stick in your head for days.",
				livingThings: "The one that still gets cranked up all these years later.",
				truthDecay: "Pure energy when you need to power through.",
				mirrorPark: "Cruising through Los Santos at 2am.",
			},
		},
	},
	portfolio: {
		filter: {
			mode: {
				label: "Match",
				any: "Any",
				all: "All of them",
			},
			label: "Filter by tech",
			all: "All",
			results: "{count, plural, =0 {No projects} one {# project} other {# projects}}",
		},
		title: "My Projects",
		description: "School projects, personal projects.. mostly school projects yeah..",
		projectInfo: {
			source: "Source",
			date: "Date",
			duration: "Duration",
			role: "My Role",
			teamSizes: {
				solo: "Solo",
				group: "Group"
			},
			readMore: "See in action"
		},
		projects: [
			{
				title: "Les Dunes",
				description: "Restaurant Website",
				date: "March 2024",
				duration: "5 hours",
				role: "Front-end Developer",
			},
			{
				title: "PixelParts",
				description: "PC Parts E-commerce Website",
				date: "October 2024",
				duration: "40 hours",
				role: "Full-stack Developer",
			},
			{
				title: "Java RPG Game",
				description: "Text-based RPG Game",
				date: "September 2024",
				duration: "10 hours",
				role: "Developer",
			},
			{
				title: "EfreiNews",
				description: "School News Blog",
				date: "October 2024",
				duration: "15 hours",
				role: "Full-stack Developer",
			},
			{
				title: "VaultPay",
				description: "Online Banking Website",
				date: "January 2025",
				duration: "1 week",
				role: "Team Leader, Full-stack Developer, Designer",
			},
			{
				title: "Portfolio",
				description: "Well, this website!",
				date: "February 2025",
				duration: "A few days",
				role: "Full-stack Engineer, Designer, Team Leader",
			},
			{
				title: "Instaflop",
				description: "Social Media / Instagram clone",
				date: "February 2025",
				duration: "(spread over) 2 months",
				role: "Team Leader, Full-stack Developer",
			},
			{
				title: "YFlop",
				description: "X.com clone",
				date: "April 2025",
				duration: "2 days",
				role: "Team Leader, Full-stack Developer",
			},
			{
				title: "BreakoutGame",
				description: "Breakout in the browser, built on the DOM",
				date: "September 2025",
				duration: "2 days",
				role: "Solo developer",
			},
			{
				title: "netflop",
				description: "Netflix-style catalogue on the TMDB API, with three themes",
				date: "September 2025",
				duration: "3 days",
				role: "Solo developer",
			},
			{
				title: "yAdventures",
				description: "Minecraft datapack: bosses give extra hearts, and campfires heal you",
				date: "September 2026",
				duration: "Ongoing",
				role: "Solo developer",
			},
			{
				title: "yAdventures Bosses",
				description: "Minecraft datapack and resource pack adding three bosses",
				date: "September 2026",
				duration: "Ongoing",
				role: "Solo developer",
			},
			{
				title: "yMusic",
				description: "Desktop YouTube Music player",
				date: "September 2026",
				duration: "Ongoing, 5 releases so far",
				role: "Solo developer",
			},
			{
				title: "yanvil",
				description: "Minecraft datapack: fixed anvil prices, no more \"Too Expensive\"",
				date: "October 2026",
				duration: "Ongoing, 3 releases so far",
				role: "Solo developer",
			},
		]
	},
	fivem: {
		kicker: "A while ago, on a server far, far away (2021 to 2024)",
		notes: "Notes",
		title: "My FiveM Projects",
		context: {
			intro: {
				title: "A little bit of context",
				content: [
					"In late 2021, Before starting my journey as a web developper, i started playing around with ",
					"FiveM",
					" development.",
					"At that point in time, I had played on a server for almost a year and got interested in the development side of things, so i started learning!",
					"This allowed me to learn a lot about programing in general as it was my first experience. But i also got to work on a cool project with a great community of developers: ",
					"Qbox",

				],
				tooltip: "A multiplayer modding platform for Grand Theft Auto V",
			},
			qbox: {
				title: "Qbox & the fall of FiveM",
				content: [
					[
						"After being in the ",
						"qbcore",
						"Predecessor of Qbox, TLDR: the \"manager\" is a bad person and the developers ended up leaving the project.",
						" community for a few months, the qbox project was created by a few members of the qbcore team.",
					],
					[
						"I joined the Qbox community relatively early, around two months after it ",
						"forked",
						"Fork: copy of a project to modify it without affecting the original (and more or less \"own\" the new one)",
						" from qbcore, and actively contributed to the framework and its scripts until May 2024.",
					],
					"At some point i got to \"join\" the team and help with the development of the framework in a more direct manner, which was a great experience.",
					"Around that time, the future of FiveM became increasingly uncertain",
					", coupled with school, which made it difficult for me to stay motivated.",
					"Combined with differing opinions on the project's direction, I ultimately decided to step away from the project.",
					"I continued working on small resources for a few months, but eventually stopped altogether.",
					"I still deeply respect and appreciate the project and its team, and value the skills I acquired during that time.",
					"Big love to the team, they're genuinely great people. ",
					"Well, most of them.",
					"Wink wink Manason"
				]
			},
			footnotes: [
				[
					"This document",
					" explains the situation, but I and many others had heard rumors for years."
				]
			]
		},
		projects: {
			more: {
				title: "More resources",
				description: "Smaller scripts I released along the way.",
				noImage: "No screenshot",
			},
			features: "Features",
			title: "Projects",
			description: "Here are some of the projects I worked on during my time on FiveM!",
			cta: "Learn More",
		}
	},
};