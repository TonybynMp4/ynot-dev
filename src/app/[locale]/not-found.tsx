import { IconArrowLeft } from "@tabler/icons-react";
import { StreakColumn } from "@/components/streakColumn";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
	return (
		<main className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center overflow-hidden px-4 py-24 sm:px-8">
			<StreakColumn className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-[min(55vw,24rem)] text-foreground opacity-30 sm:right-[8%] sm:opacity-70" />
			<p className="eyebrow">Error</p>
			<h1 className="font-display text-[clamp(7rem,30vw,20rem)] leading-[0.8] font-extrabold tracking-[-0.06em]">
				4<span className="text-primary">0</span>4
			</h1>
			<p className="mt-6 max-w-md border-l-4 border-primary pl-4 text-lg">
				This page could not be found.
			</p>
			<Link href="/" className={cn(buttonVariants({ size: "lg" }), "mt-8 h-12 self-start rounded-full px-6")}>
				<IconArrowLeft /> Retour à l&apos;accueil
			</Link>
		</main>
	);
}
