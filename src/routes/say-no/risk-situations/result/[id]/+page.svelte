<script lang="ts">
	import { getResults } from '$lib/assessments/aase12/aase';
	import { onMount } from 'svelte';
	import type { AASE12Assessment } from '$lib/local-db';
	import type { PageData } from './$types';
	import { t } from '$lib/i18n/translations';

	export let data: PageData;

	let queriedResult: AASE12Assessment | null = null;

	onMount(async () => {
		const results = await getResults(data.id);
		console.log(results);

		// Check if the returned results is an array of exactly 1 item, and retrieve that item
		if (Array.isArray(results) && results.length === 1) {
			queriedResult = results[0];
		}
	});

	function toSnakeCase(str: string) {
		// To small caps
		str = str.toLowerCase();
		// Replace spaces with underscores
		str = str.replace(/ /g, '_');
		return str;
	}
</script>

<div class="px-6">
	<p class="text-lg font-semibold">{$t('risk_situations.title')}</p>
</div>
{#if queriedResult != null}
	{#if queriedResult.feedback.high.length == 4}
		<p>{$t(`risk_situations.assessment.result.scenario.AASE_tied.confident`)}</p>
	{:else if queriedResult.feedback.low.length == 4}
		<p>{$t(`risk_situations.assessment.result.scenario.AASE_tied.unsure`)}</p>
	{:else}
		<div class="rounded-2xl px-2 bg-green-200 border border-green-300">
			<p class="py-2 px-1 text-xs font-mono font-medium uppercase text-green-700">
				{$t(`risk_situations.assessment.result.scenario.AASE_top_safe.title`)}
			</p>
			<ul>
				{#each queriedResult.feedback.high as item}
					<li class="mb-2 rounded-xl list-disc list-inside px-4 py-2 bg-green-50 text-green-700">
						{$t(
							`risk_situations.assessment.result.scenario.AASE_top_safe.alts.${toSnakeCase(item)}`
						)}
					</li>
				{/each}
			</ul>
		</div>

		<div class="rounded-2xl px-2 bg-yellow-100 border border-yellow-200">
			<p class="py-2 px-1 text-xs font-mono font-medium uppercase text-yellow-700">
				{$t(`risk_situations.assessment.result.scenario.AASE_top_risk.title`)}
			</p>
			<ul>
				{#each queriedResult.feedback.low as item}
					<li class="mb-2 rounded-xl list-disc list-inside px-4 py-2 bg-yellow-50 text-yellow-700">
						{$t(
							`risk_situations.assessment.result.scenario.AASE_top_risk.alts.${toSnakeCase(item)}`
						)}
					</li>
				{/each}
			</ul>
		</div>
	{/if}
{/if}
