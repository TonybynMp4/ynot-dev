import LocaleContainer from "./localeContainer";
import { ThemeSelector } from "./themeSelector"
import { LocaleSelector } from "./localeSelector"
import HeaderLink from "./headerLink";
import { Link } from "@/i18n/navigation";

const links = [
	{ localeKey: "home", path: "/" },
	{ localeKey: "projects", path: "/projects" },
	{ localeKey: "fivem", path: "/fivem" },
] as const;

export async function Header() {
	return (
		<header className="sticky top-0 z-40 border-b border-foreground/80 bg-background/85 backdrop-blur-md">
			<div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
				<Link href="/" className="hidden font-display text-xl font-extrabold tracking-tight sm:block">
					Ynot<span className="text-primary">.</span>
				</Link>
				<nav className="flex items-center gap-4 sm:gap-8">
					<LocaleContainer>
						{links.map(({ localeKey, path }, index) => (
							<HeaderLink key={path} localeKey={localeKey} path={path} index={index + 1} />
						))}
					</LocaleContainer>
				</nav>
				<div className="flex items-center gap-2">
					<LocaleContainer>
						<ThemeSelector />
						<LocaleSelector />
					</LocaleContainer>
				</div>
			</div>
		</header>
	)
}
