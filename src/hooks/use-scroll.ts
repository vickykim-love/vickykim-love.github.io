import {
	useEventListener,
	useInViewport,
	useMount,
	useThrottleFn,
} from "ahooks";
import { type RefObject, useEffect, useRef, useState } from "react";

/** True once the element has scrolled into view (fires once). */
export function useInView<T extends Element>(
	options?: Parameters<typeof useInViewport>[1],
): [RefObject<T | null>, boolean] {
	const ref = useRef<T>(null);
	const [seen, setSeen] = useState(
		() => typeof IntersectionObserver === "undefined",
	);
	const [inViewport] = useInViewport(ref, {
		rootMargin: "0px 0px -10% 0px",
		threshold: 0.12,
		...options,
	});

	useEffect(() => {
		if (inViewport && !seen) setSeen(true);
	}, [inViewport, seen]);

	return [ref, seen];
}

/** Returns the id of the section currently under the sticky nav. */
export function useScrollSpy(ids: readonly string[], offset = 120) {
	const [active, setActive] = useState<string | null>(null);

	const { run: update } = useThrottleFn(
		() => {
			let current: string | null = null;
			for (const id of ids) {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top - offset <= 0) current = id;
			}
			// Bottom of page → last section
			if (
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 4
			) {
				current = ids[ids.length - 1];
			}
			setActive(current);
		},
		{ wait: 60 },
	);

	useMount(update);
	useEventListener("scroll", update, { passive: true });
	useEventListener("resize", update);

	return active;
}
