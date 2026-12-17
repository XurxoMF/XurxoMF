import { gsap } from "gsap";

export type ContentRevealDirection = "left" | "right" | "up";

export type contentRevealOptions = {
	direction?: ContentRevealDirection;
	trigger?: "self" | "parent";
	viewportStart?: number;
	delay?: number;
	duration?: number;
	distance?: number;
	stagger?: number;
};

type RevealObserver = {
	observer: IntersectionObserver;
	listeners: Map<Element, (entry: IntersectionObserverEntry) => void>;
	resize: () => void;
};

const DESKTOP_QUERY = "(min-width: 1024px)";
const DEFAULT_VIEWPORT_START = 92;
const DEFAULT_DESKTOP_DISTANCE = 48;
const DEFAULT_MOBILE_DISTANCE = 24;
const DEFAULT_DURATION = 0.72;
const revealObservers = new Map<number, RevealObserver>();

/** Reveals a single item, with an optional delay within its visual row. */
export function contentReveal({
	direction = "up",
	trigger = "self",
	viewportStart = DEFAULT_VIEWPORT_START,
	duration = DEFAULT_DURATION,
	distance = DEFAULT_DESKTOP_DISTANCE,
	delay = 0,
	stagger = 0
}: contentRevealOptions = {}) {
	return (node: HTMLElement) => {
		if (typeof IntersectionObserver === "undefined") return;
		const observed = trigger === "parent" ? node.parentElement : node;
		if (!observed) return;

		const media = gsap.matchMedia();
		media.add("(prefers-reduced-motion: no-preference)", () => {
			const transitions = createTransitionSuspension(node);
			transitions.suspend();
			const offset = getOffset(direction, distance);
			const animation = gsap.fromTo(
				node,
				{ autoAlpha: 0, ...offset },
				{
					autoAlpha: 1,
					x: 0,
					y: 0,
					duration,
					ease: "power3.out",
					clearProps: "transform,opacity,visibility",
					paused: true,
					onComplete: transitions.restoreAfterFrame,
					onReverseComplete: transitions.restoreAfterFrame
				}
			);
			let revealed = false;

			const unobserve = observeReveal(observed, viewportStart, (entry) => {
				if (entry.isIntersecting) {
					if (revealed) return;
					revealed = true;
					transitions.suspend();
					const entryDelay = delay + (stagger ? getRowIndex(node) * stagger : 0);
					animation.delay(entryDelay).restart(true);
				} else if (entry.boundingClientRect.bottom <= 0) {
					if (revealed) return;
					revealed = true;
					animation.progress(1).pause();
					transitions.restoreAfterFrame();
				} else if (revealed && entry.boundingClientRect.top >= (entry.rootBounds?.bottom ?? window.innerHeight)) {
					revealed = false;
					transitions.suspend();
					animation.reverse();
				}
			});

			return () => {
				unobserve();
				transitions.restore();
			};
		});

		return () => media.revert();
	};
}

function observeReveal(node: HTMLElement, viewportStart: number, listener: (entry: IntersectionObserverEntry) => void) {
	let group = revealObservers.get(viewportStart);
	if (!group) {
		const listeners: RevealObserver["listeners"] = new Map();
		function createObserver() {
			// Percentage root margins are relative to width. Calculate the height-based inset in pixels.
			const bottomInset = document.documentElement.clientHeight * (1 - viewportStart / 100);
			return new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						listeners.get(entry.target)?.(entry);
					}
				},
				{ rootMargin: `0px 0px -${bottomInset}px 0px` }
			);
		}

		const current = {
			listeners,
			observer: createObserver(),
			resize: () => {
				current.observer.disconnect();
				current.observer = createObserver();
				for (const element of listeners.keys()) current.observer.observe(element);
			}
		};
		revealObservers.set(viewportStart, current);
		window.addEventListener("resize", current.resize);
		group = current;
	}

	const { listeners, resize } = group;
	listeners.set(node, listener);
	group.observer.observe(node);

	return () => {
		group.observer.unobserve(node);
		listeners.delete(node);
		if (listeners.size > 0) return;
		group.observer.disconnect();
		window.removeEventListener("resize", resize);
		revealObservers.delete(viewportStart);
	};
}

function getRowIndex(node: HTMLElement) {
	// Layout offsets stay fixed while GSAP translates the items.
	const row = node.offsetTop;
	let index = 0;
	for (let sibling = node.previousElementSibling; sibling instanceof HTMLElement; sibling = sibling.previousElementSibling) {
		if (sibling.offsetTop !== row) break;
		index += 1;
	}
	return index;
}

function createTransitionSuspension(element: HTMLElement) {
	const property = element.style.getPropertyValue("transition-property");
	const priority = element.style.getPropertyPriority("transition-property");
	let restoreFrame: number | undefined;

	function suspend() {
		cancelScheduledRestore();
		element.style.setProperty("transition-property", "none", "important");
	}

	function restore() {
		cancelScheduledRestore();
		restoreProperties();
	}

	function restoreAfterFrame() {
		cancelScheduledRestore();
		restoreFrame = requestAnimationFrame(() => {
			restoreFrame = undefined;
			restoreProperties();
		});
	}

	function cancelScheduledRestore() {
		if (restoreFrame === undefined) return;
		cancelAnimationFrame(restoreFrame);
		restoreFrame = undefined;
	}

	function restoreProperties() {
		if (property) element.style.setProperty("transition-property", property, priority);
		else element.style.removeProperty("transition-property");
	}

	return { suspend, restore, restoreAfterFrame };
}

function getOffset(direction: ContentRevealDirection, distance: number) {
	if (!window.matchMedia(DESKTOP_QUERY).matches) return { x: 0, y: DEFAULT_MOBILE_DISTANCE };
	if (direction === "left") return { x: -distance, y: 0 };
	if (direction === "right") return { x: distance, y: 0 };
	return { x: 0, y: Math.min(distance, 36) };
}
