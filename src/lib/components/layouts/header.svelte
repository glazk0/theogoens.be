<script lang="ts">
	import { page } from '$app/state';

	import { onClickOutside } from 'runed';

	import { IsMobile } from '$lib/hooks/is-mobile.svelte';
	import { cn } from '$lib/utils';

	let container = $state<HTMLElement>();

	let isMenuOpen = $state(false);
	let isScrolling = $state(false);

	const isMobile = new IsMobile();

	const navigation = [
		{ label: 'About', href: '#about' },
		{ label: 'Works', href: '#works' },
		{ label: 'Skills', href: '#skills' },
		{ label: 'Contact', href: '#contact' }
	];

	onClickOutside(
		() => container,
		() => (isMenuOpen = false)
	);

	$effect(() => {
		if (isMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	});

	$effect(() => {
		if (!isMobile.current) return;

		let lastScrollTop = 0;

		const onScroll = () => {
			const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
			const windowHeight = window.innerHeight;
			const documentHeight = document.documentElement.scrollHeight;

			const isAtBottom = scrollTop + windowHeight >= documentHeight - 10;

			isScrolling = scrollTop > lastScrollTop && scrollTop > 50 && !isAtBottom;
			lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
		};

		window.addEventListener('scroll', onScroll, { passive: true });

		return () => {
			window.removeEventListener('scroll', onScroll);
		};
	});

	$effect(() => {
		if (!isMobile.current) {
			isMenuOpen = false;
		}
	});

	$effect(() => {
		page.url;
		isMenuOpen = false;
	});
</script>

<header
	bind:this={container}
	class={cn('fixed right-0 left-0 z-50 border-black/10 bg-background/90 backdrop-blur-sm', {
		'bottom-0 border-t': isMobile.current,
		'top-0 border-b': !isMobile.current,
		'bg-background': isMenuOpen,
		hidden: isScrolling && !isMenuOpen
	})}
>
	<nav class="container mx-auto flex items-center justify-between px-6 py-4">
		<a href="/" class="flex items-center gap-2 text-xl font-bold tracking-tight md:text-2xl">
			<span class="inline-block h-4 w-4 bg-blue"></span>
			THÉO GOENS
		</a>

		<ul class="hidden items-center gap-8 md:flex">
			{#each navigation as { label, href } (href)}
				<li>
					<a
						{href}
						class={cn(
							'text-sm font-medium tracking-wide uppercase transition-colors hover:text-blue',
							{
								'text-blue': page.url.hash === href
							}
						)}
					>
						{label}
					</a>
				</li>
			{/each}
		</ul>

		<button
			class="flex flex-col gap-1.5 md:hidden"
			onclick={() => (isMenuOpen = !isMenuOpen)}
			aria-label="Toggle menu"
		>
			<span
				class={cn(`h-0.5 w-6 bg-black transition-transform`, {
					'translate-y-2 rotate-45': isMenuOpen
				})}
			></span>
			<span
				class={cn(`h-0.5 w-6 bg-black transition-opacity`, {
					'opacity-0': isMenuOpen
				})}
			></span>
			<span
				class={cn(`h-0.5 w-6 bg-black transition-transform`, {
					'-translate-y-2 -rotate-45': isMenuOpen
				})}
			></span>
		</button>
	</nav>

	{#if isMenuOpen}
		<div
			class={cn('absolute right-0 bottom-full left-0 border-b border-black/10 md:hidden', {
				'border-0 bg-background': isMenuOpen
			})}
		>
			<ul class="container mx-auto flex flex-col gap-4 px-6 py-4">
				{#each navigation as { label, href } (href)}
					{@const isActive = page.url.hash === href}
					<li>
						<a
							{href}
							class={cn(
								'block py-2 text-lg font-medium tracking-wide uppercase transition-colors hover:text-blue',
								{
									'text-blue': isActive
								}
							)}
						>
							{label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</header>
