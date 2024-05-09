<script lang="ts">
    import autoAnimate from '@formkit/auto-animate'
    import { t } from '$lib/i18n/translations'
    import LikertScale from '$lib/components/LikertScale.svelte'
    import {
        addResult,
        createAASE12Session,
        runAASEAnalysis
    } from '$lib/assessments/aase12/aase'
    import { goto } from '$app/navigation'
    import { paths } from '$lib/paths'

    const aase_items = [
        { id: 1, value: -1 },
        { id: 2, value: -1 },
        { id: 3, value: -1 },
        { id: 4, value: -1 },
        { id: 5, value: -1 },
        { id: 6, value: -1 },
        { id: 7, value: -1 },
        { id: 8, value: -1 },
        { id: 9, value: -1 },
        { id: 10, value: -1 },
        { id: 11, value: -1 },
        { id: 12, value: -1 }
    ]

    function canDisplayItem(index: number) {
        // Check if all previous items are filled out
        for (let i = 0; i < index - 1; i++)
            if (aase_items[i].value === -1) return false

        return true
    }

    function scrollTo(element: HTMLDivElement) {
        element.scrollIntoView({ behavior: 'smooth' })
    }

    $: if (aase_items.every(item => item.value !== -1)) {
        const session = createAASE12Session(aase_items)
        const feedback = runAASEAnalysis(session)
        addResult(session, feedback)
            .then((id) => {
                if (id !== -1)
                    void goto(
                        paths.modules.sayNo.riskSituationsResultPrefix + id
                    )
            })
            .catch((error) => {
                console.error(error)
            })
    }
</script>

<p class="text-lg font-semibold">{$t('risk_situations.title')}</p>
<p class="pb-4">
    {$t('risk_situations.assessment.AASE_risk_survey.description')}
</p>

<p>{$t('risk_situations.assessment.AASE_risk_survey.header')}</p>
<div class="flex flex-col space-y-4" use:autoAnimate>
    {#each aase_items as item (item.id)}
        {#if canDisplayItem(item.id)}
            <div use:scrollTo>
                <LikertScale
                    maxLabel={$t(
                        `risk_situations.assessment.AASE_risk_survey.labels.max`
                    )}
                    midLabel={$t(
                        `risk_situations.assessment.AASE_risk_survey.labels.mid`
                    )}
                    minLabel={$t(
                        `risk_situations.assessment.AASE_risk_survey.labels.min`
                    )}
                    question={$t(
                        `risk_situations.assessment.AASE_risk_survey.${item.id}.title`
                    )}
                    bind:selectedValue={item.value}
                />
            </div>
        {/if}
    {/each}
</div>
