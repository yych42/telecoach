<script lang='ts'>
  import AudioPlayer from '$lib/components/AudioPlayer.svelte'
  import { t } from '$lib/i18n/translations'
</script>

<h1 class='text-lg font-medium'>{$t('relaxation.title')}</h1>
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

<a class='btn btn-ghost' href='/'>
  <svg
    class='h-3 w-3'
    fill='none'
    stroke='currentColor'
    stroke-width='1.5'
    viewBox='0 0 24 24'
    xmlns='http://www.w3.org/2000/svg'
  >
    <path
      d='M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25'
      stroke-linecap='round'
      stroke-linejoin='round'
    />
  </svg>
  {$t('common.button.go_home')}
</a>
