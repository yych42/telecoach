<script lang="ts">
    import type { TLFBSevenDayDrinks } from '$lib/utils/database-types'
    import { t } from '$lib/i18n/translations'
    import { paths } from '$lib/paths'
    import HomeButton from '$lib/components/HomeButton.svelte'

    export let record: TLFBSevenDayDrinks
</script>

<p class="text-sm">
    {$t('register_intake.result.title.your_result')}
</p>
<h1 class="text-lg font-semibold">
    {record.drinks}
    {$t('register_intake.result.title.standard_glass')}
</h1>

<div
    class="{record.drinks > 10
        ? 'bg-red-100'
        : 'bg-green-100'} mt-2 rounded-md p-4"
>
    <p class="font-semibold">
        {record.drinks > 10
            ? $t(
                'register_intake.result.risk_levels.new_se_guideline.high.title'
            )
            : $t(
                'register_intake.result.risk_levels.new_se_guideline.low.title'
            )}
    </p>
    <p class="mt-2">
        {record.drinks > 10
            ? $t(
                'register_intake.result.risk_levels.new_se_guideline.high.desc'
            )
            : $t(
                'register_intake.result.risk_levels.new_se_guideline.low.desc'
            )}
    </p>
</div>

<p>
    {$t('register_intake.result.description.new_se_guideline')}
</p>

<a
    class="btn btn-primary w-full"
    href={paths.modules.riskyUse.hazardousDrinking}
>
    {$t('register_intake.result.learn_more')}
    <svg
        class="size-3 overflow-x-hidden"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
</a>

<HomeButton />
