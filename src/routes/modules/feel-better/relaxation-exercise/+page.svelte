<script lang="ts">
    import AudioPlayer from '$lib/components/AudioPlayer.svelte'
    import { t } from '$lib/i18n/translations'
    import HomeButton from '$lib/components/HomeButton.svelte'
</script>

<h1 class="text-lg font-medium">{$t('relaxation.title')}</h1>
<p>{$t('relaxation.description')}</p>

<AudioPlayer
    audioSrc={$t('relaxation.audio.breathing.path')}
    description={$t('relaxation.audio.breathing.description')}
    title={$t('relaxation.audio.breathing.title')}
/>

<AudioPlayer
    audioSrc={$t('relaxation.audio.calm.path')}
    description={$t('relaxation.audio.calm.description')}
    title={$t('relaxation.audio.calm.title')}
/>

<AudioPlayer
    audioSrc={$t('relaxation.audio.imagery.path')}
    description={$t('relaxation.audio.imagery.description')}
    title={$t('relaxation.audio.imagery.title')}
/>

<HomeButton />
