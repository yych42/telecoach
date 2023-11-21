<script lang="ts">
	import AudioPlayer from '$lib/components/AudioPlayer.svelte';
	import LikertScale from '$lib/components/LikertScale.svelte';
	import { t } from '$lib/i18n/translations';
</script>

<div class="px-6">
	<h1 class="text-lg font-medium">{$t(`relaxation.title`)}</h1>
	<p class="py-2">{$t(`relaxation.description`)}</p>
</div>

<div class="flex flex-col space-y-4 mt-4 mb-8">
	<AudioPlayer
		audioSrc={$t(`relaxation.audio.relaxation.path`)}
		title={$t(`relaxation.audio.relaxation.title`)}
		description={$t(`relaxation.audio.relaxation.description`)}
	/>

	<AudioPlayer
		audioSrc={$t(`relaxation.audio.breathing.path`)}
		title={$t(`relaxation.audio.breathing.title`)}
		description={$t(`relaxation.audio.breathing.description`)}
	/>

	<AudioPlayer
		audioSrc={$t(`relaxation.audio.calm.path`)}
		title={$t(`relaxation.audio.calm.title`)}
		description={$t(`relaxation.audio.calm.description`)}
	/>

	<AudioPlayer
		audioSrc={$t(`relaxation.audio.imagery.path`)}
		title={$t(`relaxation.audio.imagery.title`)}
		description={$t(`relaxation.audio.imagery.description`)}
	/>
</div>
