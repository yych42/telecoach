<script lang="ts">
	import '../app.postcss';
	import Navbar from '$lib/components/Navbar.svelte';
</script>

<div class="mx-auto max-w-md">
	<Navbar />
	<slot />
</div>
