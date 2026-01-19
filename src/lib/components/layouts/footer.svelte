<script>
	import { links } from '$lib/components/sections/contact.svelte';
	import { START_YEAR } from '$lib/constants';

	const year = $derived.by(() => {
		const currentYear = new Date().getFullYear();
		return currentYear > START_YEAR ? `${START_YEAR} - ${currentYear}` : `${START_YEAR}`;
	});
</script>

<footer class="mb-12 border-t border-black/10 py-12 sm:mb-0">
	<div class="container mx-auto px-6">
		<div class="grid grid-cols-1 gap-8 sm:grid-cols-3">
			<div class="space-y-4">
				<div class="flex items-center gap-3">
					<span class="h-4 w-4 bg-blue"></span>
					<span class="text-lg font-bold tracking-tight">THÉO GOENS</span>
				</div>
				<p class="flex flex-col text-sm leading-relaxed text-muted">
					<span> Freelance Web Developer </span>
					<span> Creating bold digital experience </span>
				</p>
				<div class="flex items-center gap-3">
					<span class="h-3 w-3 bg-red"></span>
					<span class="h-3 w-3 bg-blue"></span>
					<span class="h-3 w-3 bg-yellow"></span>
					<span class="h-3 w-3 bg-orange"></span>
				</div>
			</div>

			<div class="space-y-4">
				<h3 class="text-sm font-semibold tracking-widest uppercase">Legal</h3>
				<nav class="space-y-2">
					<a href="/privacy" class="block text-sm text-muted transition-colors hover:text-black">
						Privacy Policy
					</a>
					<a href="/terms" class="block text-sm text-muted transition-colors hover:text-black">
						Terms of Service
					</a>
					<a
						href="/confidentiality"
						class="block text-sm text-muted transition-colors hover:text-black"
					>
						Confidentiality
					</a>
				</nav>
			</div>

			<div class="space-y-4">
				<h3 class="text-sm font-semibold tracking-widest uppercase">Contact</h3>
				<div class="space-y-2 text-sm text-muted">
					<p>THÉO GOENS</p>
					<a href="mailto:hello@theogoens.be" class="block transition-colors hover:text-black">
						hello@theogoens.be
					</a>
					<p>BE1028970456</p>
					<div class="flex items-center gap-2 pt-2">
						{#each links as { href, icon: Icon }}
							<a
								{href}
								class="border border-current p-2 transition-all duration-300 hover:border-black hover:text-black"
								target={href.startsWith('http') ? '_blank' : undefined}
								rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
							>
								<Icon class="h-4 w-4" />
							</a>
						{/each}
					</div>
				</div>
			</div>
		</div>

		<div class="mt-12 border-t border-black/10 pt-8">
			<div class="flex flex-col items-center justify-between gap-4 md:flex-row">
				<div class="flex items-center gap-4 text-sm text-muted">
					<span>© {year} Théo Goens. All rights reserved.</span>
					<span class="hidden md:block">•</span>
					<span class="hidden md:block">🇧🇪 Based in Liège, Belgium</span>
				</div>

				<div class="flex items-center gap-2">
					<span class="text-xs tracking-wider text-muted uppercase">Made with</span>
					<div class="flex items-center gap-1">
						<span class="h-2 w-2 bg-red"></span>
						<span class="h-2 w-2 bg-blue"></span>
						<span class="h-2 w-2 bg-yellow"></span>
						<span class="h-2 w-2 bg-orange"></span>
					</div>
				</div>
			</div>
		</div>
	</div>
</footer>
