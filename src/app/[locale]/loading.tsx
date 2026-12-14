import { IconLoader2 } from "@tabler/icons-react";

export default function Loading() {
	return (
		<main role="status" className="flex flex-1 items-center justify-center py-[30vh]">
			<IconLoader2 aria-hidden className="size-16 animate-spin text-primary motion-reduce:animate-none" />
			<span className="sr-only">Loading</span>
		</main>
	);
}
