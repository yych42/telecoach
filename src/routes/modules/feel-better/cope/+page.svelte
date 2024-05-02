<script lang='ts'>
  import { goto } from '$app/navigation'
  import type { CopeSession } from '$lib/assessments/cope/types'
  import AudioPlayer from '$lib/components/AudioPlayer.svelte'
  import LikertScale from '$lib/components/LikertScale.svelte'
  import { t } from '$lib/i18n/translations'
  import { db } from '$lib/local-db'
  import { uploadLocalDB } from '$lib/sync'

  let finishedPlaying = false
  let assessmentRating = 0

  function saveResponses() {
    const session: CopeSession = {
      timestamp: new Date().toISOString(),
      finished_playback: finishedPlaying,
      assessment_rating: assessmentRating,
    }

    addResult(session)
      .then(() => {
        uploadLocalDB().catch((error) => {
          console.error(error)
        })

        void goto('/')
      })
      .catch((error) => {
        console.error(error)
      })
  }

  async function addResult(session: CopeSession): Promise<number> {
    try {
      const id: number = (await db.copingAssessments.add({
        timestamp: new Date().toISOString(),
        rawData: session,
      })) as number

      return id
    }
    catch (error) {
      return -1
    }
  }
</script>

<div class='px-6'>
  <h1 class='text-lg font-medium'>{$t('cope.title')}</h1>
  <p class='pt-2'>{$t('cope.content.1')}</p>
  <h2 class='pt-4 font-medium'>{$t('cope.content.2.title')}</h2>
  <p class='pt-2'>{$t('cope.content.2.sentences')}</p>
  <h2 class='pt-4 font-medium'>{$t('cope.content.3.title')}</h2>
  <p class='pt-2'>{$t('cope.content.3.sentences')}</p>
  <h2 class='pt-4 font-medium'>{$t('cope.content.4.title')}</h2>
  <p class='pt-2'>{$t('cope.content.4.sentences')}</p>
</div>

<div class='my-4'>
  <AudioPlayer
    title={$t('cope.audio.title')}
    description={$t('cope.audio.description')}
    audioSrc={$t('cope.audio.path')}
    bind:finished={finishedPlaying}
  />
</div>

<LikertScale
  bind:selectedValue={assessmentRating}
  question={$t('cope.assessment.question')}
  topLabels={$t('cope.assessment.labels')}
/>

<div class='p-6'>
  <button on:click={saveResponses} class='btn btn-primary w-full'
  >{$t('common.button.save_and_go_home')}</button
  >
</div>
