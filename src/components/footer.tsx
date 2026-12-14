import { IconArrowUp, IconBrandGithub, IconBrandLinkedin, IconBrandX } from "@tabler/icons-react";
import { getTranslations } from "next-intl/server";

const socials = [
	{ label: "GitHub", href: "https://github.com/TonybynMp4", Icon: IconBrandGithub },
	{ label: "LinkedIn", href: "https://linkedin.com/in/antonyBouyon", Icon: IconBrandLinkedin },
	{ label: "X", href: "https://x.com/Ynaugt", Icon: IconBrandX },
] as const;

export async function Footer() {
	const t = await getTranslations("footer")

	return (
		// `dark` scopes the night palette here, so the footer stays dark in both themes.
		<footer className="dark mt-24 border-t border-foreground/80 bg-card text-foreground">
			<div className="mx-auto max-w-7xl px-4 pt-10 sm:px-8">
				<div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
					<ul className="flex flex-wrap gap-3">
						{socials.map(({ label, href, Icon }) => (
							<li key={label}>
								<a
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									className="flex items-center gap-2 rounded-full border border-foreground/25 px-4 py-2 text-sm transition-colors hover:border-signal hover:bg-signal hover:text-signal-foreground"
								>
									<Icon className="size-4" />
									{label}
								</a>
							</li>
						))}
					</ul>
					<a href="#top" className="eyebrow flex items-center gap-2 hover:text-primary!">
						<IconArrowUp className="size-4" />
						{t("top")}
					</a>
				</div>
				<div className="mt-10 flex flex-col gap-1 border-t border-border py-6 font-mono text-xs text-muted-foreground sm:flex-row sm:justify-between">
					<p>&copy; {new Date().getFullYear()} Ynot. {t("copyright")}</p>
					<p>{t("madeBy")}</p>
				</div>
			</div>
		</footer>
	)
}
