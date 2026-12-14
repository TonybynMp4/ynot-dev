import { ProjectIndex, ProjectIndexFromUrl, type ProjectRow } from "@/components/projectIndex";
import { Suspense } from "react";
import { allTech, webProjects } from "@/data/projects";
import { getTranslations } from "next-intl/server";

export default async function PortfolioPage() {
	const t = await getTranslations("portfolio")

	const projects: ProjectRow[] = webProjects.map((project, index) => ({
		...project,
		number: webProjects.length - index,
		title: t(`projects.${project.key}.title`),
		description: t(`projects.${project.key}.description`),
		date: t(`projects.${project.key}.date`),
		duration: t(`projects.${project.key}.duration`),
		role: t(`projects.${project.key}.role`),
	}))

	return (
		<main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-8">
			<header className="grid gap-6 py-16 sm:py-24 md:grid-cols-[1fr_auto] md:items-end">
				<div>
					<p className="eyebrow rise">{t("filter.results", { count: projects.length })}</p>
					<h1 className="rise mt-3 font-display text-6xl font-extrabold tracking-[-0.04em] sm:text-8xl lg:text-9xl" style={{ "--d": 1 } as React.CSSProperties}>
						{t("title")}
					</h1>
				</div>
				<p className="rise max-w-sm text-lg text-muted-foreground md:text-right" style={{ "--d": 2 } as React.CSSProperties}>
					{t("description")}
				</p>
			</header>
			<Suspense fallback={<ProjectIndex projects={projects} tech={allTech} />}>
				<ProjectIndexFromUrl projects={projects} tech={allTech} />
			</Suspense>
		</main>
	)
}
