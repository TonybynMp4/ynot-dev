import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

const cards = [
	{scope: 'portfolio', href: '/projects'},
	{scope: 'fivem', href: '/fivem'}
] as const

export default async function Home() {
	const t = await getTranslations("home")

	return (
		<main className="min-h-[80vh] mx-auto py-16 flex flex-col items-center justify-center gap-16 bg-gradient-to-br to-60% from-[#EF935A] to-[#15162c] ">
			<section className="text-center mx-4 lg:mx-0 text-white">
				<h1 className="font-bold mb-4" id="Ynot">
					Ynot
				</h1>
				<h2 className="text-2xl font-bold mb-4">{t("title")}</h2>
				<p className="text-sm sm:text-lg mb-8 max-w-2xl">
					{t("subtitle.text.0")}
					(<TooltipProvider>
						<Tooltip>
							<TooltipTrigger>
								<Link href="/fivem" className="underline italic text-primary/80">{t("subtitle.text.1")}</Link>
							</TooltipTrigger>
							<TooltipContent>
								{t("subtitle.tooltip")}
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>) {t("subtitle.text.2")}
					<br />
					&ldquo;{t("subtitle.text.3")}&rdquo;
				</p>
				<Link href="/projects" className={buttonVariants()}>
					{t("cta")}
				</Link>
			</section>

			<section className="w-[min(48rem,calc(100%-2rem))] bg-background/80 rounded-xl p-2 lg:p-4">
				<h2 className="text-2xl font-semibold mb-4">{t("cards.title")}</h2>
				<div className="flex flex-col space-y-8 md:flex-row md:space-x-8 md:space-y-0">
					{
						cards.map(({scope, href}, key) => (
							<Card key={key} className="flex-1">
								<CardHeader>
									<CardTitle>{t(`cards.${scope}.title`)}</CardTitle>
									<CardDescription>{t(`cards.${scope}.description`)}</CardDescription>
								</CardHeader>
								<CardFooter>
									<Link href={href} className={buttonVariants({ variant: "outline" })}>
										{t(`cards.${scope}.cta`)}
									</Link>
								</CardFooter>
							</Card>
						))
					}
				</div>
			</section>
		</main>
	)
}