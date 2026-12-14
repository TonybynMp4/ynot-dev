import { IconArrowUpRight } from "@tabler/icons-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { fivemProjects, moreFivemProjects } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import type { CSSProperties, ReactNode } from "react";

/** A dotted-underlined term that explains itself in a tooltip. */
function Term({ children, tip }: { children: ReactNode; tip: ReactNode }) {
	return (
		<Tooltip>
			<TooltipTrigger className="underline decoration-dotted decoration-primary underline-offset-4">
				{children}
			</TooltipTrigger>
			<TooltipContent className="max-w-xs">{tip}</TooltipContent>
		</Tooltip>
	)
}

function Note({ n }: { n: number }) {
	return (
		<sup>
			<a href={`#footnote-${n}`} id={`ref-${n}`} className="link px-0.5 font-mono text-xs">{n}</a>
		</sup>
	)
}

function SectionLabel({ index, children }: { index: number; children: ReactNode }) {
	return (
		<h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:sticky lg:top-24">
			<span className="eyebrow mb-2 block">{String(index).padStart(2, "0")}</span>
			{children}
		</h2>
	)
}

export default async function FiveMPage() {
	const t = await getTranslations("fivem")

	return (
		<main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-8">
			<TooltipProvider>
				<header className="border-b border-foreground/80 py-16 sm:py-24">
					<p className="eyebrow rise flex items-center gap-3">
						<span className="inline-block size-2 rounded-full bg-primary" />
						{t("kicker")}
					</p>
					<h1 className="rise mt-3 max-w-5xl font-display text-6xl font-extrabold tracking-[-0.04em] sm:text-8xl lg:text-9xl" style={{ "--d": 1 } as CSSProperties}>
						{t("title")}
					</h1>
				</header>

				<section className="grid gap-8 border-b border-foreground/80 py-16 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
					<div><SectionLabel index={1}>{t("context.intro.title")}</SectionLabel></div>
					<div className="max-w-3xl space-y-6 text-lg leading-relaxed sm:text-xl">
						<p className="reveal">
							{t("context.intro.content.0")}
							<Tooltip>
								<TooltipTrigger render={<Link href="https://fivem.net/" target="_blank" rel="noopener noreferrer" className="link" />}>
									{t("context.intro.content.1")}
								</TooltipTrigger>
								<TooltipContent>{t("context.intro.tooltip")}</TooltipContent>
							</Tooltip>
							{t("context.intro.content.2")}
						</p>
						<p className="reveal">{t("context.intro.content.3")}</p>
						<p className="reveal">
							{t("context.intro.content.4")}
							<a className="link" href="https://qbox-project.github.io/" target="_blank" rel="noopener noreferrer">{t("context.intro.content.5")}</a>.
						</p>

						<Accordion className="reveal mt-10 rounded-lg border border-foreground/80 bg-card">
							<AccordionItem value="qbox">
								<AccordionTrigger className="items-center px-5 py-5 hover:no-underline sm:px-8">
									<h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
										{t("context.qbox.title")}
									</h3>
								</AccordionTrigger>
								<AccordionContent className="space-y-5 px-5 pb-8 text-base leading-relaxed sm:px-8 sm:text-lg">
									<p>
										{t("context.qbox.content.0.0")}
										<Term tip={t("context.qbox.content.0.2")}>{t("context.qbox.content.0.1")}</Term>
										<Note n={1} />
										{t("context.qbox.content.0.3")}
									</p>
									<p>
										{t("context.qbox.content.1.0")}
										<Term tip={t("context.qbox.content.1.2")}>{t("context.qbox.content.1.1")}</Term>
										{t("context.qbox.content.1.3")}
									</p>
									<p>{t("context.qbox.content.2")}</p>
									<p>
										{t("context.qbox.content.3")}<Note n={2} />{t("context.qbox.content.4")}{" "}
										{t("context.qbox.content.5")}
									</p>
									<p>{t("context.qbox.content.6")}</p>
									<p>{t("context.qbox.content.7")}</p>
									<p>
										{t("context.qbox.content.8")}
										<Term tip={t("context.qbox.content.10")}>{t("context.qbox.content.9")}</Term>
									</p>

									<div className="border-t border-dashed border-foreground/30 pt-5">
										<h4 className="eyebrow mb-3">{t("notes")}</h4>
										<ol className="space-y-2 font-mono text-sm text-muted-foreground">
											<li id="footnote-1" className="flex gap-3 target:text-foreground">
												<a href="#ref-1" className="link no-underline!">1</a>
												<span>{t("context.qbox.content.0.2")}</span>
											</li>
											<li id="footnote-2" className="flex gap-3 target:text-foreground">
												<a href="#ref-2" className="link no-underline!">2</a>
												<span>
													<a href="https://fivem.team/" target="_blank" rel="noopener noreferrer" className="link">{t("context.footnotes.0.0")}</a>
													{t("context.footnotes.0.1")}
												</span>
											</li>
										</ol>
									</div>
								</AccordionContent>
							</AccordionItem>
						</Accordion>
					</div>
				</section>

				<section className="grid gap-8 py-16 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
					<div>
						<SectionLabel index={2}>{t("projects.title")}</SectionLabel>
						<p className="mt-4 text-muted-foreground">{t("projects.description")}</p>
					</div>
					<div className="space-y-16">
						{fivemProjects.map((project, index) => (
							<article key={project.title} className="reveal group grid gap-6 md:grid-cols-2 md:gap-10">
								<div
									className={cn(
										"self-start overflow-hidden rounded-lg border border-foreground/80 bg-secondary",
										index % 2 === 1 && "md:order-last",
									)}
								>
									<img
										src={project.image}
										alt=""
										loading="lazy"
										className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
									/>
								</div>
								<div className="flex flex-col">
									<span className="font-mono text-sm text-muted-foreground">
										{String(index + 1).padStart(2, "0")} / {String(fivemProjects.length).padStart(2, "0")}
									</span>
									<h3 className="mt-1 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{project.title}</h3>
									<p className="mt-3 whitespace-pre-line text-muted-foreground">{project.description}</p>
									<h4 className="eyebrow mt-5 mb-2">{t("projects.features")}</h4>
									<ul className="flex flex-wrap gap-1.5">
										{project.features.map((feature) => (
											<li key={feature} className="rounded-sm bg-secondary px-2 py-0.5 font-mono text-xs">{feature}</li>
										))}
									</ul>
									<a
										href={project.link}
										target="_blank"
										rel="noopener noreferrer"
										className="mt-6 inline-flex items-center gap-1 self-start rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
									>
										{t("projects.cta")}
										<span className="sr-only"> ({project.title})</span>
										<IconArrowUpRight className="size-4" />
									</a>
								</div>
							</article>
						))}
					</div>
				</section>

				<section className="grid gap-8 border-t border-foreground/80 py-16 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
					<div>
						<SectionLabel index={3}>{t("projects.more.title")}</SectionLabel>
						<p className="mt-4 text-muted-foreground">{t("projects.more.description")}</p>
					</div>
					<ul className="grid gap-6 sm:grid-cols-2">
						{moreFivemProjects.map((project) => (
							<li key={project.title} className="reveal">
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									className="hud group flex h-full flex-col overflow-hidden rounded-lg border border-foreground/80 bg-card transition-colors hover:border-primary"
								>
									<div className="aspect-video overflow-hidden border-b border-foreground/80 bg-secondary">
										{project.image ? (
											<img
												src={project.image}
												alt=""
												loading="lazy"
												className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
											/>
										) : (
											<div className="flex size-full flex-col items-center justify-center gap-1">
												<span className="font-display text-3xl font-extrabold tracking-tight text-outline text-muted-foreground">{project.title}</span>
												<span className="eyebrow">{t("projects.more.noImage")}</span>
											</div>
										)}
									</div>
									<div className="flex flex-1 flex-col gap-2 p-5">
										<h3 className="flex items-center justify-between gap-2 font-display text-2xl font-bold tracking-tight">
											{project.title}
											<IconArrowUpRight className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
										</h3>
										<p className="text-sm text-muted-foreground">{project.description}</p>
									</div>
								</a>
							</li>
						))}
					</ul>
				</section>
			</TooltipProvider>
		</main>
	)
}
