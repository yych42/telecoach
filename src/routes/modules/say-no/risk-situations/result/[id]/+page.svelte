<script lang="ts">
    import { onMount } from 'svelte'
    import type { PageData } from './$types'
    import { getResults } from '$lib/assessments/aase12/aase'
    import type { AASE12Assessment } from '$lib/utils/database-types'
    import { t } from '$lib/i18n/translations'
    import { paths } from '$lib/paths'
    import { ClientSideDatabase } from '$lib/utils/database'
    import HomeButton from '$lib/components/HomeButton.svelte'

    export let data: PageData

    let queriedResult: AASE12Assessment | null = null

    onMount(async () => {
        try {
            const db = ClientSideDatabase.getInstance()
            queriedResult = await getResults(data.id)

            await db.upload()
        } catch (error) {
            console.error(error)
        }
    })

    function toSnakeCase(str: string) {
        // To small caps
        str = str.toLowerCase()
        // Replace spaces with underscores
        str = str.replace(/ /g, '_')
        return str
    }
</script>

<h1 class="text-lg font-semibold">
    {$t('risk_situations.title')}
</h1>

{#if queriedResult != null}
    {#if queriedResult.feedback.high.length === 4}
        <p>
            {$t(
                'risk_situations.assessment.result.scenario.AASE_tied.confident'
            )}
        </p>
    {:else if queriedResult.feedback.low.length === 4}
        <p>
            {$t('risk_situations.assessment.result.scenario.AASE_tied.unsure')}
        </p>
    {:else}
        <!-- A list of most confident areas -->
        <div class="rounded-2xl border border-green-300 bg-green-200 px-2">
            <p class="px-1 py-2 font-mono text-xs font-medium uppercase text-green-700">
                {$t(
                    'risk_situations.assessment.result.scenario.AASE_top_safe.title'
                )}
            </p>
            <ul>
                {#each queriedResult.feedback.high as item}
                    <li
                        class="list-inside list-disc rounded-xl bg-green-50 text-green-700 px-4 py-2 mb-2"
                    >
                        {$t(
                            `risk_situations.assessment.result.scenario.AASE_top_safe.alts.${toSnakeCase(item)}`
                        )}
                    </li>
                {/each}
            </ul>
        </div>

        <!-- A list of least confident areas -->
        <div class="rounded-2xl border border-yellow-200 bg-yellow-100 px-2">
            <p class="px-1 py-2 font-mono text-xs font-medium uppercase text-yellow-700">
                {$t(
                    'risk_situations.assessment.result.scenario.AASE_top_risk.title'
                )}
            </p>
            <ul>
                {#each queriedResult.feedback.low as item}
                    <li
                        class="list-inside list-disc rounded-xl bg-yellow-50 text-yellow-700 px-4 py-2 mb-2"
                    >
                        {$t(
                            `risk_situations.assessment.result.scenario.AASE_top_risk.alts.${toSnakeCase(item)}`
                        )}
                    </li>
                {/each}
            </ul>
        </div>
    {/if}
    <!-- Module recommendation -->
    <p>
        {$t(
            `risk_situations.assessment.result.linksTitle.${
                queriedResult.feedback.low.length > 1 ? 'plural' : 'singular'
            }`
        )}
    </p>
    {#each queriedResult.feedback.low as item}
        {#if item === 'Craving and Urges'}
            <a
                class="flex rounded-md border-2 border-lime-100 bg-lime-100 p-4 transition-colors hover:border-lime-300"
                href={paths.modules.feelBetter.cope}
            >
                <svg
                    class="mr-3 size-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>{$t(
                    'risk_situations.assessment.result.links.craving_and_urges.title'
                )}
                <svg
                    class="ml-auto size-6 stroke-current text-lime-400"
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
        {:else if item === 'Negative Affect'}
            <a
                class="flex rounded-md border-2 border-lime-100 bg-lime-100 p-4 transition-colors hover:border-lime-300"
                href={paths.modules.feelBetter.positiveThoughts}
            >
                <svg
                    class="mr-3 size-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
                {$t(
                    'risk_situations.assessment.result.links.negative_affect.title'
                )}
                <svg
                    class="ml-auto size-6 stroke-current text-lime-400"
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
        {:else if item === 'Physical and Other concerns'}
            <a
                class="flex rounded-md border-2 border-lime-100 bg-lime-100 p-4 transition-colors hover:border-lime-300"
                href={paths.modules.feelBetter.relaxation}
            >
                <svg
                    class="mr-3 size-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
                {$t(
                    'risk_situations.assessment.result.links.physical_and_other_concerns.title'
                )}
                <svg
                    class="ml-auto size-6 stroke-current text-lime-400"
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
        {:else if item === 'Social Positive'}
            <a
                class="flex rounded-lg border-2 border-yellow-100 bg-yellow-100 p-4 transition-colors hover:border-yellow-300"
                href={paths.modules.sayNo.fivePrinciples}
            >
                <svg
                    class="mr-3 size-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
                {$t(
                    'risk_situations.assessment.result.links.social_positive.title'
                )}
                <svg
                    class="ml-auto size-6 stroke-current text-yellow-400"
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
        {/if}
    {/each}
    <HomeButton />
{/if}
