<script lang="ts">
    import { locale, t } from '$lib/i18n/translations'
</script>

<a
    class="mt-2 flex items-center justify-between rounded-2xl bg-blue-500 py-2 px-2 shadow-lg transition-shadow hover:shadow-xl text-sm text-white"
    href="/research"
>
    <p class="px-2">{$t('research.homescreen_prompt')}</p>
    <i
        class="ring-offset-background focus-visible:ring-ring inline-flex h-10 items-center justify-center rounded-lg px-4 py-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
    >
        <svg
            class="size-5 {$locale === 'ar' ? 'transform rotate-180' : ''}"
            fill="none"
            height="24"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="m9 18 6-6-6-6" />
        </svg>
    </i>
</a>
