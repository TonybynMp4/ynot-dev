import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import { OnRepeat } from "@/components/onRepeat";
import { StreakColumn } from "@/components/streakColumn";
import { buttonVariants } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { onRepeat } from "@/data/music";
import { fivemProjects, webProjects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";

const doors = [
	{ scope: "portfolio", href: "/projects", count: webProjects.length },
	{ scope: "fivem", href: "/fivem", count: fivemProjects.length },
] as const

function Letters({ word }: { word: string }) {
	return Array.from(word).map((letter, i) => (
		<span key={i} style={{ "--i": i } as CSSProperties}>{letter}</span>
	))
}

export default async function Home() {
	const t = await getTranslations("home")

	return (
		<main className="flex-1">
			<section className="relative isolate mx-auto max-w-7xl overflow-clip px-4 pt-12 pb-16 sm:px-8 sm:pt-20">
				{/* Decorative streak column behind the wordmark. */}
				<StreakColumn className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-[min(55vw,22rem)] text-foreground opacity-15 sm:right-[4%] xl:opacity-90" />
				<p className="eyebrow rise flex items-center gap-3">
					<span className="inline-block size-2 rounded-full bg-primary" />
					{t("kicker")}
				</p>
				<h1
					className="wordmark rise mt-4 font-display text-[clamp(6rem,30vw,24rem)] font-extrabold tracking-[-0.05em]"
					style={{ "--d": 1 } as CSSProperties}
					aria-label="Ynot"
				>
					<span data-main aria-hidden><Letters word="Ynot" /></span>
					<span data-alt aria-hidden><Letters word="Tony" /></span>
				</h1>

				<div className="mt-8 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
					<div className="rise max-w-2xl" style={{ "--d": 2 } as CSSProperties}>
						<h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{t("title")}</h2>
						<p className="mt-4 text-lg text-muted-foreground sm:text-xl">
							{t("subtitle.text.0")}
							(<TooltipProvider>
								<Tooltip>
									<TooltipTrigger render={<Link href="/fivem" className="link italic" />}>
										{t("subtitle.text.1")}
									</TooltipTrigger>
									<TooltipContent>
										{t("subtitle.tooltip")}
									</TooltipContent>
								</Tooltip>
							</TooltipProvider>){t("subtitle.text.2")}
						</p>
						<p className="mt-2 font-mono text-sm text-muted-foreground">
							&ldquo;{t("subtitle.text.3")}&rdquo;
						</p>
					</div>
					<Link
						href="/projects"
						className={cn(buttonVariants({ size: "lg" }), "rise group h-14 gap-3 rounded-full px-8 text-base")}
						style={{ "--d": 3 } as CSSProperties}
					>
						{t("cta")}
						<IconArrowRight className="transition-transform group-hover:translate-x-1" />
					</Link>
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-4 pt-20 sm:px-8">
				<h2 className="eyebrow reveal mb-6">{t("cards.title")}</h2>
				<div className="grid border-t border-foreground/80 md:grid-cols-2">
					{doors.map(({ scope, href, count }, i) => (
						<Link
							key={scope}
							href={href}
							className={cn(
								"reveal hud group flex min-h-80 flex-col justify-between gap-10 overflow-hidden border-b border-foreground/80 p-6 transition-colors duration-300 hover:bg-foreground hover:text-background sm:p-10",
								i === 0 && "md:border-r",
							)}
						>
							<div className="flex items-start justify-between">
								<span className="font-mono text-sm">{String(i + 1).padStart(2, "0")}</span>
								<span className="rounded-full border border-current px-3 py-1 font-mono text-xs">
									{t("cards.count", { count })}
								</span>
							</div>
							<div>
								<h3 className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
									{t(`cards.${scope}.title`)}
								</h3>
								<p className="mt-3 max-w-md text-muted-foreground transition-colors group-hover:text-background/70">
									{t(`cards.${scope}.description`)}
								</p>
								<span className="mt-6 inline-flex items-center gap-2 font-medium text-primary group-hover:text-signal">
									{t(`cards.${scope}.cta`)}
									<IconArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
								</span>
							</div>
						</Link>
					))}
				</div>
			</section>

			<section className="mx-auto max-w-7xl px-4 pt-24 pb-8 sm:px-8">
				<div className="reveal mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-foreground/80 pb-6">
					<h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-7xl">{t("onRepeat.title")}</h2>
					<p className="max-w-sm text-muted-foreground">{t("onRepeat.subtitle")}</p>
				</div>
				<OnRepeat albums={onRepeat} />
			</section>
		</main>
	)
}
