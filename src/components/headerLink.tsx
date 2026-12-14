"use client"

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

export default function HeaderLink({
	localeKey,
	path,
	index,
}: {
	localeKey: "home" | "projects" | "fivem";
	path: string;
	index: number;
}) {
	const pathname = usePathname();
	const t = useTranslations("header.nav");
	const isActive = pathname === path;

	return (
		<Link
			href={path}
			aria-current={isActive ? "page" : undefined}
			className={cn(
				"group relative flex items-baseline gap-1.5 py-1 text-sm font-medium transition-colors hover:text-primary",
				isActive && "text-primary",
			)}
		>
			<span className="font-mono text-[0.65rem] text-muted-foreground group-hover:text-primary">
				{String(index).padStart(2, "0")}
			</span>
			{t(localeKey)}
			<span
				aria-hidden
				className={cn(
					"absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-current transition-transform duration-300 group-hover:scale-x-100",
					isActive && "scale-x-100 dark:bg-signal dark:shadow-[0_0_8px_1px_var(--signal),0_0_2px_var(--signal)]",
				)}
			/>
		</Link>
	)
}
