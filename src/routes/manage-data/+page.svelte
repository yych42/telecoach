<script lang="ts">
    import autoAnimate from '@formkit/auto-animate'
    import { t } from '$lib/i18n/translations'
    import { ClientSideDatabase } from '$lib/utils/database'
    import { privacySettings as settings } from '$lib/stores'

    let deleteLocal = false
    let deleteCloud = false

    const db = ClientSideDatabase.getInstance()

    let usage = $settings.usageHistory
    $: $settings.usageHistory = usage
    const nTables: Promise<number> = db.countTables()

    const tables: string[] = db.getTableNames()
    let selectedTable = tables[0]

    $: schema = db.getSchema(selectedTable)
    $: content = db.getTableContent(selectedTable)
</script>

<div
    class="bg-card text-card-foreground mb-4 w-full max-w-lg rounded-2xl border shadow-sm"
>
    <div class="flex flex-col space-y-1.5 p-6">
        <h3 class="text-2xl font-semibold leading-none tracking-tight">
            {$t('data.manage.title')}
        </h3>
        <p class="text-muted-foreground pt-2 text-sm">
            {$t('data.manage.description')}
        </p>
    </div>
    <div class="space-y-6 border-t p-6 pt-4">
        <div>
            <div class="space-y-4">
                <div class="font-medium">
                    {$t('data.manage.options.cloud.title')}
                </div>
                <div>
                    {$t('data.manage.options.cloud.description')}
                </div>
                <button
                    class="btn"
                    disabled={!usage}
                    on:click={() => (deleteCloud = true)}
                >
                    {$t('data.manage.options.cloud.button')}
                </button>
            </div>
        </div>
        <div>
            <div class="space-y-4">
                <div class="font-medium">
                    {$t('data.manage.options.local.title')}
                </div>
                <div>
                    {$t('data.manage.options.local.description')}
                </div>
                <button class="btn" on:click={() => (deleteLocal = true)}>
                    {$t('data.manage.options.local.button')}
                </button>
            </div>
        </div>
    </div>
</div>

<div
    class="bg-card text-card-foreground w-full max-w-lg rounded-2xl border shadow-sm"
>
    <div class="flex flex-col space-y-1.5 p-6">
        <h3 class="text-2xl font-semibold leading-none tracking-tight">
            {$t('data.statistics.title')}
        </h3>
        <p class="text-muted-foreground pt-2 text-sm">
            {$t('data.statistics.description')}
        </p>
    </div>
    <div class="space-y-6 border-t p-6 pt-4">
        <div class="stats shadow">
            <div class="stat">
                <div class="stat-title">
                    {$t('data.statistics.total_table')}
                </div>
                {#await nTables}
                    <div class="stat-value">0</div>
                {:then n}
                    <div class="stat-value">{n}</div>
                {:catch error}
                    <div class="stat-value">{error}</div>
                {/await}
                <div class="stat-desc">{$t('data.statistics.non_empty')}</div>
            </div>
            <div class="stat">
                <div class="stat-title">
                    {$t('data.statistics.selected_table')}
                </div>
                <div class="stat-value text-sm">{selectedTable}</div>
                <div class="stat-actions">
                    <button
                        class="btn btn-sm"
                        on:click={() => {
                            selectedTable
                                = tables[
                                    (tables.indexOf(selectedTable) + 1)
                                        % tables.length
                                ]
                        }}>{$t('data.statistics.cycle')}</button
                    >
                </div>
            </div>
        </div>
    </div>
    <div class="space-y-6 border-t p-6 pt-4">
        <table class="table">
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

<div
    class="relative z-10 overflow-hidden"
    aria-labelledby="modal-title"
    aria-modal="true"
    role="dialog"
    use:autoAnimate
>
    {#if deleteLocal}
        <div class="fixed inset-0 z-10 w-screen">
            <div
                class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0"
            >
                <div
                    class="relative transform rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6"
                >
                    <div class="sm:flex sm:items-start">
                        <div
                            class="mx-auto flex size-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10"
                        >
                            <svg
                                class="size-6 text-red-600"
                                aria-hidden="true"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </div>
                        <div
                            class="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left"
                        >
                            <h3
                                id="modal-title"
                                class="text-base font-semibold leading-6 text-gray-900"
                            >
                                {$t('data.manage.options.local.dialog.title')}
                            </h3>
                            <div class="mt-2">
                                <p class="text-sm text-gray-500">
                                    {$t(
                                        'data.manage.options.local.dialog.message'
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-5 flex items-center sm:mt-4">
                        <button
                            class="btn"
                            type="button"
                            on:click={() => (deleteLocal = false)}
                        >
                            {$t('data.manage.options.local.dialog.cancel')}
                        </button>
                        <button
                            class="btn btn-warning ml-auto"
                            type="button"
                            on:click={() => {
                                db.wipeTables().then(() => {
                                    usage = false
                                }).catch(console.error)
                                deleteLocal = false
                            }}
                        >
                            {$t('data.manage.options.local.dialog.delete')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    {/if}

    {#if deleteCloud}
        <div class="fixed inset-0 z-10 w-screen">
            <div
                class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0"
            >
                <div
                    class="relative transform rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6"
                >
                    <div class="sm:flex sm:items-start">
                        <div
                            class="mx-auto flex size-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10"
                        >
                            <svg
                                class="size-6 text-red-600"
                                aria-hidden="true"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </div>
                        <div
                            class="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left"
                        >
                            <h3
                                id="modal-title"
                                class="text-base font-semibold leading-6 text-gray-900"
                            >
                                {$t('data.manage.options.cloud.dialog.title')}
                            </h3>
                            <div class="mt-2">
                                <p class="text-sm text-gray-500">
                                    {$t(
                                        'data.manage.options.cloud.dialog.message'
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-5 flex items-center sm:mt-4">
                        <button
                            class="btn"
                            type="button"
                            on:click={() => (deleteCloud = false)}
                        >
                            {$t('data.manage.options.cloud.dialog.cancel')}
                        </button>
                        <button
                            class="btn btn-warning ml-auto"
                            type="button"
                            on:click={async () => {
                                if (await db.optOutUsage()) usage = false

                                deleteCloud = false
                            }}
                        >
                            {$t('data.manage.options.cloud.dialog.delete')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    {/if}
</div>
