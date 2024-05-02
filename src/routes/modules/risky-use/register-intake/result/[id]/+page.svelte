<script lang='ts'>
  import { onMount } from 'svelte'
  import type { PageData } from './$types'
  import { getResults } from '$lib/assessments/tlfb/tlfb'
  import type { TLFBSevenDayDrinks } from '$lib/local-db'
  import TLFBResult from '$lib/components/content/risky-use/tlfb/TLFBResult.svelte'
  import { uploadLocalDB } from '$lib/sync'

  export let data: PageData

  let queriedResult: TLFBSevenDayDrinks | null = null

  onMount(async () => {
    try {
      queriedResult = await getResults(data.id)

      await uploadLocalDB()
    }
    catch (error) {
      console.error(error)
    }
  })
</script>

{#if queriedResult != null}
  <TLFBResult record={queriedResult} />
{/if}
