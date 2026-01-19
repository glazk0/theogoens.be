<script lang="ts">
	import { animate } from '$lib/actions/animate';
	import { cn } from '$lib/utils';

	const skills = [
		{
			title: 'Frontend',
			number: '01',
			description: 'React, Svelte, TypeScript, Next.js, Sveltekit, Tailwind CSS',
			color: 'bg-red',
			accentColor: 'text-red'
		},
		{
			title: 'Backend',
			number: '02',
			description: 'Node.js, PostgreSQL, APIs, Serverless',
			color: 'bg-blue',
			accentColor: 'text-blue'
		},
		{
			title: 'Design',
			number: '03',
			description: 'Figma, UI/UX, Responsive Design, Motion',
			color: 'bg-yellow',
			accentColor: 'text-yellow'
		},
		{
			title: 'Performance',
			number: '04',
			description: 'SEO, Core Web Vitals, Optimization, Analytics',
			color: 'bg-orange',
			accentColor: 'text-orange'
		}
	];
</script>

<section id="skills" class="relative overflow-hidden py-24 md:py-32">
	<span
		class="absolute top-20 left-10 h-32 w-32 rotate-45 bg-red/20"
		use:animate={{
			type: 'to',
			duration: 6,
			rotation: 405,
			y: -20,
			ease: 'none',
			repeat: -1
		}}
	></span>
	<span
		class="absolute right-20 bottom-20 h-24 w-24 rounded-full bg-blue/20"
		use:animate={{
			type: 'to',
			duration: 4,
			x: 30,
			y: -30,
			ease: 'power2.inOut',
			repeat: -1,
			yoyo: true
		}}
	></span>
	<span
		class="absolute top-1/2 right-10 h-40 w-16 bg-yellow/10"
		use:animate={{
			type: 'to',
			duration: 5,
			scaleY: 1.5,
			rotation: 10,
			ease: 'power1.inOut',
			repeat: -1,
			yoyo: true
		}}
	></span>

	<div class="relative z-10 container mx-auto px-6">
		<div
			class="mb-20 text-center"
			use:animate={{
				type: 'from',
				y: 100,
				opacity: 0,
				duration: 1,
				ease: 'power3.out',
				scrollTrigger: {
					start: 'top 80%'
				}
			}}
		>
			<div class="mb-6 flex items-center justify-center gap-4">
				<span class="h-1 w-16 bg-red"></span>
				<span class="text-sm font-medium tracking-[0.3em] text-muted/60 uppercase">What I Do</span>
				<span class="h-1 w-16 bg-blue"></span>
			</div>

			<h2 class="text-5xl font-extrabold tracking-tight md:text-7xl">
				<span class="text-red">Skills</span> & <span class="text-blue">Services</span>
			</h2>
		</div>

		<div class="grid gap-8 md:grid-cols-2 lg:gap-12">
			{#each skills as skill, index (skill.title)}
				<div
					class="group relative bg-gray-200/40 backdrop-blur-sm"
					use:animate={{
						type: 'from',
						y: 150,
						opacity: 0,
						rotation: 5,
						duration: 1.2,
						ease: 'back.out(1.7)',
						delay: index * 0.15,
						scrollTrigger: {
							start: 'top 80%'
						}
					}}
				>
					<div
						class={cn(
							'relative overflow-hidden border border-background/10 bg-background/5 p-8 backdrop-blur-sm transition-all duration-500 hover:border-background/20 hover:bg-background/10 md:p-10'
						)}
					>
						<span
							class={cn(
								'absolute -top-4 -right-4 text-[120px] leading-none font-black opacity-10 transition-opacity duration-500 select-none group-hover:opacity-20',
								skill.accentColor
							)}
						>
							{skill.number}
						</span>

						<span
							class={cn(
								'absolute top-0 left-0 h-full w-2 transition-all duration-300 group-hover:w-3',
								skill.color
							)}
						></span>

						<span
							class={cn(
								'absolute -right-12 -bottom-12 h-32 w-32 opacity-0 transition-all duration-500 group-hover:-right-8 group-hover:-bottom-8 group-hover:opacity-100',
								skill.color,
								index % 2 === 0 ? 'rotate-12' : 'rounded-full'
							)}
						></span>

						<div class="relative z-10">
							<div class="mb-6 flex items-start justify-between">
								<span class={cn('text-xs font-bold tracking-widest', skill.accentColor)}>
									{skill.number}
								</span>
								<span
									class={cn('h-1 w-12 transition-all duration-300 group-hover:w-20', skill.color)}
								></span>
							</div>

							<h3
								class="mb-4 text-3xl font-bold transition-transform duration-300 group-hover:translate-x-2 md:text-4xl"
							>
								{skill.title}
							</h3>

							<p
								class="text-lg leading-relaxed text-muted/60 transition-colors duration-300 group-hover:text-muted/80"
							>
								{skill.description}
							</p>

							<div class="mt-8 flex gap-2">
								{#each Array(4) as _, i}
									<span
										class={cn(
											'h-2 w-2 rounded-full transition-all duration-300',
											i === index ? skill.color : 'bg-black'
										)}
										style="transition-delay: {i * 50}ms"
									></span>
								{/each}
							</div>
						</div>
					</div>
				</div>
			{/each}
		</div>

		<div
			class="mt-20 flex items-center justify-center gap-4"
			use:animate={{
				type: 'from',
				scale: 0,
				rotation: -180,
				opacity: 0,
				duration: 1,
				ease: 'elastic.out(1, 0.3)',
				delay: 0.8,
				scrollTrigger: {
					start: 'top 80%'
				}
			}}
		>
			<span class="h-4 w-4 rotate-45 bg-red"></span>
			<span class="h-4 w-4 rounded-full bg-blue"></span>
			<span class="h-4 w-4 bg-yellow"></span>
			<span class="h-4 w-4 rotate-45 bg-orange"></span>
		</div>
	</div>
</section>
