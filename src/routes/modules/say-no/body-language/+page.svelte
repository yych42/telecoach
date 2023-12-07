<script lang="ts">
	import { t } from '$lib/i18n/translations';
	import type {
		BodyLanguageItem,
		BodyLanguageSelfHelpSolution,
		BodyLanguageSession
	} from '$lib/assessments/body-language/types';
	import LikertScale from '$lib/components/LikertScale.svelte';
	import { goto } from '$app/navigation';
	import { db } from '$lib/local-db';
	import { onMount } from 'svelte';

	let items: BodyLanguageItem[] = [
		{
			id: 1,
			value: -1
		},
		{
			id: 2,
			value: -1
		}
	];

	let selfHelpSolution: BodyLanguageSelfHelpSolution = {
		id: 1,
		value: ''
	};

	onMount(async () => {
		const loaded = await db.bodyLanguageAssessments.orderBy('id').last();
		if (loaded) {
			loaded.rawData.items.forEach((item, i) => {
				console.log(`Setting ${i} to ${item}`);
				items[i].value = item.value;
			});

			selfHelpSolution.value = loaded.rawData.selfHelpSolution.value;
		}
	});

	function saveResponses() {
		const session: BodyLanguageSession = {
			timestamp: new Date().toISOString(),
			items: items,
			selfHelpSolution: selfHelpSolution
		};

		addResult(session).then((_) => {
			goto('/');
		});
	}

	async function addResult(session: BodyLanguageSession): Promise<number> {
		try {
			// Add the new friend!
			const id = await db.bodyLanguageAssessments.add({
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

	function scrollTo(element: HTMLDivElement) {
		element.scrollIntoView({ behavior: 'smooth' });
	}
</script>

<svelte:head>
	<title>{$t(`common.title.body_language`)} - TeleCoach</title>
</svelte:head>

<div class="px-6">
	<h1 class="text-lg font-semibold">
		{$t(`body_language.title`)}
	</h1>

	<p class="pt-2">{@html $t(`body_language.content.1`)}</p>
	<p class="pt-2">{@html $t(`body_language.content.2`)}</p>
	<p class="pt-2">{@html $t(`body_language.content.3`)}</p>
</div>

<div class="py-2">
	<LikertScale
		bind:selectedValue={items[0].value}
		question={$t(`body_language.assessment.1.question`)}
		topLabels={$t(`body_language.assessment.1.labels`)}
	/>
	<LikertScale
		bind:selectedValue={items[1].value}
		question={$t(`body_language.assessment.2.question`)}
		topLabels={$t(`body_language.assessment.2.labels`)}
	/>
	{#if items[1].value <= 3 && items[1].value > 0}
		<div use:scrollTo class="mb-2">
			<label for="selfhelp" class="block text-sm font-medium leading-6 text-gray-900"
				>{$t(`body_language.assessment.3`)}</label
			>
			<div class="mt-2">
				<textarea
					rows="4"
					name="selfhelp"
					id="selfhelp"
					bind:value={selfHelpSolution.value}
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
