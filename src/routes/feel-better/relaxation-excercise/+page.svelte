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

<div class="px-6 pb-4">
	<a href="/" class="btn btn-ghost text-center w-full"
		><svg
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 24 24"
			stroke-width="1.5"
			stroke="currentColor"
			class="w-3 h-3"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
			/>
		</svg>
		{$t(`common.button.go_home`)}
	</a>
</div>
