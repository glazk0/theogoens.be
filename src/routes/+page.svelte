<script lang="ts">
	import { animate } from '$lib/actions/animate';
	import About from '$lib/components/sections/about.svelte';
	import Contact from '$lib/components/sections/contact.svelte';
	import Hero from '$lib/components/sections/hero.svelte';
	import Skills from '$lib/components/sections/skills.svelte';
	import Work from '$lib/components/sections/works.svelte';
</script>

<div
	use:animate={{
		type: 'from',
		opacity: 0,
		duration: 0.8,
		ease: 'power2.out'
	}}
>
	<Hero />
	<About />
	<Skills />
	<Work />
	<Contact />
</div>
