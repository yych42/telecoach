<script>
	import { getResults } from '$lib/assessments/tlfb/tlfb';
	import TLFBResult from '$lib/components/content/risky-use/tlfb/TLFBResult.svelte';
	import { onMount } from 'svelte';

	/** @type {import('./$types').PageData} */
	export let data;

	let queriedResult = null;

	onMount(async () => {
		const results = await getResults(data.id);
		console.log(results);

		// Check if the returned results is an array of exactly 1 item, and retrieve that item
		if (Array.isArray(results) && results.length === 1) {
			queriedResult = results[0];
		}
	});
</script>

{#if queriedResult != null}
	<TLFBResult record={queriedResult} />
{/if}
