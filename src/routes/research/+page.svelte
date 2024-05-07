<script lang='ts'>
  import { t } from '$lib/i18n/translations'
  import { privacySettings as settings } from '$lib/stores'

  let usageHistory = $settings.usageHistory
  let surveyData = $settings.surveyData
  let uniqueIdentificationCode = $settings.uniqueIdentificationCode

  $: $settings.usageHistory = usageHistory
  $: $settings.surveyData = surveyData
  $: $settings.uniqueIdentificationCode = uniqueIdentificationCode
  $: allowedAll = $settings.usageHistory && $settings.surveyData && $settings.uniqueIdentificationCode
</script>

<div class='flex flex-col gap-y-6 px-6 sm:gap-y-10 lg:px-0'>
  <div class='bg-card text-card-foreground max-w-lg rounded-2xl border shadow-sm'>
    <div class='flex flex-col space-y-1.5 p-6'>
      <h3 class='text-2xl font-semibold leading-none tracking-tight'>
        {$t('research.research_preference.title')}
      </h3>
      <p class='text-muted-foreground pt-2 text-sm'>
        {$t('research.research_preference.description')}
      </p>
    </div>
    <div class='space-y-6 border-t p-6 pt-4'>
      <div>
        <div class='flex items-center justify-between'>
          <label
            class='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
            for='allow-all'
          >
            {$t('research.research_preference.options.allow_all')}
          </label>
          <input
            id='allow-all'
            class='checkbox checkbox-primary'
            aria-checked={allowedAll}
            aria-label='Allow all'
            checked={allowedAll}
            data-state={allowedAll ? 'checked' : 'unchecked'}
            type='checkbox'
            on:click={() => {
              if (allowedAll) {
                usageHistory = false
                surveyData = false
                uniqueIdentificationCode = false
              }
              else {
                usageHistory = true
                surveyData = true
                uniqueIdentificationCode = true
              }
            }} />
        </div>
      </div>
      <div>
        <div class='flex items-center justify-between'>
          <label
            class='text-sm font-medium leading-none'
            for='location-data'
          >
            {$t('research.research_preference.options.usage.title')}
          </label>
          <input
            id='location-data'
            class='checkbox checkbox-primary'
            aria-checked={usageHistory}
            aria-label='Check usage history'
            checked={usageHistory}
            data-state={usageHistory ? 'checked' : 'unchecked'}
            role='checkbox'
            type='button'
            on:click={() => {
              usageHistory = !usageHistory
            }}
          />
        </div>
        <p class='mt-2 text-sm text-gray-500 dark:text-gray-400'>
          {$t('research.research_preference.options.usage.description')}
        </p>
      </div>
      <div>
        <div class='flex items-center justify-between'>
          <label class='text-sm font-medium leading-none' for='survey-data'>
            {$t('research.research_preference.options.survey.title')}
          </label>
          <input
            id='survey-data'
            class='checkbox checkbox-primary'
            aria-checked={surveyData}
            aria-label='Check survey data'
            checked={surveyData}
            data-state={surveyData ? 'checked' : 'unchecked'}
            role='checkbox'
            type='button'
            on:click={() => {
              surveyData = !surveyData
            }}
          />
        </div>
        <p class='mt-2 text-sm text-gray-500 dark:text-gray-400'>
          {$t('research.research_preference.options.survey.description')}
        </p>
      </div>
      <div>
        <div class='flex items-center justify-between'>
          <label class='text-sm font-medium leading-none' for='activity-data'>
            {$t('research.research_preference.options.id.title')}
          </label>
          <input
            id='activity-data'
            class='checkbox checkbox-primary'
            aria-checked={uniqueIdentificationCode}
            aria-label='Check unique identification code'
            checked={uniqueIdentificationCode}
            data-state={uniqueIdentificationCode
              ? 'checked'
              : 'unchecked'}
            role='checkbox'
            type='button'
            on:click={() => {
              uniqueIdentificationCode = !uniqueIdentificationCode
            }}
          />
        </div>
        <p class='mt-2 text-sm text-gray-500 dark:text-gray-400'>
          {$t('research.research_preference.options.id.description')}
        </p>
      </div>
    </div>
    <div class='flex items-center pr-6 pb-6'>
      <a class='btn btn-primary ml-auto' href='/'>{$t('common.button.go_home')}</a>
    </div>
  </div>
</div>
