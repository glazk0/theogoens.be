import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type AnimationType = keyof typeof gsap;

interface AnimationOptions extends GSAPTweenVars {
	type: AnimationType;
	scrollTrigger?: ScrollTrigger.Vars;
}

export function animate(
	node: HTMLElement,
	{ type, scrollTrigger, ...args }: AnimationOptions
): { destroy?: () => void } {
	const method = gsap[type] as
		| ((target: gsap.TweenTarget, vars: GSAPTweenVars) => GSAPTween)
		| undefined;

	if (!method) {
		console.warn(`GSAP method "${type}" does not exist.`);
		return {};
	}

	const tween = method(node, {
		...args,
		scrollTrigger: scrollTrigger
			? {
					...scrollTrigger,
					trigger: scrollTrigger.trigger || node
				}
			: undefined
	});

	return {
		destroy() {
			tween.kill();

			if (scrollTrigger && tween.scrollTrigger) {
				tween.scrollTrigger.kill();
			}
		}
	};
}

export function prefersReducedMotion(): boolean {
	return (
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

export function animateAccessible(
	node: HTMLElement,
	options: AnimationOptions
): { destroy?: () => void } {
	if (prefersReducedMotion()) {
		const finalState: Record<string, string> = { ...options };
		delete finalState.type;
		delete finalState.duration;
		delete finalState.delay;
		delete finalState.scrollTrigger;

		gsap.set(node, finalState);
		return {};
	}

	return animate(node, options);
}
