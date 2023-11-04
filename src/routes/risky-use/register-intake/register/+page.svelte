<script lang="ts">
	import TLFBAssessment from '$lib/components/content/risky-use/tlfb/TLFBAssessment.svelte';
	import TlfbResult from '$lib/components/content/risky-use/tlfb/TLFBResult.svelte';
	import { createTLFBSession } from '$lib/assessments/tlfb/tlfb';
	import type { TLFBSession } from '$lib/assessments/tlfb/types';

	let tlfbSession: TLFBSession = createTLFBSession();
	let completed = false;
</script>

<TLFBAssessment {tlfbSession} />
