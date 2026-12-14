import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/i18n/navigation";
import { CalendarIcon, ClockIcon, UserCircleIcon } from "lucide-react";
import { GithubIcon } from "@/components/brandIcons";
import { getTranslations } from "next-intl/server";

type Project = {
	title: string,
	description: string,
	tech: string[],
	date: string,
	duration: string,
	teamSize: number,
	role: string,
	github: string,
	url?: string,
}

export default async function PortfolioPage() {
	const t = await getTranslations("portfolio")

	const projects: Project[] = [
		{
			title: t('projects.7.title'),
			description: t('projects.7.description'),
			date: t('projects.7.date'),
			duration: t('projects.7.duration'),
			role: t('projects.7.role'),
			tech: ["Express.js", "Vue", "TypeScript", "Netlify", "MySQL"],
			teamSize: 4,
			github: "https://github.com/TonybynMp4/yflop"
		},
		{
			title: t('projects.6.title'),
			description: t('projects.6.description'),
			date: t('projects.6.date'),
			duration: t('projects.6.duration'),
			role: t('projects.6.role'),
			tech: ["Express.js", "Vue", "TypeScript", "Netlify", "MySQL"],
			teamSize: 4,
			github: "https://github.com/TonybynMp4/InstaFlop",
			url: "https://instaflop.y-not.dev/"
		},
		{
			title: t('projects.5.title'),
			description: t('projects.5.description'),
			date: t('projects.5.date'),
			duration: t('projects.5.duration'),
			role: t('projects.5.role'),
			tech: ["Next.js", "React", "Tailwind CSS", "Netlify", "TypeScript"],
			teamSize: 1,
			github: "https://github.com/TonybynMp4/ynot-dev",
			url: "https://y-not.dev/"
		},
		{
			title: t('projects.4.title'),
			description: t('projects.4.description'),
			date: t('projects.4.date'),
			duration: t('projects.4.duration'),
			role: t('projects.4.role'),
			tech: ["PHP", "Symfony"],
			teamSize: 4,
			github: "https://github.com/TonybynMp4/VaultPay"
		},
		{
			title: t('projects.3.title'),
			description: t('projects.3.description'),
			date: t('projects.3.date'),
			duration: t('projects.3.duration'),
			role: t('projects.3.role'),
			tech: ["PHP", "Alpine JS", "MySQL", "Markdown"],
			teamSize: 1,
			github: "https://github.com/TonybynMp4/EfreiNews"
		},
		{
			title: t('projects.2.title'),
			description: t('projects.2.description'),
			date: t('projects.2.date'),
			duration: t('projects.2.duration'),
			role: t('projects.2.role'),
			tech: ["Java"],
			teamSize: 1,
			github: "https://github.com/TonybynMp4/Java-RPG-Game"
		},
		{
			title: t('projects.1.title'),
			description: t('projects.1.description'),
			date: t('projects.1.date'),
			duration: t('projects.1.duration'),
			role: t('projects.1.role'),
			tech: ["PHP", "Mysql", "JavaScript", "HTML", "CSS"],
			teamSize: 1,
			github: "https://github.com/TonybynMp4/PixelParts"
		},
		{
			title: t('projects.0.title'),
			description: t('projects.0.description'),
			date: t('projects.0.date'),
			duration: t('projects.0.duration'),
			role: t('projects.0.role'),
			tech: ["HTML", "CSS"],
			teamSize: 3,
			github: "https://github.com/TonybynMp4/LesDunes"
		},
	]

	return (
		<main className="min-h-[80vh] mx-auto max-w-[80%] flex flex-col items-center justify-center py-8">
			<h1 className="text-4xl font-bold mb-6">{t("title")}</h1>
			<p className="text-sm sm:text-lg mb-8 max-w-2xl">
				{t("description")}
			</p>
			<section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{projects.map((project, index) => (
					<Card key={index} className="flex flex-col justify-between">
						<CardHeader className="pb-2">
							<CardTitle className="flex items-center justify-between text-lg">
								{project.title}
								<Badge variant={project.teamSize === 1 ? "default" : "secondary"}>
									{project.teamSize === 1 ? t("projectInfo.teamSizes.solo") : t("projectInfo.teamSizes.group")}
								</Badge>
							</CardTitle>
							<CardDescription className="flex items-center gap-2 text-sm">
								<CalendarIcon className="h-4 w-4" />
								{project.date}
							</CardDescription>
						</CardHeader>
						<CardContent className="flex flex-col gap-2">
							<p className="text-muted-foreground text-sm">{project.description}</p>
							<div className="flex items-center gap-2 text-sm">
								<span><ClockIcon /></span>{project.duration}
							</div>
							<div className="flex items-center gap-2 text-sm">
								<span><UserCircleIcon /></span>{project.role}
							</div>
							<div className="flex flex-wrap gap-2">
								{project.tech.map((tech, techIndex) => (
									<Badge key={techIndex} variant="secondary" className="rounded-full text-xs">
										{tech}
									</Badge>
								))}
							</div>
						</CardContent>
						<CardFooter className="flex justify-between">
							<Link href={project.github} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hover:text-primary hover:border-primary")}>
								<GithubIcon className="h-4 w-4 mr-2" />
								GitHub
							</Link>
							{project.url && (
								<Link href={project.url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "secondary", size: "sm" })}>
									{t("projectInfo.readMore")}
								</Link>
							)}
						</CardFooter>
					</Card>
				))}
			</section>
		</main >
	)
}
