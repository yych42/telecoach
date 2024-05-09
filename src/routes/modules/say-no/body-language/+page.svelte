<script lang="ts">
    import { t } from '$lib/i18n/translations'
    import type {
        BodyLanguageItem,
        BodyLanguageSelfHelpSolution,
        BodyLanguageSession
    } from '$lib/assessments/body-language/types'
    import LikertScale from '$lib/components/LikertScale.svelte'
    import { goto } from '$app/navigation'
    import { ClientSideDatabase } from '$lib/utils/database'

    const db = ClientSideDatabase.getInstance()

    const items: BodyLanguageItem[] = [
        {
            id: 1,
            value: -1
        },
        {
            id: 2,
            value: -1
        }
    ]

    const selfHelpSolution: BodyLanguageSelfHelpSolution = {
        id: 1,
        value: ''
    }

    function saveResponses() {
        const session: BodyLanguageSession = {
            timestamp: new Date().toISOString(),
            items,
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

    async function addResult(session: BodyLanguageSession): Promise<number> {
        try {
            const id = await db.create('bodyLanguageAssessments', {
                timestamp: new Date().toISOString(),
                rawData: session
            })

            return id
        } catch (error) {
            return -1
        }
    }

    function scrollTo(element: HTMLDivElement) {
        element.scrollIntoView({ behavior: 'smooth' })
    }
</script>

<h1 class="text-lg font-semibold">
    {$t('body_language.title')}
</h1>

<p>{$t('body_language.content.1')}</p>
<p>{$t('body_language.content.2')}</p>
<p>{$t('body_language.content.3')}</p>

<LikertScale
    maxLabel={$t('body_language.assessment.1.labels.max')}
    minLabel={$t('body_language.assessment.1.labels.min')}
    question={$t('body_language.assessment.1.question')}
    bind:selectedValue={items[0].value}
/>
<LikertScale
    maxLabel={$t('body_language.assessment.2.labels.max')}
    minLabel={$t('body_language.assessment.2.labels.min')}
    question={$t('body_language.assessment.2.question')}
    bind:selectedValue={items[1].value}
/>
{#if items[1].value <= 3 && items[1].value > 0}
    <div use:scrollTo>
        <label
            class="block text-sm font-medium leading-6 text-gray-900"
            for="selfhelp"
        >
            {$t('body_language.assessment.3')}
        </label>
        <textarea
            id="selfhelp"
            name="selfhelp"
            class="mt-2 block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            rows="4"
            bind:value={selfHelpSolution.value}
        />
    </div>
{/if}

<button class="btn btn-primary w-full" on:click={saveResponses}>
    {$t('common.button.save_and_go_home')}
</button>
