<script lang="ts">
	import './layout.css';

	import type { LayoutProps } from './$types';

	import Footer from '$lib/components/layouts/footer.svelte';
	import Header from '$lib/components/layouts/header.svelte';

	let { children }: LayoutProps = $props();
</script>

<Header />
{@render children()}
<Footer />
