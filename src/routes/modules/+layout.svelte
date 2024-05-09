<script lang="ts">
    import { onMount } from 'svelte'
    import { privacySettings } from '$lib/stores'
    import { page } from '$app/stores'
    import { paths } from '$lib/paths'
    import type { ModuleVisit } from '$lib/utils/database-types'
    import { ClientSideDatabase } from '$lib/utils/database'

    const db = ClientSideDatabase.getInstance()

    onMount(() => {
        const visited: ModuleVisit = {
            module: 'Coping with Urges',
            timestamp: Date.now().toString()
        }

        switch ($page.url.pathname) {
            case paths.modules.feelBetter.cope:
                visited.module = 'Coping with Urges'
                break
            case paths.modules.feelBetter.relaxation:
                visited.module = 'Relaxing Exercise'
                break
            case paths.modules.feelBetter.positiveThoughts:
                visited.module = 'Positive Thoughts'
                break
            case paths.modules.sayNo.bodyLanguage:
                visited.module = 'Confident Body Language'
                break
            case paths.modules.sayNo.riskSituations:
                visited.module = 'Risk Situations'
                break
            case paths.modules.sayNo.fivePrinciples:
                visited.module = 'Five Principles'
                break
            case paths.modules.riskyUse.hazardousDrinking:
                visited.module = 'Hazardous Drinking'
                break
            case paths.modules.riskyUse.registerIntake:
                visited.module = 'Register Intake'
                break
        }

        if ($privacySettings.surveyData) {
            db.create('moduleVisits', visited)
                .then(() => {
                    void db.upload()
                })
                .catch((error) => {
                    console.error(error)
                })
        }
    })
</script>

<div class="flex flex-col space-y-4 px-6 py-2">
    <slot />
</div>
