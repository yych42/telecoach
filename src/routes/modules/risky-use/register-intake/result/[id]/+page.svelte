<script lang="ts">
	import { getResults } from '$lib/assessments/tlfb/tlfb';
	import type { TLFBSevenDayDrinks } from '$lib/local-db';
	import TLFBResult from '$lib/components/content/risky-use/tlfb/TLFBResult.svelte';
	import { onMount } from 'svelte';
	import { uploadLocalDB } from '$lib/sync';
	import type { PageData } from './$types';

	export let data: PageData;

	let queriedResult: TLFBSevenDayDrinks | null = null;

	onMount(async () => {
		try {
			queriedResult = await getResults(data.id);

			uploadLocalDB();
		} catch (error) {
			console.error(error);
		}
	});
</script>

{#if queriedResult != null}
	<TLFBResult record={queriedResult} />
{/if}
