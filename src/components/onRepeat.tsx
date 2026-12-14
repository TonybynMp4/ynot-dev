"use client"
import {
	IconArrowLeft,
	IconArrowRight,
	IconBrandYoutube,
	IconPlayerPause,
	IconPlayerPlay,
	IconPlayerPlayFilled,
	IconPlayerStopFilled,
} from "@tabler/icons-react";

import type { Album } from "@/data/music";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

const AUTO_INTERVAL_MS = 5000;

/**
 * Horizontal album carousel with autoscroll and click-to-play.
 * Autoscroll pauses on hover, keyboard focus, manual pause, when scrolled out of view,
 * when reduced motion is preferred, or while an album is playing.
 * Nothing loads from YouTube until a play button is pressed (privacy-enhanced mode).
 */
export function OnRepeat({ albums }: { albums: readonly Album[] }) {
	const t = useTranslations("home.onRepeat");
	const sectionRef = useRef<HTMLDivElement>(null);
	const trackRef = useRef<HTMLUListElement>(null);
	const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
	const scrollRaf = useRef<number | null>(null);

	const [playing, setPlaying] = useState<{ id: Album["id"]; videoId: string } | null>(null);
	const lastTrackRef = useRef<Partial<Record<Album["id"], string>>>({});
	const [active, setActive] = useState(0);
	const [progressKey, setProgressKey] = useState(0);
	const [paused, setPaused] = useState(false);
	const [hovered, setHovered] = useState(false);
	const [held, setHeld] = useState(false);
	const [inView, setInView] = useState(false);
	const [reducedMotion, setReducedMotion] = useState(false);

	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => setReducedMotion(mq.matches);
		sync();
		mq.addEventListener("change", sync);
		return () => mq.removeEventListener("change", sync);
	}, []);

	useEffect(() => {
		const el = sectionRef.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			(entries) => {
				setInView(entries.some((entry) => entry.isIntersecting));
			},
			{ threshold: 0.25 },
		);
		observer.observe(el);

		const onPointerEnter = (e: PointerEvent) => {
			if (e.pointerType === "mouse") setHovered(true);
		};
		const onPointerLeave = (e: PointerEvent) => {
			if (e.pointerType === "mouse") setHovered(false);
		};
		const onFocusIn = (e: FocusEvent) => {
			if (e.target instanceof Element && e.target.matches(":focus-visible")) setHeld(true);
		};
		const onFocusOut = (e: FocusEvent) => {
			if (!(e.relatedTarget instanceof Node) || !el.contains(e.relatedTarget)) setHeld(false);
		};

		el.addEventListener("pointerenter", onPointerEnter);
		el.addEventListener("pointerleave", onPointerLeave);
		el.addEventListener("focusin", onFocusIn);
		el.addEventListener("focusout", onFocusOut);

		return () => {
			observer.disconnect();
			el.removeEventListener("pointerenter", onPointerEnter);
			el.removeEventListener("pointerleave", onPointerLeave);
			el.removeEventListener("focusin", onFocusIn);
			el.removeEventListener("focusout", onFocusOut);
		};
	}, []);

	const goTo = useCallback(
		(index: number) => {
			const next = ((index % albums.length) + albums.length) % albums.length;
			setActive(next);
			setProgressKey((k) => k + 1);

			const track = trackRef.current;
			const item = itemRefs.current[next];
			if (track && item) {
				track.scrollTo({
					left: item.offsetLeft - track.offsetLeft,
					behavior: reducedMotion ? "auto" : "smooth",
				});
			}
		},
		[albums.length, reducedMotion],
	);

	const handleTrackScroll = useCallback(() => {
		if (scrollRaf.current !== null) return;
		scrollRaf.current = window.requestAnimationFrame(() => {
			scrollRaf.current = null;
			const track = trackRef.current;
			if (!track) return;
			const targetLeft = track.scrollLeft + track.offsetLeft;
			let closest = 0;
			let minDist = Infinity;
			itemRefs.current.forEach((item, idx) => {
				if (!item) return;
				const dist = Math.abs(item.offsetLeft - targetLeft);
				if (dist < minDist) {
					minDist = dist;
					closest = idx;
				}
			});
			setActive(closest);
		});
	}, []);

	useEffect(() => {
		return () => {
			if (scrollRaf.current !== null) window.cancelAnimationFrame(scrollRaf.current);
		};
	}, []);

	const playAlbum = useCallback(
		(album: Album, index: number) => {
			const last = lastTrackRef.current[album.id];
			const pool = album.tracks.length > 1 && last ? album.tracks.filter((id) => id !== last) : album.tracks;
			const videoId = pool[Math.floor(Math.random() * pool.length)] ?? album.tracks[0];
			lastTrackRef.current[album.id] = videoId;
			setPlaying({ id: album.id, videoId });
			goTo(index);
		},
		[goTo],
	);

	const isAutoActive = inView && !paused && !hovered && !held && playing === null && !reducedMotion;

	return (
		<section
			ref={sectionRef}
			aria-roledescription="carousel"
			aria-label={t("title")}
		>
			<div className="mb-6 flex items-center justify-between gap-4">
				<div className="flex items-center gap-1">
					<button
						type="button"
						onClick={() => goTo(active - 1)}
						aria-label={t("prev")}
						className="grid size-9 cursor-pointer place-items-center rounded-full border border-foreground/25 transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
					>
						<IconArrowLeft className="size-4" />
					</button>
					<button
						type="button"
						onClick={() => goTo(active + 1)}
						aria-label={t("next")}
						className="grid size-9 cursor-pointer place-items-center rounded-full border border-foreground/25 transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
					>
						<IconArrowRight className="size-4" />
					</button>
					<button
						type="button"
						onClick={() => setPaused((p) => !p)}
						aria-label={paused ? t("resumeAuto") : t("pauseAuto")}
						aria-pressed={paused}
						className="ml-1 grid size-9 cursor-pointer place-items-center rounded-full border border-foreground/25 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
					>
						{paused ? <IconPlayerPlay className="size-4" /> : <IconPlayerPause className="size-4" />}
					</button>
				</div>

				<p className="font-mono text-sm font-medium tabular-nums" aria-live={held ? "polite" : "off"}>
					{String(active + 1).padStart(2, "0")} / {String(albums.length).padStart(2, "0")}
				</p>
			</div>

			<div className="mb-6 h-0.5 w-full overflow-hidden bg-foreground/15" aria-hidden="true">
				{!reducedMotion && (
					<span
						key={progressKey}
						className="carousel-progress block h-full w-full bg-primary"
						style={{ "--duration": `${AUTO_INTERVAL_MS}ms` } as CSSProperties}
						data-paused={!isAutoActive}
						onAnimationEnd={() => {
							if (isAutoActive) goTo(active + 1);
						}}
					/>
				)}
			</div>

			<ul
				ref={trackRef}
				onScroll={handleTrackScroll}
				className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2"
			>
				{albums.map((album, index) => {
					const isPlaying = playing?.id === album.id;
					const label = `${album.title}, ${album.artist}`;

					return (
						<li
							key={album.id}
							ref={(el) => {
								itemRefs.current[index] = el;
							}}
							className="flex w-[76vw] shrink-0 snap-start flex-col sm:w-76 lg:w-80"
						>
							<div
								className={cn(
									"relative aspect-square overflow-hidden rounded-lg border border-foreground/80 bg-black",
									isPlaying && "border-primary shadow-[0_0_0_1px_var(--primary),0_0_2.5rem_-0.5rem_var(--primary)]",
								)}
							>
								{isPlaying ? (
									<iframe
										src={`https://www.youtube-nocookie.com/embed/${playing.videoId}?list=${album.playlistId}&autoplay=1&rel=0`}
										title={t("player", { album: label })}
										allow="autoplay; encrypted-media; picture-in-picture"
										allowFullScreen
										className="size-full"
									/>
								) : (
									<button
										type="button"
										onClick={() => playAlbum(album, index)}
										className="group/cover relative block size-full cursor-pointer"
										// Mouse shortcut only; the "Listen" button below is the keyboard and screen-reader control.
										tabIndex={-1}
										aria-hidden
									>
										<img
											src={album.cover}
											alt=""
											loading="lazy"
											className="size-full object-cover transition duration-500 group-hover/cover:scale-105 group-hover/cover:brightness-75"
										/>
										<span className="absolute right-3 bottom-3 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition duration-300 group-hover/cover:scale-110 sm:translate-y-2 sm:opacity-0 sm:group-hover/cover:translate-y-0 sm:group-hover/cover:opacity-100">
											<IconPlayerPlayFilled className="size-5" />
										</span>
									</button>
								)}
							</div>

							<div className="mt-4 flex items-start justify-between gap-3">
								<div className="min-w-0">
									<h3 className="font-display text-xl leading-tight font-bold tracking-tight">{album.title}</h3>
									<p className="mt-1 font-mono text-xs text-muted-foreground">
										{album.artist} · {album.year}
									</p>
								</div>
								{isPlaying && (
									<span className="mt-1 flex shrink-0 items-center gap-2 font-mono text-[0.65rem] tracking-widest text-primary uppercase">
										<span className="eq" aria-hidden>
											<span />
											<span />
											<span />
										</span>
										{t("nowPlaying")}
									</span>
								)}
							</div>
							<p className="mt-2 text-sm text-muted-foreground">{t(`takes.${album.id}`)}</p>

							<div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 text-sm font-medium">
								{isPlaying ? (
									<button
										type="button"
										onClick={() => setPlaying(null)}
										className="inline-flex cursor-pointer items-center gap-1.5 text-primary hover:text-signal"
									>
										<IconPlayerStopFilled className="size-4" />
										{t("stop")}
									</button>
								) : (
									<button
										type="button"
										onClick={() => playAlbum(album, index)}
										className="inline-flex cursor-pointer items-center gap-1.5 text-primary hover:text-signal"
										aria-label={t("play", { album: label })}
									>
										<IconPlayerPlayFilled className="size-4" />
										{t("listen")}
									</button>
								)}
								<a
									href={
										album.playlistId.startsWith("OLAK")
											? `https://music.youtube.com/playlist?list=${album.playlistId}`
											: `https://www.youtube.com/playlist?list=${album.playlistId}`
									}
									target="_blank"
									rel="noopener noreferrer"
									className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
								>
									<IconBrandYoutube className="size-4" />
									{t("open")}
								</a>
							</div>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
