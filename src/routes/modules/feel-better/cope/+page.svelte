<script lang="ts">
    import { goto } from '$app/navigation'
    import type { CopeSession } from '$lib/assessments/cope/types'
    import AudioPlayer from '$lib/components/AudioPlayer.svelte'
    import LikertScale from '$lib/components/LikertScale.svelte'
    import { t } from '$lib/i18n/translations'
    import { ClientSideDatabase } from '$lib/utils/database'

    const db = ClientSideDatabase.getInstance()

    let finishedPlaying = false
    let assessmentRating = 0

    function saveResponses() {
        const session: CopeSession = {
            timestamp: new Date().toISOString(),
            finished_playback: finishedPlaying,
            assessment_rating: assessmentRating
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

    async function addResult(session: CopeSession): Promise<number> {
        try {
            const id = await db.create('copingAssessments', {
                timestamp: new Date().toISOString(),
                rawData: session
            })

            return id
        } catch (error) {
            return -1
        }
    }
</script>

<h1 class="text-lg font-medium">{$t('cope.title')}</h1>
<p>{$t('cope.content.1')}</p>
<h2 class="pt-2 font-medium">{$t('cope.content.2.title')}</h2>
<p>{$t('cope.content.2.sentences')}</p>
<h2 class="pt-2 font-medium">{$t('cope.content.3.title')}</h2>
<p>{$t('cope.content.3.sentences')}</p>
<h2 class="pt-2 font-medium">{$t('cope.content.4.title')}</h2>
<p>{$t('cope.content.4.sentences')}</p>

<AudioPlayer
    audioSrc={$t('cope.audio.path')}
    description={$t('cope.audio.description')}
    title={$t('cope.audio.title')}
    bind:finished={finishedPlaying}
/>

<LikertScale
    maxLabel={$t('cope.assessment.labels.max')}
    minLabel={$t('cope.assessment.labels.min')}
    question={$t('cope.assessment.question')}
    bind:selectedValue={assessmentRating}
/>

<button class="btn btn-primary w-full" on:click={saveResponses}>
    {$t('common.button.save_and_go_home')}
</button>
