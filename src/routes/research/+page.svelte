<script lang='ts'>
  import { liveQuery } from 'dexie'
  import { t } from '$lib/i18n/translations'
  import { ClientSideDatabase } from '$lib/utils/database'
  import type { PrivacySettings } from '$lib/utils/database-types'

  const db = ClientSideDatabase.getInstance()
  const privacySettings = liveQuery(() => db.db.privacySettings.toArray())

  let settings: PrivacySettings = {
    id: 1,
    usageHistory: false,
    surveyData: false,
    uniqueIdentificationCode: false,
    uniqueIdentificationCodeValue: '',
  }

  $: if ($privacySettings)
    settings = $privacySettings[0]

  $: allowedAll = !$privacySettings ? false : settings.usageHistory && settings.surveyData && settings.uniqueIdentificationCode

  function saveSettings() {
    db.update('privacySettings', 1, settings).then(() => {
      db.upload()
    })
  }
</script>

<div class='flex flex-col gap-y-6 px-6 sm:gap-y-10 lg:px-0'>
  <div class='alert alert-warning' role='alert'>
    <svg
      class='h-6 w-6 shrink-0 stroke-current'
      fill='none'
      viewBox='0 0 24 24'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
        stroke-linecap='round'
        stroke-linejoin='round'
        stroke-width='2'
      />
    </svg>
    <span>This page is not ready yet. The checkboxes will not work.</span>
  </div>

  <div class='bg-card text-card-foreground max-w-lg rounded-2xl border shadow-sm'
  >
    <div class='flex flex-col space-y-1.5 p-6'>
      <h3 class='text-2xl font-semibold leading-none tracking-tight'>
        {$t('research.research_preference.title')}
      </h3>
      <p class='text-muted-foreground pt-2 text-sm'>
        {$t('research.research_preference.description')}
      </p>
    </div>
    {#if $privacySettings && settings}
      <div class='space-y-6 border-t p-6 pt-4'>
        <div>
          <div class='flex items-center justify-between'>
            <label
              class='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
              for='allow-all'
            >{$t('research.research_preference.options.allow_all')}</label
            ><button
              id='allow-all'
              class='ring-offset-background focus-visible:ring-ring data-[state=checked]:text-primary-foreground h-4 w-4 shrink-0 rounded-sm border border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary'
              aria-checked={allowedAll}
              aria-label='Allow all'
              data-state={allowedAll ? 'checked' : 'unchecked'}
              role='checkbox'
              type='button'
              value={allowedAll ? 'on' : 'off'}
              on:click={() => {
                if (allowedAll) {
                  settings.usageHistory = false
                  settings.surveyData = false
                  settings.uniqueIdentificationCode = false
                }
                else {
                  settings.usageHistory = true
                  settings.surveyData = true
                  settings.uniqueIdentificationCode = true
                }
              }}
            />
          </div>
        </div>
        <div>
          <div class='flex items-center justify-between'>
            <label class='text-sm font-medium leading-none' for='location-data'
            >{$t('research.research_preference.options.usage.title')}</label
            ><button
              id='location-data'
              class='ring-offset-background focus-visible:ring-ring data-[state=checked]:text-primary-foreground h-4 w-4 shrink-0 rounded-sm border border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary'
              aria-checked={settings.usageHistory}
              aria-label='Check usage history'
              data-state={settings.usageHistory ? 'checked' : 'unchecked'}
              role='checkbox'
              type='button'
              value={settings.usageHistory ? 'on' : 'off'}
              on:click={() => {
                settings.usageHistory = !settings.usageHistory
              }}
            />
          </div>
          <p class='mt-2 text-sm text-gray-500 dark:text-gray-400'>
            {$t('research.research_preference.options.usage.description')}
          </p>
        </div>
        <div>
          <div class='flex items-center justify-between'>
            <label class='text-sm font-medium leading-none' for='health-data'
            >{$t('research.research_preference.options.survey.title')}</label
            ><button
              id='health-data'
              class='ring-offset-background focus-visible:ring-ring data-[state=checked]:text-primary-foreground h-4 w-4 shrink-0 rounded-sm border border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary'
              aria-checked={settings.surveyData}
              aria-label='Check survey data'
              data-state={settings.surveyData ? 'checked' : 'unchecked'}
              role='checkbox'
              type='button'
              value={settings.surveyData ? 'on' : 'off'}
              on:click={() => {
                settings.surveyData = !settings.surveyData
              }}
            />
          </div>
          <p class='mt-2 text-sm text-gray-500 dark:text-gray-400'>
            {$t('research.research_preference.options.survey.description')}
          </p>
        </div>
        <div>
          <div class='flex items-center justify-between'>
            <label class='text-sm font-medium leading-none' for='activity-data'
            >{$t('research.research_preference.options.id.title')}</label
            ><button
              id='activity-data'
              class='ring-offset-background focus-visible:ring-ring data-[state=checked]:text-primary-foreground h-4 w-4 shrink-0 rounded-sm border border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary'
              aria-checked={settings.uniqueIdentificationCode}
              aria-label='Check unique identification code'
              data-state={settings.uniqueIdentificationCode
                ? 'checked'
                : 'unchecked'}
              role='checkbox'
              type='button'
              value={settings.uniqueIdentificationCode ? 'on' : 'off'}
              on:click={() => {
                settings.uniqueIdentificationCode
                  = !settings.uniqueIdentificationCode
              }}
            />
          </div>
          <p class='mt-2 text-sm text-gray-500 dark:text-gray-400'>
            {$t('research.research_preference.options.id.description')}
          </p>
        </div>
      </div>
      <div class='flex items-center p-6'>
        <a class='btn' href='/'
        >{$t('research.research_preference.button.cancel')}</a
        >
        <button class='btn btn-primary ml-auto' on:click={saveSettings}
        >{$t('research.research_preference.button.save')}</button
        >
      </div>
    {/if}
  </div>
</div>
