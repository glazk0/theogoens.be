<script lang="ts">
	import { animate } from '$lib/actions/animate';

	type Variant = 'hero' | 'subtle';

	interface Props {
		variant?: Variant;
	}

	let { variant = 'hero' }: Props = $props();
</script>

{#if variant == 'hero'}
	<div class="pointer-events-none absolute inset-0 overflow-hidden">
		<!-- Large red square -->
		<span
			class="absolute h-32 w-32 animate-float-slow bg-red md:h-48 md:w-48"
			style="top: 10%; right: 15%; transform: rotate(12deg);"
			use:animate={{
				type: 'from',
				scale: 0,
				opacity: 0,
				rotation: 180,
				duration: 1.5,
				ease: 'elastic.out(1, 0.5)',
				delay: 0.3
			}}
		></span>

		<!-- Blue rectangle -->
		<span
			class="absolute h-40 w-20 animate-float-medium bg-blue md:h-56 md:w-28"
			style="top: 25%; left: 8%; transform: rotate(-8deg);"
			use:animate={{
				type: 'from',
				scale: 0,
				opacity: 0,
				rotation: -180,
				duration: 1.5,
				ease: 'elastic.out(1, 0.5)',
				delay: 0.5
			}}
		></span>

		<!-- Yellow square -->
		<span
			class="absolute h-16 w-16 animate-float-fast bg-yellow md:h-24 md:w-24"
			style="bottom: 20%; right: 25%; transform: rotate(25deg);"
			use:animate={{
				type: 'from',
				scale: 0,
				opacity: 0,
				rotation: 270,
				duration: 1.5,
				ease: 'elastic.out(1, 0.5)',
				delay: 0.7
			}}
		></span>

		<!-- Small black square -->
		<span
			class="absolute h-12 w-12 animate-float-slow bg-black md:h-16 md:w-16"
			style="top: 50%; right: 8%; transform: rotate(-15deg);"
			use:animate={{
				type: 'from',
				scale: 0,
				opacity: 0,
				rotation: 90,
				duration: 1.5,
				ease: 'elastic.out(1, 0.5)',
				delay: 0.9
			}}
		></span>

		<!-- Orange rectangle -->
		<span
			class="absolute h-8 w-24 animate-float-medium bg-orange md:h-12 md:w-36"
			style="bottom: 30%; left: 12%; transform: rotate(5deg);"
			use:animate={{
				type: 'from',
				scaleX: 0,
				opacity: 0,
				duration: 1.2,
				ease: 'power3.out',
				delay: 1.1
			}}
		></span>

		<!-- Blue circle -->
		<span
			class="absolute h-10 w-10 animate-float-fast rounded-full bg-blue md:h-14 md:w-14"
			style="top: 15%; left: 25%;"
			use:animate={{
				type: 'from',
				scale: 0,
				opacity: 0,
				duration: 1,
				ease: 'bounce.out',
				delay: 1.3
			}}
		></span>

		<!-- Black line -->
		<span
			class="absolute h-32 w-1 animate-float-slow bg-black md:h-48"
			style="bottom: 15%; right: 40%; transform: rotate(35deg);"
			use:animate={{
				type: 'from',
				scaleY: 0,
				opacity: 0,
				duration: 1.5,
				ease: 'power4.out',
				delay: 1.5
			}}
		></span>

		<!-- Red circle -->
		<span
			class="absolute h-6 w-6 animate-float-medium rounded-full bg-red md:h-8 md:w-8"
			style="top: 60%; left: 30%;"
			use:animate={{
				type: 'from',
				scale: 0,
				opacity: 0,
				duration: 0.8,
				ease: 'back.out(1.7)',
				delay: 1.7
			}}
		></span>
	</div>
{:else}
	<div class="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
		<span
			class="absolute h-16 w-16 bg-red"
			style="top: 20%; right: 10%; transform: rotate(15deg);"
			use:animate={{
				type: 'to',
				y: -15,
				x: 10,
				rotation: 375,
				duration: 8,
				ease: 'power1.inOut',
				repeat: -1,
				yoyo: true
			}}
		></span>
		<span
			class="absolute h-24 w-8 bg-blue"
			style="bottom: 30%; left: 5%; transform: rotate(-10deg);"
			use:animate={{
				type: 'to',
				y: 20,
				x: -5,
				rotation: 350,
				duration: 6,
				ease: 'sine.inOut',
				repeat: -1,
				yoyo: true
			}}
		></span>
	</div>
{/if}
