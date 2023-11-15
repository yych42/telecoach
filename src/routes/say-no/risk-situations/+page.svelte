<script lang="ts">
	import { t } from '$lib/i18n/translations';
	import LikertScale from '$lib/components/LikertScale.svelte';

	let aase_items: Record<number, number> = {
		1: -1,
		2: -1,
		3: -1,
		4: -1,
		5: -1,
		6: -1,
		7: -1,
		8: -1,
		9: -1,
		10: -1,
		11: -1,
		12: -1
	};

	function canDisplayItem(index: number) {
		// Check if all previous items are filled out
		for (let i = 1; i < index; i++) {
			if (aase_items[i] === -1) {
				return false;
			}
		}
		return true;
	}

	// Print the updated value of the LikertScale to the console
	$: console.log(aase_items);
</script>

<div class="px-6 flex flex-col space-y-4 pb-6">
	<p>{$t('risk_situations.assessment.AASE_risk_survey.header')}</p>

	{#each Object.keys(aase_items) as key (key)}
		{#if canDisplayItem(Number(key))}
			<LikertScale
				question={$t(`risk_situations.assessment.AASE_risk_survey.${key}.title`)}
				topLabels={$t(`risk_situations.assessment.AASE_risk_survey.${key}.labels`)}
				bind:selectedValue={aase_items[key]}
			/>
		{/if}
	{/each}
</div>
