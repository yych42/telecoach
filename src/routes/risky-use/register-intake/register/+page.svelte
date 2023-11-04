<script lang="ts">
	import TlfbDay from '$lib/components/content/risky-use/tlfb/TLFBDay.svelte';
	import { createTLFBSession } from '$lib/assessments/tlfb/tlfb';
	import type { TLFBSession } from '$lib/assessments/tlfb/types';

	let tlfbSession: TLFBSession = createTLFBSession();
</script>

<TlfbDay {tlfbSession} />
