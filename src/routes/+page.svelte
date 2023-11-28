<script>
	import RiskyUseCard from '$lib/components/content/home/RiskyUseCard.svelte';
	import SayNoCard from '$lib/components/content/home/SayNoCard.svelte';
	import FeelBetterCard from '$lib/components/content/home/FeelBetterCard.svelte';
	import JoinResearch from '$lib/components/JoinResearch.svelte';
</script>

<svelte:head>
	<title>TeleCoach</title>
</svelte:head>

<div class="flex flex-col sm:gap-y-10 gap-y-6 pb-10 px-6 lg:px-0">
	<JoinResearch />
	<RiskyUseCard />
	<SayNoCard />
	<FeelBetterCard />
	<div class="pb-10 text-center text-sm text-slate-400 font-medium cursor-default select-none">
		TeleCoach 2023
	</div>
</div>
