<script lang='ts'>
  import type { TLFBSevenDayDrinks } from '$lib/utils/database-types'
  import { t } from '$lib/i18n/translations'
  import { paths } from '$lib/paths'

  export let record: TLFBSevenDayDrinks
</script>

<div class='px-6'>
  <p class='w-full text-sm'>
    {$t('register_intake.result.title.your_result')}
  </p>
  <h1 class='text-lg font-semibold'>
    {record.drinks}
    {$t('register_intake.result.title.standard_glass')}
  </h1>

  <div
    class="{record.drinks > 10
      ? 'bg-red-100'
      : 'bg-green-100'} mt-2 rounded-md p-4"
  >
    <p class='font-semibold'>
      {record.drinks > 10
        ? $t('register_intake.result.risk_levels.new_se_guideline.high.title')
        : $t('register_intake.result.risk_levels.new_se_guideline.low.title')}
    </p>
    <p class='mt-2'>
      {record.drinks > 10
        ? $t('register_intake.result.risk_levels.new_se_guideline.high.desc')
        : $t('register_intake.result.risk_levels.new_se_guideline.low.desc')}
    </p>
  </div>

  <p class='mt-2'>
    {$t('register_intake.result.description.new_se_guideline')}
  </p>

  <a
    href={paths.modules.riskyUse.hazardousDrinking}
    class='btn btn-primary mt-4 w-full'
  >{$t('register_intake.result.learn_more')}<svg
    xmlns='http://www.w3.org/2000/svg'
    fill='none'
    viewBox='0 0 24 24'
    stroke-width='1.5'
    stroke='currentColor'
    class='h-3 w-3 overflow-x-hidden'
  >
    <path
      stroke-linecap='round'
      stroke-linejoin='round'
      d='M8.25 4.5l7.5 7.5-7.5 7.5'
    ></path>
  </svg>
  </a>
  <div class='mt-2 flex justify-between'>
    <a href={paths.modules.riskyUse.registerIntake} class='btn btn-ghost'
    ><svg
      xmlns='http://www.w3.org/2000/svg'
      fill='none'
      viewBox='0 0 24 24'
      stroke-width='1.5'
      stroke='currentColor'
      class='h-3 w-3'
    >
      <path
        stroke-linecap='round'
        stroke-linejoin='round'
        d='M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99'
      ></path>
    </svg>
      {$t('register_intake.result.redo')}
    </a>
    <a href='/' class='btn btn-ghost'
    ><svg
      xmlns='http://www.w3.org/2000/svg'
      fill='none'
      viewBox='0 0 24 24'
      stroke-width='1.5'
      stroke='currentColor'
      class='h-3 w-3'
    >
      <path
        stroke-linecap='round'
        stroke-linejoin='round'
        d='M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25'
      ></path>
    </svg>
      {$t('common.button.go_home')}
    </a>
  </div>
</div>
