<script lang="ts">
	import { animate } from '$lib/actions/animate';
</script>

<section id="about" class="relative py-24 lg:py-32">
	<div class="container mx-auto px-6">
		<div class="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
			<div
				class="relative"
				use:animate={{
					type: 'from',
					x: -100,
					opacity: 0,
					rotation: -5,
					duration: 1.2,
					ease: 'power3.out',
					scrollTrigger: {
						start: 'top 80%',
						end: 'bottom 20%'
					}
				}}
			>
				<div class="relative aspect-square overflow-hidden bg-gray-200/40 backdrop-blur-sm">
					<div class="absolute inset-0 flex items-center justify-center">
						<div class="relative h-48 w-48 lg:h-64 lg:w-64">
							<span class="absolute inset-0 bg-black"></span>
							<span
								class="absolute top-4 left-4 h-20 w-20 bg-red"
								use:animate={{
									type: 'from',
									scale: 0,
									rotation: 180,
									duration: 1,
									ease: 'back.out(1.7)',
									delay: 0.2,
									scrollTrigger: {
										start: 'top 80%'
									}
								}}
							></span>
							<span
								class="absolute right-4 bottom-8 h-24 w-16 bg-blue"
								use:animate={{
									type: 'from',
									scaleY: 0,
									transformOrigin: 'bottom',
									duration: 1.2,
									ease: 'power3.out',
									delay: 0.4,
									scrollTrigger: {
										start: 'top 80%'
									}
								}}
							></span>
							<span
								class="absolute top-1/2 left-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 bg-yellow"
								use:animate={{
									type: 'from',
									scale: 0,
									rotation: -180,
									duration: 1,
									ease: 'elastic.out(1, 0.3)',
									delay: 0.6,
									scrollTrigger: {
										start: 'top 80%'
									}
								}}
							></span>
							<span
								class="absolute bottom-4 left-8 h-8 w-8 rounded-full bg-background"
								use:animate={{
									type: 'from',
									scale: 0,
									duration: 0.8,
									ease: 'bounce.out',
									delay: 0.8,
									scrollTrigger: {
										start: 'top 80%'
									}
								}}
							></span>
						</div>
					</div>

					<span
						class="absolute -top-4 -right-4 h-16 w-16 bg-yellow"
						use:animate={{
							type: 'from',
							x: 50,
							y: -50,
							opacity: 0,
							rotation: 45,
							duration: 1,
							ease: 'power2.out',
							delay: 1,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					></span>
					<span
						class="absolute -bottom-4 -left-4 h-12 w-12 bg-blue"
						use:animate={{
							type: 'from',
							x: -50,
							y: 50,
							opacity: 0,
							rotation: -45,
							duration: 1,
							ease: 'power2.out',
							delay: 1.2,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					></span>
				</div>
			</div>

			<div
				use:animate={{
					type: 'from',
					x: 100,
					opacity: 0,
					duration: 1,
					ease: 'power3.out',
					delay: 0.3,
					scrollTrigger: {
						start: 'top 80%'
					}
				}}
			>
				<div class="mb-6 flex items-center gap-4">
					<span class="h-1 w-12 bg-red"></span>
					<span class="text-sm font-medium tracking-widest uppercase">About Me</span>
				</div>

				<h2
					class="mb-6 text-4xl font-extrabold tracking-tight lg:text-5xl"
					use:animate={{
						type: 'from',
						y: 50,
						opacity: 0,
						duration: 1.2,
						ease: 'power3.out',
						delay: 0.5,
						scrollTrigger: {
							start: 'top 80%'
						}
					}}
				>
					Developer with a passion for bold design
				</h2>

				<div class="space-y-4 text-muted">
					<p
						use:animate={{
							type: 'from',
							y: 30,
							opacity: 0,
							duration: 1,
							ease: 'power2.out',
							delay: 0.7,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						I'm a freelance web developer and tech consultant dedicated to building digital
						experiences that combine performance, security, and clarity.
					</p>
					<p
						use:animate={{
							type: 'from',
							y: 30,
							opacity: 0,
							duration: 1,
							ease: 'power2.out',
							delay: 0.9,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						With over 2 years of experience, I’ve collaborated with startups, freelancers, and
						growing businesses to create web applications that not only work flawlessly but truly
						empower their users.
					</p>
					<p
						use:animate={{
							type: 'from',
							y: 30,
							opacity: 0,
							duration: 1,
							ease: 'power2.out',
							delay: 1.1,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						My approach blends technical precision with a strategic business mindset: every project
						is an opportunity to make technology simpler, faster, and more accessible. I believe
						great digital solutions are not just coded; they’re designed to serve real people and
						real goals.
					</p>
				</div>

				<div class="mt-8 flex flex-wrap gap-8">
					<div
						use:animate={{
							type: 'from',
							y: 50,
							opacity: 0,
							scale: 0.8,
							duration: 0.8,
							ease: 'back.out(1.7)',
							delay: 1.3,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						<span class="text-4xl font-extrabold text-red">10+</span>
						<p class="mt-1 text-sm text-muted">Projects Completed</p>
					</div>
					<div
						use:animate={{
							type: 'from',
							y: 50,
							opacity: 0,
							scale: 0.8,
							duration: 0.8,
							ease: 'back.out(1.7)',
							delay: 1.5,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						<span class="text-4xl font-extrabold text-blue">2+</span>
						<p class="mt-1 text-sm text-muted">Years Experience</p>
					</div>
					<div
						use:animate={{
							type: 'from',
							y: 50,
							opacity: 0,
							scale: 0.8,
							duration: 0.8,
							ease: 'back.out(1.7)',
							delay: 1.7,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						<span class="text-4xl font-extrabold text-yellow">5+</span>
						<p class="mt-1 text-sm text-muted">Happy Clients</p>
					</div>
				</div>
				<div class="mt-10">
					<a
						href="#contact"
						class="inline-flex items-center gap-4 rounded-full bg-red px-8 py-4 font-medium text-white transition-colors hover:bg-red/90"
						use:animate={{
							type: 'from',
							y: 30,
							opacity: 0,
							duration: 1,
							ease: 'power3.out',
							delay: 1.9,
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						Be the Next !
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
