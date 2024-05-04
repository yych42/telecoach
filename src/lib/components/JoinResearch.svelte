<script lang='ts'>
  import { t } from '$lib/i18n/translations'
</script>

<a
  href='/research'
  class='mt-2 flex w-full items-center justify-between rounded-2xl bg-blue-500 py-2 pl-4 pr-2 shadow-lg transition-shadow hover:shadow-xl'
>
  <p class='text-sm text-white'>{$t('research.homescreen_prompt')}</p>
  <i
    class='ring-offset-background focus-visible:ring-ring inline-flex h-10 items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'
  ><svg
    xmlns='http://www.w3.org/2000/svg'
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    stroke-width='2'
    stroke-linecap='round'
    stroke-linejoin='round'
    class=' h-5 w-5 text-white'><path d='m9 18 6-6-6-6'></path></svg
  ></i
  >
</a>
