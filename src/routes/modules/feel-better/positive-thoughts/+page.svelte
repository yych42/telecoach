<script lang='ts'>
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import type { PositiveThoughtsSession } from '$lib/assessments/positive-thoughts/types'
  import LikertScale from '$lib/components/LikertScale.svelte'
  import { t } from '$lib/i18n/translations'
  import { db } from '$lib/local-db'
  import { uploadLocalDB } from '$lib/sync'

  const checklist: boolean[] = Array(14).fill(false) as boolean[]
  let assessmentRating = 0

  onMount(async () => {
    const loaded = await db.positiveThoughtsAssessments.orderBy('id').last()
    if (loaded) {
      // Update the checklist with the loaded data
      loaded.rawData.items.forEach((item, i) => {
        // console.log(`Setting ${i} to ${item}`);
        checklist[i] = item
      })

      assessmentRating = loaded.rawData.assessment_rating
    }
  })

  function saveResponses() {
    const session: PositiveThoughtsSession = {
      timestamp: new Date().toISOString(),
      items: checklist,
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

  async function addResult(session: PositiveThoughtsSession): Promise<number> {
    try {
      const id: number = (await db.positiveThoughtsAssessments.add({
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
  <h1 class='text-lg font-medium'>{$t('positive_thoughts.title')}</h1>
  <p class='pt-2'>{$t('positive_thoughts.content.1')}</p>
  <p class='pt-2'>{$t('positive_thoughts.content.2')}</p>
  <p class='pt-2'>{$t('positive_thoughts.content.3')}</p>
</div>

<div class='card my-4 border bg-slate-50 p-6 shadow-lg'>
  {#each $t('positive_thoughts.checklist') as item, i}
    <div class='flex items-start pt-4 first:pt-0'>
      <input
        id='checkbox-{i}'
        type='checkbox'
        bind:checked={checklist[i]}
        class='checkbox-info checkbox checkbox-sm mr-2'
      />
      <label class='leading-5' for='checkbox-{i}'>{item}</label>
    </div>
  {/each}
</div>

<LikertScale
  bind:selectedValue={assessmentRating}
  question={$t('positive_thoughts.assessment.question')}
  topLabels={$t('positive_thoughts.assessment.labels')}
/>

<div class='p-6'>
  <button on:click={saveResponses} class='btn btn-primary w-full'
  >{$t('common.button.save_and_go_home')}</button
  >
</div>
