<script lang="ts">
	import { t } from '$lib/i18n/translations';
	import RiskyUseCard from '$lib/components/content/home/RiskyUseCard.svelte';
	import SayNoCard from '$lib/components/content/home/SayNoCard.svelte';
	import FeelBetterCard from '$lib/components/content/home/FeelBetterCard.svelte';
	import JoinResearch from '$lib/components/JoinResearch.svelte';
</script>

<div class="flex flex-col sm:gap-y-10 gap-y-6 pb-10 px-6 lg:px-0">
	<JoinResearch />

	<RiskyUseCard />
	<SayNoCard />
	<FeelBetterCard />
	<div class="pb-10 flex justify-between"><div>TeleCoach 2024</div><a href="/manage-data">{$t('data.homescreen_prompt')}</a></div>
</div>
