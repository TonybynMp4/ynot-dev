import { cn } from "@/lib/utils";

/** Small seeded PRNG so the server always draws the same streaks. */
function mulberry32(seed: number) {
	return () => {
		seed = (seed + 0x6d2b79f5) | 0;
		let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const W = 200;
const H = 400;
const CX = W / 2;

const streaks = (() => {
	const rand = mulberry32(1911);
	return Array.from({ length: 140 }, (_, i) => {
		// Roughly bell-shaped spread: dense, dark core with sparser edges.
		const x = Math.min(185, Math.max(15, CX + (rand() + rand() + rand() - 1.5) * 55));
		const fromCenter = Math.abs(x - CX) / 85;
		return {
			x,
			top: 10 + fromCenter * 170 + rand() * 90,
			width: 0.4 + rand() * 1.8,
			opacity: Math.max(0.06, (1 - fromCenter) * (0.35 + rand() * 0.6)),
			// A few warm strands so the brand orange still shows through.
			signal: i % 23 === 0,
		};
	});
})();

/**
 * Decorative column of vertical streaks that fades out upward and sinks as the
 * page scrolls. A nod to dusk and long shadows, hidden from assistive tech.
 */
export function StreakColumn({ className }: { className?: string }) {
	return (
		<svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden className={cn("streaks", className)}>
			{streaks.map((s, i) => (
				<line
					key={i}
					x1={s.x}
					x2={s.x}
					y1={s.top}
					y2={H}
					strokeWidth={s.width}
					strokeOpacity={s.opacity}
					style={{ stroke: s.signal ? "var(--signal)" : "currentColor" }}
				/>
			))}
		</svg>
	)
}
