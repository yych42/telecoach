<script lang="ts">
    import { t } from '$lib/i18n/translations'
    import RiskyUseCard from '$lib/components/content/home/RiskyUseCard.svelte'
    import SayNoCard from '$lib/components/content/home/SayNoCard.svelte'
    import FeelBetterCard from '$lib/components/content/home/FeelBetterCard.svelte'
    import JoinResearch from '$lib/components/JoinResearch.svelte'
    import EnvOnlyAlert from '$lib/components/EnvOnlyAlert.svelte'

    export let data
</script>

<div class="flex flex-col gap-y-6 px-6 sm:gap-y-10 lg:px-0">
    {#if !data.envExists}
        <EnvOnlyAlert />
    {:else}
        <JoinResearch />
    {/if}
    <RiskyUseCard />
    <SayNoCard />
    <FeelBetterCard />
    <div class="flex justify-between">
        <div>TeleCoach 2024</div>
        <a href="/manage-data">{$t('data.homescreen_prompt')}</a>
    </div>
</div>
