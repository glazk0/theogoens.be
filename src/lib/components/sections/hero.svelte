<script lang="ts">
	import { animate } from '$lib/actions/animate';
	import GeometricShapes from '$lib/components/geometric-shapes.svelte';
</script>

<section class="relative flex min-h-screen items-center justify-center overflow-hidden">
	<GeometricShapes variant="hero" />
	<div class="relative z-10 container mx-auto px-6">
		<div class="w-full text-center">
			<div class="overflow-hidden">
				<h1
					class="mb-6 text-5xl leading-none font-extrabold tracking-tighter md:text-7xl lg:text-8xl"
					use:animate={{
						type: 'from',
						duration: 1.2,
						yPercent: 100,
						rotationX: 90,
						transformOrigin: 'center bottom',
						ease: 'power4.out',
						delay: 0.5
					}}
				>
					I Build
					<span
						class="inline-block text-blue"
						use:animate={{
							type: 'from',
							duration: 1.4,
							scale: 0.8,
							rotationY: 45,
							ease: 'back.out(1.7)',
							delay: 1.2
						}}>Digital</span
					>
					<br />
					<span
						class="inline-block"
						use:animate={{
							type: 'from',
							duration: 1.3,
							yPercent: 100,
							rotationX: -90,
							transformOrigin: 'center top',
							ease: 'power4.out',
							delay: 0.8
						}}>Experiences</span
					>
				</h1>
			</div>

			<div class="overflow-hidden">
				<p
					class="text-lg text-muted md:text-xl"
					use:animate={{
						type: 'from',
						duration: 1,
						y: 50,
						opacity: 0,
						ease: 'power3.out',
						delay: 1.5
					}}
				>
					Crafting bold, minimal, and impactful websites that stand out in the digital landscape.
				</p>
			</div>

			<!-- <div
				class="mt-12"
				use:animate={{
					type: 'from',
					duration: 1,
					scale: 0,
					opacity: 0,
					ease: 'elastic.out(1, 0.5)',
					delay: 2
				}}
			>
				<a
					href="#about"
					class="inline-flex items-center gap-3 rounded-full bg-red px-8 py-4 font-medium text-white transition-colors hover:bg-red/90"
					use:animate={{
						type: 'to',
						duration: 3,
						y: -10,
						ease: 'power2.inOut',
						repeat: -1,
						yoyo: true,
						delay: 3
					}}
				>
					Discover More
					<span class="h-2 w-2 rounded-full bg-white"></span>
				</a>
			</div> -->
		</div>
	</div>
</section>
