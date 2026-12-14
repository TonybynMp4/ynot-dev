export default {
	header: {
		nav: {
			home: "Accueil",
			projects: "Portfolio",
			fivem: "FiveM",
		},
		theme: {
			light: "Clair",
			dark: "Sombre",
			system: "Système",
			sr_toggle: "Changer de thème"
		},
		locale: {
			sr_toggle: "Choisir la langue"
		},
	},
	footer: {
		top: "Retour en haut",
		madeBy: "Conçu et développé par Ynot.",
		copyright: "Tous droits réservés."
	},
	home: {
		kicker: "Développeur full-stack, étudiant",
		title: "Bienvenue sur mon portfolio!",
		subtitle: {
			text: [
				"Je suis un étudiant en Développement full-stack et ",
				"autrefois",
				" Développeur FiveM.",
				"I build stuff.. I guess."
			],
			tooltip: "Je l'étais jusqu'à peu près Mai 2024. Cliquez pour en savoir plus!"
		},
		cta: "Voir mes projets",
		cards: {
			count: "{count, plural, one {# projet} other {# projets}}",
			title: "Explorez mon travail",
			portfolio: {
				title: "Portfolio",
				description: "Découvrez mes derniers projets et apprenez-en davantage sur ce que je peux faire.",
				cta: "En savoir plus"
			},
			fivem: {
				title: "Projets FiveM",
				description: "Explorez mon travail sur la plateforme FiveM et apprenez-en davantage sur mes projets.",
				cta: "En savoir plus"
			},
		},
		onRepeat: {
			title: "En boucle",
			subtitle: "Une sélection de mes musiques préférées. Cliquez sur lecture pour écouter.",
			listen: "Écouter",
			play: "Écouter {album}",
			stop: "Arrêter",
			nowPlaying: "En lecture",
			open: "YouTube Music",
			player: "{album}, lecteur YouTube",
			prev: "Album précédent",
			next: "Album suivant",
			pauseAuto: "Mettre en pause le défilement",
			resumeAuto: "Reprendre le défilement",
			takes: {
				sundowning: "C'est de là que viennent les traits en haut de cette page.",
				tomb: "Plus lourd, plus sombre, et toujours magnifique.",
				eden: "Celui qui a fait parler d'eux partout.",
				iliaiite: "Des riffs énormes, une brume shoegaze, zéro remplissage.",
				asty: "Leur dernier album, et il tape tout aussi fort.",
				heroine: "Sombre, cinématique, impossible de ne pas le relancer.",
				dreaming: "Le carburant parfait pour coder tard le soir.",
				trauma: "Des refrains qui restent en tête pendant des jours.",
				livingThings: "Celui qu'on met encore à fond toutes ces années plus tard.",
				truthDecay: "De l'énergie pure quand il faut avancer.",
				mirrorPark: "En croisière dans Los Santos à 2h du matin.",
			},
		},
	},
	portfolio: {
		filter: {
			mode: {
				label: "Correspondance",
				any: "Au moins une",
				all: "Toutes",
			},
			label: "Filtrer par techno",
			all: "Tout",
			results: "{count, plural, =0 {Aucun projet} one {# projet} other {# projets}}",
		},
		title: "Mes projets",
		description: "Projets scolaires, projets personnels.. Mais surtout des projets scolaires..",
		projectInfo: {
			source: "Source",
			date: "Date",
			duration: "Durée",
			role: "Mon rôle",
			teamSizes: {
				solo: "Solo",
				group: "Groupe"
			},
			readMore: "Voir en action"
		},
		projects: [
			{
				title: "Les Dunes",
				description: "Site vitrine pour un restaurant",
				date: "Mars 2024",
				duration: "5 heures",
				role: "Développeur front-end"
			},
			{
				title: "PixelParts",
				description: "Site e-commerce de composants informatiques",
				date: "Octobre 2024",
				duration: "40 heures",
				role: "Développeur full-stack",
			},
			{
				title: "Java RPG Game",
				description: "Jeu de rôle textuel en Java",
				date: "Mai 2024",
				duration: "10 heures",
				role: "Développeur",
			},
			{
				title: "EfreiNews",
				description: "Blog d'actualités de l'école",
				date: "Decembre 2024",
				duration: "15 heures",
				role: "Développeur full-stack",
			},
			{
				title: "VaultPay",
				description: "Banque en ligne fictive",
				date: "Janvier 2025",
				duration: "1 semaine",
				role: "Chef de projet, Développeur full-stack, Designer",
			},
			{
				title: "Portfolio",
				description: "Bah.. ce site en fait!",
				date: "Fevrier 2025",
				duration: "Quelques jours",
				role: "Développeur full-stack, Designer, Chef de projet..",
			},
			{
				title: "Instaflop",
				description: "Réseau social / clone d'Instagram",
				date: "Fevrier 2025",
				duration: "(étalé sur) 2 mois",
				role: "Chef de projet, Développeur full-stack",
			},
			{
				title: "YFlop",
				description: "clone de X.com",
				date: "Avril 2025",
				duration: "2 jours",
				role: "Chef de projet, Développeur full-stack",
			},
			{
				title: "BreakoutGame",
				description: "Un casse-briques dans le navigateur, construit sur le DOM",
				date: "Septembre 2025",
				duration: "2 jours",
				role: "Développeur solo",
			},
			{
				title: "netflop",
				description: "Catalogue façon Netflix sur l'API TMDB, avec trois thèmes",
				date: "Septembre 2025",
				duration: "3 jours",
				role: "Développeur solo",
			},
			{
				title: "yAdventures",
				description: "Datapack Minecraft : les boss donnent des cœurs en plus, et les feux de camp vous soignent",
				date: "Septembre 2026",
				duration: "En cours",
				role: "Développeur solo",
			},
			{
				title: "yAdventures Bosses",
				description: "Datapack et resource pack Minecraft qui ajoutent trois boss",
				date: "Septembre 2026",
				duration: "En cours",
				role: "Développeur solo",
			},
			{
				title: "yMusic",
				description: "Lecteur YouTube Music pour ordinateur",
				date: "Septembre 2026",
				duration: "En cours, 5 versions publiées",
				role: "Développeur solo",
			},
			{
				title: "yanvil",
				description: "Datapack Minecraft : prix fixes à l'enclume, fini le \"Trop cher\"",
				date: "Octobre 2026",
				duration: "En cours, 3 versions publiées",
				role: "Développeur solo",
			},
		]
	},
	fivem: {
		kicker: "Il y a quelque temps, sur un serveur lointain, très lointain (2021 à 2024)",
		notes: "Notes",
		title: "Mes projets FiveM",
		context: {
			intro: {
				title: "Un peu de contexte",
				content: [
					"En fin 2021, Avant de commencer mon parcours en tant que développeur web, j'ai commencé avec le développement sur ",
					"FiveM",
					".",
					"À ce moment-là, j'avais joué sur un serveur pendant presque un an et était devenu intéressé a la partie développement, alors j'ai commencé à apprendre!",
					"Cela m'a permis d'apprendre beaucoup sur la programmation en général car c'était ma première expérience. Mais j'ai aussi pu travailler sur un projet cool avec une super communauté de développeurs: ",
					"Qbox",
				],
				tooltip: "Une plateforme multijoueur pour Grand Theft Auto V",
			},
			qbox: {
				title: "Qbox & la descente aux enfers de FiveM",
				content: [
					[
						"Après avoir été dans la communauté de ",
						"qbcore",
						"Predecesseur de Qbox. En bref: le \"manager\" est une mauvaise personne et les développeurs ont fini par quitter le projet.",
						" pendant quelques mois, le projet qbox a été créé par quelques membres de l'équipe qbcore.",
					],
					[
						"J'ai rejoint la communauté Qbox relativement tôt, environ deux mois après son ",
						"fork",
						"Fork: copie d'un projet pour le modifier sans affecter l'original (et plus ou moins se \"l'approprier\")",
						" de qbcore, et j'ai activement contribué au framework et à ses scripts jusqu'en mai 2024.",
					],
					"Au bout d'un moment, j'ai pu \"rejoindre\" l'équipe et aider au développement du framework plus directement, ce qui a été une super expérience.",
					"Autour de cette période, l'avenir de FiveM devenait de plus en plus incertain",
					", ce qui, combiné à mon entrée à l'EFREI, a rendu difficile pour moi de rester motivé au sein du projet.",
					"Tout cela combiné à des opinions divergentes sur la direction du projet, j'ai finalement décidé de me retirer du projet.",
					"J'ai continué à travailler sur de petits scripts pendant quelques mois, mais j'ai fini par arrêter complètement.",
					"J'ai toujours énormément de respect et d'appréciation pour le projet et son équipe, et je valorise beaucoup les compétences que j'ai acquises pendant ce temps.",
					"Plein d'amour pour l'équipe, ce sont vraiment des gens géniaux. ",
					"Enfin, la plupart.",
					"Wink wink Manason"
				]
			},
			footnotes: [
				[
					"Ce document",
					" explique la situation, mais moi et beaucoup d'autres avions entendu des rumeurs depuis des années."
				]
			]
		},
		projects: {
			more: {
				title: "Autres ressources",
				description: "Des scripts plus petits publiés en chemin.",
				noImage: "Pas de capture",
			},
			features: "Fonctionnalités",
			title: "Projets",
			description: "Voici quelques-uns des projets sur lesquels j'ai travaillé pendant mon temps sur FiveM!",
			cta: "En savoir plus",
		}
	},
};
