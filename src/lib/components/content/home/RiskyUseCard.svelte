<script lang="ts">
    import ModuleCard from '$lib/components/ModuleCard.svelte'
    import { t } from '$lib/i18n/translations'
    import { paths } from '$lib/paths'
</script>

<ModuleCard title={$t('home.A.risky_use.title')}>
    <!-- Cover area -->
    <div slot="cover" class="bg-red-400 p-14">
        <svg
            class="mx-auto size-16 stroke-red-700"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    </div>
    <!-- Submodules -->
    <div slot="content" class="flex flex-col space-y-2">
        <a
            class="btn-menu btn-red"
            href={paths.modules.riskyUse.registerIntake}
            role="button"
        >
            <svg
                class="size-6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            <p class="pl-3 text-base">
                {$t('home.A.risky_use.modules.1.title')}
            </p>
        </a>
        <a
            class="btn-menu btn-red"
            href={paths.modules.riskyUse.hazardousDrinking}
            role="button"
        >
            <svg
                class="size-6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M15.182 16.318A4.486 4.486 0 0012.016 15a4.486 4.486 0 00-3.198 1.318M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>

            <p class="pl-3 text-base">
                {$t('home.A.risky_use.modules.2.title')}
            </p>
        </a>
    </div>
</ModuleCard>
