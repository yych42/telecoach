<script lang="ts">
    import TLFBAssessment from '$lib/components/content/risky-use/tlfb/TLFBAssessment.svelte'
    import { createTLFBSession } from '$lib/assessments/tlfb/tlfb'
    import type { TLFBSession } from '$lib/assessments/tlfb/types'

    const tlfbSession: TLFBSession = createTLFBSession()
</script>

<TLFBAssessment {tlfbSession} />
