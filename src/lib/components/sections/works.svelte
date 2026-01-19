<script lang="ts" module>
	import MoveRight from '@lucide/svelte/icons/move-right';

	export const projects = [];
</script>

<script lang="ts">
	import { animate } from '$lib/actions/animate';
	import { cn } from '$lib/utils';
</script>

<section id="works" class="relative py-24 md:py-32">
	<div class="container mx-auto px-6">
		<div
			class="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
			use:animate={{
				type: 'from',
				y: 80,
				opacity: 0,
				duration: 1,
				ease: 'power3.out',
				scrollTrigger: {
					start: 'top 80%'
				}
			}}
		>
			<div>
				<div class="mb-6 flex items-center gap-4">
					<span class="h-1 w-12 bg-yellow"></span>
					<span class="text-sm font-medium tracking-widest uppercase">Portfolio</span>
				</div>

				<h2 class="text-4xl font-extrabold tracking-tight md:text-5xl">Selected Work</h2>
			</div>

			<a
				href="#contact"
				class="flex items-center gap-2 text-sm font-medium tracking-wide uppercase transition-colors hover:text-red"
				use:animate={{
					type: 'from',
					x: 50,
					opacity: 0,
					duration: 1,
					ease: 'power2.out',
					delay: 0.3,
					scrollTrigger: {
						start: 'top 80%'
					}
				}}
			>
				Start a Project
				<MoveRight class="h-5 w-5" />
			</a>
		</div>

		<div class="grid gap-6 md:grid-cols-2">
			{#each projects as { title, category, description, color }, index}
				<div
					class="group relative aspect-4/3 cursor-pointer overflow-hidden"
					use:animate={{
						type: 'from',
						scale: 0.8,
						opacity: 0,
						y: 100,
						rotationY: 45,
						duration: 1.2,
						ease: 'back.out(1.7)',
						delay: index * 0.15,
						scrollTrigger: {
							start: 'top 80%'
						}
					}}
				>
					<span
						class={cn(
							'absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-100',
							color
						)}
					></span>

					<div
						class="absolute inset-0 flex items-center justify-center opacity-20 transition-opacity group-hover:opacity-40"
					>
						<div class="relative h-32 w-32 md:h-48 md:w-48">
							<span class={cn('absolute inset-0', color)} style="transform: rotate(15deg);"></span>
							<span class="absolute inset-4 bg-background" style="transform: rotate(-10deg);"
							></span>
						</div>
					</div>

					<div
						class="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-background/80 to-transparent p-8"
					>
						<span
							class="group-hover:text-foreground/70 mb-2 text-xs font-medium tracking-widest text-muted uppercase transition-colors"
						>
							{category}
						</span>
						<h3
							class="group-hover:text-foreground mb-2 text-2xl font-bold transition-colors md:text-3xl"
						>
							{title}
						</h3>
						<p class="group-hover:text-foreground/80 max-w-sm text-sm text-muted transition-colors">
							{description}
						</p>
					</div>

					<span
						class={cn(
							'absolute top-0 right-0 h-0 w-0 border-t-60 border-l-60 border-l-transparent',
							{
								'border-t-red': color === 'bg-red',
								'border-t-blue': color === 'bg-blue',
								'border-t-yellow': color === 'bg-yellow',
								'border-t-orange': color === 'bg-orange'
							}
						)}
					></span>
				</div>
			{/each}
		</div>
	</div>
</section>
