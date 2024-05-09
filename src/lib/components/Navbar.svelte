<script lang="ts">
    import { setLanguageCode } from '$lib/i18n/locale-helper'
    import { loadTranslations } from '$lib/i18n/translations'
</script>

<div class="navbar">
    <!-- Logo -->
    <div class="flex-1">
        <a class="btn btn-ghost text-xl normal-case" href="/">TeleCoach</a>
    </div>
    <!-- Language options -->
    <div class="flex-none">
        <div class="dropdown dropdown-end">
            <button class="btn btn-square btn-ghost">
                <svg
                    class="size-6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
            </button>
            <ul
                class="menu dropdown-content z-10 w-52 rounded-box bg-base-100 p-2 shadow"
            >
                <li>
                    <button
                        on:click={() => {
                            loadTranslations('en')?.catch(console.error)
                            setLanguageCode('en')
                        }}
                    >
                        English
                    </button>
                </li>
                <li>
                    <button
                        on:click={() => {
                            loadTranslations('sv')?.catch(console.error)
                            setLanguageCode('sv')
                        }}
                    >
                        Svenska
                    </button>
                </li>
                <li><button class="opacity-50">العربية</button></li>
                <li>
                    <button
                        on:click={() => {
                            loadTranslations('zh')?.catch(console.error)
                            setLanguageCode('zh')
                        }}
                    >
                        简体中文
                    </button>
                </li>
            </ul>
        </div>
    </div>
</div>
