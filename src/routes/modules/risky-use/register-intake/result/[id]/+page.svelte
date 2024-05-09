<script lang="ts">
    import { onMount } from 'svelte'
    import type { PageData } from './$types'
    import { getResults } from '$lib/assessments/tlfb/tlfb'
    import type { TLFBSevenDayDrinks } from '$lib/utils/database-types'
    import TLFBResult from '$lib/components/content/risky-use/tlfb/TLFBResult.svelte'
    import { ClientSideDatabase } from '$lib/utils/database'

    export let data: PageData

    let queriedResult: TLFBSevenDayDrinks | null = null

    onMount(async () => {
        try {
            const db = ClientSideDatabase.getInstance()
            queriedResult = await getResults(data.id)

            await db.upload()
        } catch (error) {
            console.error(error)
        }
    })
</script>

{#if queriedResult != null}
    <TLFBResult record={queriedResult} />
{/if}
