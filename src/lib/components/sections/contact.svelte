<script lang="ts" module>
	import Calendar from '@lucide/svelte/icons/calendar';
	import Github from '@lucide/svelte/icons/github';
	import Linkedin from '@lucide/svelte/icons/linkedin';
	import Mail from '@lucide/svelte/icons/mail';
	import MoveRight from '@lucide/svelte/icons/move-right';

	export const links = [
		{
			href: 'mailto:contact@theogoens.be',
			label: 'contact@theogoens.be',
			icon: Mail,
			color: 'red',
			hover: 'group-hover:bg-red'
		},
		{
			href: 'https://linkedin.com/in/glazk0',
			label: 'LinkedIn',
			icon: Linkedin,
			color: 'blue',
			hover: 'group-hover:bg-blue'
		},
		{
			href: 'https://github.com/glazk0',
			label: 'GitHub',
			icon: Github,
			color: 'orange',
			hover: 'group-hover:bg-orange'
		}
	];
</script>

<script lang="ts">
	import { animate } from '$lib/actions/animate';
	import Cal from '$lib/components/cal.svelte';
	import { cn } from '$lib/utils';

	let focusedField: string | null = $state(null);

	function setFocus(field: string) {
		focusedField = field;
	}

	function clearFocus() {
		focusedField = null;
	}
</script>

<section id="contact" class="relative py-24 md:py-32">
	<span
		class="absolute top-20 left-20 h-40 w-40 rotate-45 bg-red/5"
		use:animate={{
			type: 'to',
			duration: 8,
			rotation: 225,
			ease: 'none',
			repeat: -1
		}}
	></span>
	<span
		class="absolute right-20 bottom-40 h-32 w-32 rounded-full bg-blue/5"
		use:animate={{
			type: 'to',
			duration: 6,
			y: -40,
			x: -40,
			ease: 'power2.inOut',
			repeat: -1,
			yoyo: true
		}}
	></span>

	<div class="container mx-auto px-6">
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
				<span class="h-1 w-16 bg-orange"></span>
				<span class="text-sm font-medium tracking-[0.3em] text-muted/60 uppercase"
					>Get In Touch</span
				>
				<span class="h-1 w-16 bg-orange"></span>
			</div>

			<h2 class="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl">
				Let's Create
				<span class="text-orange">Together</span>
			</h2>

			<p class="mx-auto max-w-2xl text-xl text-muted/80">
				Ready to bring your vision to life? Let's discuss your project and create something
				extraordinary together.
			</p>
		</div>

		<div class="grid gap-20 lg:grid-cols-2 lg:gap-32">
			<div
				use:animate={{
					type: 'from',
					x: -100,
					opacity: 0,
					duration: 1.2,
					ease: 'power3.out',
					delay: 0.2,
					scrollTrigger: {
						start: 'top 80%'
					}
				}}
			>
				<div class="relative bg-gray-200/40 p-8 backdrop-blur-sm md:p-12">
					<div class="mb-8 flex items-center gap-4">
						<span class="h-1 w-12 bg-orange"></span>
						<span class="text-sm font-medium tracking-widest uppercase">Send a Message</span>
					</div>

					<form class="space-y-6">
						<div
							class="group relative"
							use:animate={{
								type: 'from',
								y: 50,
								opacity: 0,
								duration: 0.8,
								delay: 0.4,
								ease: 'power2.out',
								scrollTrigger: {
									start: 'top 80%'
								}
							}}
						>
							<input
								id="name"
								type="text"
								class={cn(
									'peer w-full border-b-2 border-gray-300/20 bg-transparent py-4 text-lg font-medium transition-colors outline-none focus:border-orange',
									focusedField === 'name' && 'border-orange'
								)}
								onfocus={() => setFocus('name')}
								onblur={clearFocus}
								placeholder=" "
							/>
							<label
								for="name"
								class="absolute top-0 left-0 origin-left text-lg text-muted/60 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xl peer-focus:top-0 peer-focus:text-sm peer-focus:text-orange"
							>
								Your Name
							</label>
							<span
								class={cn(
									'absolute bottom-0 left-0 h-0.5 w-0 bg-orange transition-all duration-300',
									focusedField === 'name' && 'w-full'
								)}
							></span>
						</div>

						<div
							class="group relative"
							use:animate={{
								type: 'from',
								y: 50,
								opacity: 0,
								duration: 0.8,
								delay: 0.6,
								ease: 'power2.out',
								scrollTrigger: {
									start: 'top 80%'
								}
							}}
						>
							<input
								id="email"
								type="email"
								class={cn(
									'peer w-full border-b-2 border-gray-300/20 bg-transparent py-4 text-lg font-medium transition-colors outline-none focus:border-orange',
									focusedField === 'email' && 'border-orange'
								)}
								onfocus={() => setFocus('email')}
								onblur={clearFocus}
								placeholder=" "
							/>
							<label
								for="email"
								class="absolute top-0 left-0 origin-left text-lg text-muted/60 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xl peer-focus:top-0 peer-focus:text-sm peer-focus:text-orange"
							>
								Email Address
							</label>
							<span
								class={cn(
									'absolute bottom-0 left-0 h-0.5 w-0 bg-orange transition-all duration-300',
									focusedField === 'email' && 'w-full'
								)}
							></span>
						</div>

						<div
							class="group relative"
							use:animate={{
								type: 'from',
								y: 50,
								opacity: 0,
								duration: 0.8,
								delay: 0.8,
								ease: 'power2.out',
								scrollTrigger: {
									start: 'top 80%'
								}
							}}
						>
							<input
								id="subject"
								type="text"
								class={cn(
									'peer w-full border-b-2 border-gray-300/20 bg-transparent py-4 text-lg font-medium transition-colors outline-none focus:border-orange',
									focusedField === 'subject' && 'border-orange'
								)}
								onfocus={() => setFocus('subject')}
								onblur={clearFocus}
								placeholder=" "
							/>
							<label
								for="subject"
								class="absolute top-0 left-0 origin-left text-lg text-muted/60 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xl peer-focus:top-0 peer-focus:text-sm peer-focus:text-orange"
							>
								Project Type
							</label>
							<span
								class={cn(
									'absolute bottom-0 left-0 h-0.5 w-0 bg-orange transition-all duration-300',
									focusedField === 'subject' && 'w-full'
								)}
							></span>
						</div>

						<div
							class="group relative"
							use:animate={{
								type: 'from',
								y: 50,
								opacity: 0,
								duration: 0.8,
								delay: 1.0,
								ease: 'power2.out',
								scrollTrigger: {
									start: 'top 80%'
								}
							}}
						>
							<textarea
								id="message"
								rows="5"
								class={cn(
									'peer w-full resize-none border-b-2 border-gray-300/20 bg-transparent py-4 text-lg font-medium transition-colors outline-none focus:border-orange',
									focusedField === 'message' && 'border-orange'
								)}
								onfocus={() => setFocus('message')}
								onblur={clearFocus}
								placeholder=" "
							></textarea>
							<label
								for="message"
								class="absolute top-0 left-0 origin-left text-lg text-muted/60 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-xl peer-focus:top-0 peer-focus:text-sm peer-focus:text-orange"
							>
								Tell me about your project
							</label>
							<span
								class={cn(
									'absolute bottom-0 left-0 h-0.5 w-0 bg-orange transition-all duration-300',
									focusedField === 'message' && 'w-full'
								)}
							></span>
						</div>

						<button
							type="submit"
							class="group flex items-center gap-3 bg-orange px-8 py-4 font-bold tracking-wider text-white uppercase transition-colors hover:bg-orange/90"
							use:animate={{
								type: 'from',
								scale: 0.8,
								opacity: 0,
								duration: 1,
								delay: 1.2,
								ease: 'back.out(1.7)',
								scrollTrigger: {
									start: 'top 80%'
								}
							}}
						>
							Send Message
							<MoveRight class="h-5 w-5 transition-transform group-hover:translate-x-1" />
						</button>
					</form>

					<span
						class="absolute -top-4 -right-4 h-16 w-16 bg-orange/20"
						use:animate={{
							type: 'from',
							scale: 0,
							rotation: 180,
							duration: 1,
							delay: 0.5,
							ease: 'back.out(1.7)',
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					></span>
					<span
						class="absolute -bottom-4 -left-4 h-12 w-12 rounded-full bg-red/20"
						use:animate={{
							type: 'from',
							scale: 0,
							duration: 1,
							delay: 0.7,
							ease: 'elastic.out(1, 0.3)',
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
					duration: 1.2,
					ease: 'power3.out',
					delay: 0.4,
					scrollTrigger: {
						start: 'top 80%'
					}
				}}
			>
				<div class="mb-12">
					<div class="mb-8 flex items-center gap-4">
						<span class="h-1 w-12 bg-red"></span>
						<span class="text-sm font-medium tracking-widest uppercase">Let's Connect</span>
					</div>

					<div class="space-y-4">
						{#each links as { href, label, icon: Icon, color, hover }, index}
							<a
								{href}
								target={href.startsWith('http') ? '_blank' : '_self'}
								rel={href.startsWith('http') ? 'noopener noreferrer' : ''}
								class={cn(
									'group flex items-center gap-4 p-4 transition-all duration-300 hover:bg-gray-200/20',
									hover
								)}
								use:animate={{
									type: 'from',
									x: 50,
									opacity: 0,
									duration: 0.8,
									delay: 0.6 + index * 0.1,
									ease: 'power2.out',
									scrollTrigger: {
										start: 'top 80%'
									}
								}}
							>
								<span
									class={cn(
										'flex h-12 w-12 items-center justify-center text-white transition-colors',
										`bg-${color}`
									)}
								>
									<Icon class="h-5 w-5" />
								</span>
								<span class="font-medium">{label}</span>
							</a>
						{/each}
					</div>
				</div>

				<div
					class="relative bg-gray-200/40 p-8 backdrop-blur-sm"
					use:animate={{
						type: 'from',
						y: 100,
						opacity: 0,
						scale: 0.9,
						duration: 1,
						delay: 1,
						ease: 'power3.out',
						scrollTrigger: {
							start: 'top 80%'
						}
					}}
				>
					<div class="mb-6 flex items-center gap-4">
						<Calendar class="h-5 w-5 text-blue" />
						<span class="font-medium">Schedule a Discovery Call</span>
					</div>

					<Cal />

					<button
						data-cal-link="theo.goens/30min"
						class="mt-6 w-full bg-blue px-6 py-3 font-bold tracking-wider text-white uppercase transition-colors hover:bg-blue/90"
						use:animate={{
							type: 'from',
							scale: 0.8,
							opacity: 0,
							duration: 1,
							delay: 1.2,
							ease: 'back.out(1.7)',
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					>
						Schedule Now
					</button>

					<span
						class="absolute -top-4 -left-4 h-16 w-16 bg-blue/20"
						use:animate={{
							type: 'from',
							scale: 0,
							rotation: -180,
							duration: 1,
							delay: 1.2,
							ease: 'back.out(1.7)',
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					></span>
					<span
						class="absolute -right-4 -bottom-4 h-12 w-12 rotate-45 bg-yellow/20"
						use:animate={{
							type: 'from',
							scale: 0,
							rotation: 225,
							duration: 1,
							delay: 1.4,
							ease: 'elastic.out(1, 0.3)',
							scrollTrigger: {
								start: 'top 80%'
							}
						}}
					></span>
				</div>
			</div>
		</div>
	</div>
</section>
