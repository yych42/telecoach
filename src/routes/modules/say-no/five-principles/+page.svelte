<script lang="ts">
	import { t } from '$lib/i18n/translations';
	import { db, type RefusalStrategiesAssessment } from '$lib/local-db';
	import type {
		RefusalStrategiesItem,
		FiveStrategiesSession,
		FiveStrategiesSelfHelpSolution,
		RefusalStrategiesEvaluationItem
	} from '$lib/assessments/refusal-strategies/types';
	import TipRating from '$lib/components/TipRating.svelte';
	import LikertScale from '$lib/components/LikertScale.svelte';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	function scrollTo(element: HTMLDivElement) {
		element.scrollIntoView({ behavior: 'smooth' });
	}

	export function initializeRefusalStrategiesItems(): RefusalStrategiesItem[] {
		let items: RefusalStrategiesItem[] = [];
		for (let i = 1; i <= 5; i++) {
			let content = $t(`five_strategies.strategy.${i}.content`);
			const item: RefusalStrategiesItem = {
				id: i,
				content: content,
				rating: -1
			};
			items.push(item);
		}
		console.log(items);
		return items;
	}

	export function initializeEvaluationItems(): RefusalStrategiesEvaluationItem[] {
		let items: RefusalStrategiesEvaluationItem[] = [];
		items.push({
			id: 1,
			content: $t(`five_strategies.strategies_evaluation.knowledge_question`),
			rating: -1
		});
		items.push({
			id: 2,
			content: $t(`five_strategies.strategies_evaluation.confidence_question`),
			rating: -1
		});

		return items;
	}

	export function initializeSelfHelpSolution(): FiveStrategiesSelfHelpSolution {
		return {
			content: ''
		};
	}

	let refusalStrategiesItems = initializeRefusalStrategiesItems();
	let refusalStrategiesEvaluationItems = initializeEvaluationItems();
	let selfHelpSolution = initializeSelfHelpSolution();

	onMount(async () => {
		const loaded = await db.fiveStrategiesAssessments.orderBy('id').last();
		if (loaded) {
			console.log(loaded);
			loaded.rawData.items.forEach((item, i) => {
				console.log(item);
				console.log(refusalStrategiesEvaluationItems[i]);
				refusalStrategiesEvaluationItems[i].rating = item.rating;
			});

			loaded.rawData.evaluation.forEach((evaluation, i) => {
				console.log(evaluation);
				refusalStrategiesEvaluationItems[i].rating = evaluation.rating;
			});

			selfHelpSolution.content = loaded.rawData.selfHelpSolution.content;
		}
	});

	function saveResponses() {
		const session: FiveStrategiesSession = {
			timestamp: new Date().toISOString(),
			items: refusalStrategiesItems,
			evaluation: refusalStrategiesEvaluationItems,
			selfHelpSolution: selfHelpSolution
		};

		addResult(session).then((_) => {
			goto('/');
		});
	}

	async function addResult(session: FiveStrategiesSession): Promise<number> {
		try {
			// Add the new friend!
			const id = await db.fiveStrategiesAssessments.add({
				timestamp: new Date().toISOString(),
				rawData: session
			});

			console.log(`Successfully added. Got id ${id}`);
			return id;
		} catch (error) {
			console.log(`Failed to add for ${session.timestamp}: ${error}`);
			return -1;
		}
	}
</script>

<svelte:head>
	<title>{$t(`common.title.five_principles`)} - TeleCoach</title>
</svelte:head>

<div class="px-6">
	<h1 class="text-lg font-semibold">
		{$t(`five_strategies.title`)}
	</h1>

	<p class="pt-2">{$t(`five_strategies.description`)} {@html $t(`five_strategies.instruction`)}</p>
</div>

<div class="py-2">
	{#each refusalStrategiesItems as item (item.id)}
		<TipRating
			bind:selectedValue={item.rating}
			content={$t(`five_strategies.strategy.${item.id}.content`)}
			caption={$t(`five_strategies.strategy.${item.id}.caption`)}
		/>
	{/each}
</div>

<p class="px-6">{$t(`five_strategies.strategy.practice_tip`)}</p>

<div class="py-2">
	<LikertScale
		bind:selectedValue={refusalStrategiesEvaluationItems[0].rating}
		question={$t(`five_strategies.strategies_evaluation.knowledge_question`)}
		topLabels={$t(`five_strategies.strategies_evaluation.knowledge_labels`)}
	/>
	<LikertScale
		bind:selectedValue={refusalStrategiesEvaluationItems[1].rating}
		question={$t(`five_strategies.strategies_evaluation.confidence_question`)}
		topLabels={$t(`five_strategies.strategies_evaluation.confidence_labels`)}
	/>
	{#if refusalStrategiesEvaluationItems[1].rating <= 3 && refusalStrategiesEvaluationItems[1].rating > 0}
		<div use:scrollTo class="mb-2">
			<label for="selfhelp" class="block text-sm font-medium leading-6 text-gray-900"
				>{$t(`five_strategies.strategies_evaluation.confidence_selfhelp`)}</label
			>
			<div class="mt-2">
				<textarea
					rows="4"
					name="selfhelp"
					id="selfhelp"
					value={selfHelpSolution.content}
					class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
				/>
			</div>
		</div>
	{/if}
</div>

<div class="p-6">
	<button on:click={saveResponses} class="btn btn-primary w-full"
		>{$t(`common.button.save_and_go_home`)}</button
	>
</div>
