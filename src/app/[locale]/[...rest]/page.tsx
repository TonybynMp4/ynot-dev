import { notFound } from "next/navigation";

/** Sends unknown paths to the localized not-found page instead of Next's bare root 404. */
export default function CatchAll() {
	notFound();
}
