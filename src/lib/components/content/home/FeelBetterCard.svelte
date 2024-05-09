<script lang="ts">
    import ModuleCard from '$lib/components/ModuleCard.svelte'
    import { t } from '$lib/i18n/translations'
    import { paths } from '$lib/paths'
</script>

<ModuleCard title={$t('home.A.feel_better.title')}>
    <!-- Cover area -->
    <div slot="cover" class="bg-lime-400 p-14">
        <svg
            class="mx-auto size-16 stroke-lime-700"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    </div>
    <!-- Submodules -->
    <!-- 1 -->
    <div slot="content" class="flex flex-col space-y-2">
        <a
            class="btn-menu btn-lime"
            href={paths.modules.feelBetter.relaxation}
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
                    d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            <p class="pl-3 text-base">
                {$t('home.A.feel_better.modules.1.title')}
            </p>
        </a>
        <!-- 2 -->
        <a
            class="btn-menu btn-lime"
            href={paths.modules.feelBetter.positiveThoughts}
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
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            <p class="pl-3 text-base">
                {$t('home.A.feel_better.modules.2.title')}
            </p>
        </a>
        <!-- 3 -->
        <a
            class="btn-menu btn-lime"
            href={paths.modules.feelBetter.cope}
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
                    d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            <p class="pl-3 text-base">
                {$t('home.A.feel_better.modules.3.title')}
            </p>
        </a>
    </div>
</ModuleCard>
