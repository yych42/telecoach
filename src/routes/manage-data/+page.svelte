<script lang='ts'>
  import { fade } from 'svelte/transition'
  import { linear } from 'svelte/easing'
  import { t } from '$lib/i18n/translations'
  import {
    countTables,
    getSchema,
    getTableContent,
    getTableNames,
    wipeTables,
  } from '$lib/local-db'

  let deleteLocal = false

  const nTables: Promise<number> = countTables()

  const tables: string[] = getTableNames()
  let selectedTable = tables[0]

  $: schema = getSchema(selectedTable)
  $: content = getTableContent(selectedTable)

  function pop(
    node: HTMLElement,
    params: {
      delay?: number
      duration?: number
      easing?: (t: number) => number
    },
  ) {
    return {
      delay: params.delay || 0,
      duration: params.duration || 400,
      easing: params.easing || linear,
      css: (t: number) => `
        transform: scale(${0.95 + 0.05 * t});
        opacity: ${t};
      `,
    }
  }
</script>

<div role='alert' class='alert alert-warning mb-4'>
  <svg
    xmlns='http://www.w3.org/2000/svg'
    class='h-6 w-6 shrink-0 stroke-current'
    fill='none'
    viewBox='0 0 24 24'
  ><path
    stroke-linecap='round'
    stroke-linejoin='round'
    stroke-width='2'
    d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
  ></path></svg
  >
  <span>Deleting from the cloud is not supported yet.</span>
</div>

<div
  class='bg-card text-card-foreground mb-4 w-full max-w-lg rounded-2xl border shadow-sm'
>
  <div class='flex flex-col space-y-1.5 p-6'>
    <h3 class='text-2xl font-semibold leading-none tracking-tight'>
      {$t('data.homescreen_prompt')}
    </h3>
    <p class='text-muted-foreground pt-2 text-sm'>
      {$t('data.manage.description')}
    </p>
  </div>
  <div class='space-y-6 border-t p-6 pt-4'>
    <div>
      <div class='space-y-4'>
        <div class='font-medium'>{$t('data.manage.options.cloud.title')}</div>
        <div>
          {$t('data.manage.options.cloud.description')}
        </div>
        <button class='btn btn-disabled'>
          {$t('data.manage.options.cloud.button')}
        </button>
      </div>
    </div>
    <div>
      <div class='space-y-4'>
        <div class='font-medium'>{$t('data.manage.options.local.title')}</div>
        <div>
          {$t('data.manage.options.local.description')}
        </div>
        <button class='btn' on:click={() => (deleteLocal = true)}>
          {$t('data.manage.options.local.button')}
        </button>
      </div>
    </div>
  </div>
</div>

<div
  class='bg-card text-card-foreground w-full max-w-lg rounded-2xl border shadow-sm'
>
  <div class='flex flex-col space-y-1.5 p-6'>
    <h3 class='text-2xl font-semibold leading-none tracking-tight'>
      {$t('data.statistics.title')}
    </h3>
    <p class='text-muted-foreground pt-2 text-sm'>
      {$t('data.statistics.description')}
    </p>
  </div>
  <div class='space-y-6 border-t p-6 pt-4'>
    <div class='stats shadow'>
      <div class='stat'>
        <div class='stat-title'>Total Tables</div>
        {#await nTables}
          <div class='stat-value'>0</div>
        {:then n}
          <div class='stat-value'>{n}</div>
        {:catch error}
          <div class='stat-value'>{error}</div>
        {/await}
        <div class='stat-desc'>Non-empty</div>
      </div>
      <div class='stat'>
        <div class='stat-title'>Selected Table</div>
        <div class='stat-value text-sm'>{selectedTable}</div>
        <div class='stat-actions'>
          <button
            class='btn btn-sm'
            on:click={() => {
              selectedTable
                = tables[(tables.indexOf(selectedTable) + 1) % tables.length]
              content = getTableContent(selectedTable)
            }}>Cycle</button
          >
        </div>
      </div>
    </div>
  </div>
  <div class='space-y-6 border-t p-6 pt-4'>
    <div class='overflow-x-auto'>
      <table class='table'>
        <thead>
          <tr>
            <th>{schema.primKey.name}</th>
            {#each schema.indexes as column}
              <th>{column.name}</th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#if content}
            {#await content.toArray() then data}
              {#each data as row}
                <tr>
                  <td>{row.id}</td>
                  {#each schema.indexes as column}
                    <th>{row[column.name]}</th>
                  {/each}
                </tr>
              {/each}
            {/await}
          {/if}
        </tbody>
      </table>
    </div>
  </div>
</div>

{#if deleteLocal}
  <div
    class='relative z-10'
    aria-labelledby='modal-title'
    role='dialog'
    aria-modal='true'
  >
    <div
      class='fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity'
      in:fade={{ duration: 300 }}
      out:fade={{ duration: 200 }}
    ></div>

    <div class='fixed inset-0 z-10 w-screen overflow-y-auto'>
      <div
        class='flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0'
      >
        <div
          class='relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6'
          in:pop={{ duration: 300 }}
          out:pop={{ duration: 200 }}
        >
          <div class='sm:flex sm:items-start'>
            <div
              class='mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10'
            >
              <svg
                class='h-6 w-6 text-red-600'
                fill='none'
                viewBox='0 0 24 24'
                stroke-width='1.5'
                stroke='currentColor'
                aria-hidden='true'
              >
                <path
                  stroke-linecap='round'
                  stroke-linejoin='round'
                  d='M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z'
                ></path>
              </svg>
            </div>
            <div class='mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left'>
              <h3
                class='text-base font-semibold leading-6 text-gray-900'
                id='modal-title'
              >
                Delete local data
              </h3>
              <div class='mt-2'>
                <p class='text-sm text-gray-500'>
                  Are you sure you want to delete your data? They will be
                  permanently removed from your browser forever. This action
                  cannot be undone.
                </p>
              </div>
            </div>
          </div>
          <div class='mt-5 flex items-center sm:mt-4'>
            <button
              type='button'
              class='btn'
              on:click={() => (deleteLocal = false)}
            >
              Cancel
            </button>
            <button
              type='button'
              class='btn btn-warning ml-auto'
              on:click={() => {
                void wipeTables()
                deleteLocal = false
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
{/if}
