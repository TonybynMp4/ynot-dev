"use client"
import { IconArrowUpRight, IconBrandGithub } from "@tabler/icons-react";

import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { flushSync } from "react-dom";

export type ProjectRow = {
	key: number;
	/** Display number, oldest project is 01. */
	number: number;
	title: string;
	description: string;
	date: string;
	duration: string;
	role: string;
	tech: readonly string[];
	teamSize: number;
	github: string;
	url?: string;
};

type Props = { projects: ProjectRow[]; tech: string[] };

type Mode = "any" | "all";

/** Reads the starting filter from `?tech=A&tech=B&mode=all`. Render inside a Suspense boundary. */
export function ProjectIndexFromUrl(props: Props) {
	const params = useSearchParams();
	const selected = params.getAll("tech").filter((item) => props.tech.includes(item));
	const mode = params.get("mode") === "all" ? "all" : "any";
	return <ProjectIndex {...props} initialSelected={selected} initialMode={mode} />;
}

export function ProjectIndex({ projects, tech, initialSelected = [], initialMode = "any" }: Props & {
	initialSelected?: string[];
	initialMode?: Mode;
}) {
	const t = useTranslations("portfolio");
	const [selected, setSelected] = useState<string[]>(initialSelected);
	const [mode, setMode] = useState<Mode>(initialMode);

	const apply = (nextSelected: string[], nextMode: Mode) => {
		const url = new URL(window.location.href);
		url.searchParams.delete("tech");
		for (const item of nextSelected) url.searchParams.append("tech", item);
		if (nextMode === "all") url.searchParams.set("mode", "all");
		else url.searchParams.delete("mode");
		window.history.replaceState(null, "", url);

		const update = () => {
			setSelected(nextSelected);
			setMode(nextMode);
		};
		if (!document.startViewTransition) {
			update();
			return;
		}
		document.startViewTransition(() => flushSync(update));
	};

	/** Toggles one tech; `null` clears the selection. */
	const toggle = (item: string | null) => {
		if (item === null) return apply([], mode);
		apply(selected.includes(item) ? selected.filter((s) => s !== item) : [...selected, item], mode);
	};

	const matches = (project: ProjectRow) => mode === "all"
		? selected.every((item) => project.tech.includes(item))
		: selected.some((item) => project.tech.includes(item));
	const visible = selected.length ? projects.filter(matches) : projects;

	return (
		<>
			<div className="sticky top-14 z-30 border-b border-foreground/80 bg-background/90 py-3 backdrop-blur-md">
				<div className="flex items-center gap-4">
					<p className="eyebrow hidden shrink-0 sm:block" aria-hidden>{t("filter.label")}</p>
					<fieldset className="-my-1 flex min-w-0 flex-1 gap-2 overflow-x-auto py-1 [scrollbar-width:none]">
						<legend className="sr-only">{t("filter.label")}</legend>
						{[null, ...tech].map((item) => {
							const active = item === null ? selected.length === 0 : selected.includes(item);
							return (
								<button
									key={item ?? "all"}
									type="button"
									aria-pressed={active}
									onClick={() => toggle(item)}
									className={cn(
										"shrink-0 rounded-full border border-foreground/25 px-3 py-1 font-mono text-xs whitespace-nowrap transition-colors hover:border-foreground",
										active && "border-foreground bg-foreground text-background",
									)}
								>
									{item ?? t("filter.all")}
								</button>
							);
						})}
					</fieldset>
					{selected.length > 1 && (
						<fieldset className="flex shrink-0 rounded-full border border-foreground/25 p-0.5 font-mono text-xs">
							<legend className="sr-only">{t("filter.mode.label")}</legend>
							{(["any", "all"] as const).map((option) => (
								<label
									key={option}
									className={cn(
										"cursor-pointer rounded-full px-2.5 py-0.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
										mode === option ? "bg-foreground text-background" : "hover:text-primary",
									)}
								>
									<input
										type="radio"
										name="tech-match-mode"
										value={option}
										checked={mode === option}
										onChange={() => apply(selected, option)}
										className="sr-only"
									/>
									{t(`filter.mode.${option}`)}
								</label>
							))}
						</fieldset>
					)}
					<p className="eyebrow shrink-0 tabular-nums" aria-live="polite">
						{t("filter.results", { count: visible.length })}
					</p>
				</div>
			</div>

			<ol>
				{visible.map((project) => (
					<li
						key={project.key}
						className="project-row hud group grid gap-x-8 px-3 sm:px-6 gap-y-4 border-b border-foreground/80 py-8 transition-colors md:grid-cols-[4rem_minmax(0,1fr)_16rem] md:py-10"
						style={{ viewTransitionName: `project-${project.key}` }}
					>
						<span className="font-mono text-sm text-muted-foreground transition-colors group-hover:text-primary md:pt-3">
							{String(project.number).padStart(2, "0")}
						</span>

						<div>
							<div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
								<h2 className="font-display text-4xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl">
									{project.title}
								</h2>
								<span className={cn(
									"rounded-full px-2.5 py-0.5 font-mono text-[0.7rem] uppercase",
									project.teamSize === 1 ? "bg-primary text-primary-foreground" : "border border-foreground/30",
								)}>
									{project.teamSize === 1 ? t("projectInfo.teamSizes.solo") : t("projectInfo.teamSizes.group")}
								</span>
							</div>
							<p className="mt-2 text-lg text-muted-foreground">{project.description}</p>
							<ul className="mt-4 flex flex-wrap gap-1.5">
								{project.tech.map((item) => (
									<li key={item}>
										<button
											type="button"
											onClick={() => toggle(item)}
											aria-pressed={selected.includes(item)}
											className={cn(
												"rounded-sm bg-secondary px-2 py-0.5 font-mono text-xs transition-colors hover:bg-foreground hover:text-background",
												selected.includes(item) && "bg-primary text-primary-foreground",
											)}
										>
											{item}
										</button>
									</li>
								))}
							</ul>
						</div>

						<div className="flex flex-col justify-between gap-6">
							<dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
								<dt className="eyebrow pt-0.5">{t("projectInfo.date")}</dt>
								<dd>{project.date}</dd>
								<dt className="eyebrow pt-0.5">{t("projectInfo.duration")}</dt>
								<dd>{project.duration}</dd>
								<dt className="eyebrow pt-0.5">{t("projectInfo.role")}</dt>
								<dd>{project.role}</dd>
							</dl>
							<div className="flex flex-wrap gap-2">
								<a
									href={project.github}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-2 rounded-full border border-foreground/80 px-3 py-1.5 text-sm transition-colors hover:bg-foreground hover:text-background"
								>
									<IconBrandGithub className="size-4" />
									{t("projectInfo.source")}
									<span className="sr-only"> ({project.title})</span>
								</a>
								{project.url && (
									<a
										href={project.url}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-sm text-primary-foreground transition-opacity hover:opacity-85"
									>
										{t("projectInfo.readMore")}
										<IconArrowUpRight className="size-4" />
										<span className="sr-only"> ({project.title})</span>
									</a>
								)}
							</div>
						</div>
					</li>
				))}
			</ol>
		</>
	)
}
