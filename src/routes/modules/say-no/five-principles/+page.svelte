<script lang="ts">
    import { t } from '$lib/i18n/translations'
    import type {
        FiveStrategiesSelfHelpSolution,
        FiveStrategiesSession,
        RefusalStrategiesEvaluationItem,
        RefusalStrategiesItem
    } from '$lib/assessments/refusal-strategies/types'
    import TipRating from '$lib/components/TipRating.svelte'
    import LikertScale from '$lib/components/LikertScale.svelte'
    import { goto } from '$app/navigation'
    import { ClientSideDatabase } from '$lib/utils/database'

    const db = ClientSideDatabase.getInstance()

    function scrollTo(element: HTMLDivElement) {
        element.scrollIntoView({ behavior: 'smooth' })
    }

    export function initRefusalStrategiesItems(): RefusalStrategiesItem[] {
        const items: RefusalStrategiesItem[] = []
        for (let i: number = 1; i <= 5; i++) {
            const content: string = $t(
                `five_strategies.strategy.${i}.content`
            ) as string
            const item: RefusalStrategiesItem = {
                id: i,
                content,
                rating: -1
            }
            items.push(item)
        }
        return items
    }

    export function initEvaluationItems(): RefusalStrategiesEvaluationItem[] {
        const items: RefusalStrategiesEvaluationItem[] = []
        items.push({
            id: 1,
            content: $t(
                'five_strategies.strategies_evaluation.knowledge_question'
            ) as string,
            rating: -1
        })
        items.push({
            id: 2,
            content: $t(
                'five_strategies.strategies_evaluation.confidence_question'
            ) as string,
            rating: -1
        })

        return items
    }

    export function initSelfHelpSolution(): FiveStrategiesSelfHelpSolution {
        return {
            content: ''
        }
    }

    const refusalStrategiesItems = initRefusalStrategiesItems()
    const refusalStrategiesEvaluationItems = initEvaluationItems()
    const selfHelpSolution = initSelfHelpSolution()

    function saveResponses() {
        const session: FiveStrategiesSession = {
            timestamp: new Date().toISOString(),
            items: refusalStrategiesItems,
            evaluation: refusalStrategiesEvaluationItems,
            selfHelpSolution
        }

        addResult(session)
            .then(() => {
                db.upload().catch((error) => {
                    throw error
                })

                void goto('/')
            })
            .catch((error) => {
                console.error(error)
            })
    }

    async function addResult(session: FiveStrategiesSession): Promise<number> {
        try {
            const id = await db.create('fiveStrategiesAssessments', {
                timestamp: new Date().toISOString(),
                rawData: session
            })

            return id
        } catch (error) {
            return -1
        }
    }
</script>

<h1 class="text-lg font-semibold">
    {$t('five_strategies.title')}
</h1>

<p>
    {$t('five_strategies.description')}
    {$t('five_strategies.instruction')}
</p>

<div>
    {#each refusalStrategiesItems as item (item.id)}
        <TipRating
            caption={$t(`five_strategies.strategy.${item.id}.caption`)}
            content={$t(`five_strategies.strategy.${item.id}.content`)}
            bind:selectedValue={item.rating}
        />
    {/each}
</div>

<p>{$t('five_strategies.strategy.practice_tip')}</p>

<LikertScale
    maxLabel={$t('five_strategies.strategies_evaluation.knowledge_labels.max')}
    minLabel={$t('five_strategies.strategies_evaluation.knowledge_labels.min')}
    question={$t('five_strategies.strategies_evaluation.knowledge_question')}
    bind:selectedValue={refusalStrategiesEvaluationItems[0].rating}
/>
<LikertScale
    maxLabel={$t('five_strategies.strategies_evaluation.confidence_labels.max')}
    minLabel={$t('five_strategies.strategies_evaluation.confidence_labels.min')}
    question={$t('five_strategies.strategies_evaluation.confidence_question')}
    bind:selectedValue={refusalStrategiesEvaluationItems[1].rating}
/>
{#if refusalStrategiesEvaluationItems[1].rating <= 3 && refusalStrategiesEvaluationItems[1].rating > 0}
    <div use:scrollTo>
        <label
            class="block text-sm font-medium leading-6 text-gray-900"
            for="selfhelp"
        >
            {$t('five_strategies.strategies_evaluation.confidence_selfhelp')}
        </label>
        <div class="mt-2">
            <textarea
                id="selfhelp"
                name="selfhelp"
                class="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                rows="4"
                value={selfHelpSolution.content}
            />
        </div>
    </div>
{/if}

<button class="btn btn-primary w-full" on:click={saveResponses}>
    {$t('common.button.save_and_go_home')}
</button>
