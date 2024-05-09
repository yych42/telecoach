<script lang="ts">
    import { format, parseISO } from 'date-fns'
    import { goto } from '$app/navigation'
    import type { TLFBSession } from '$lib/assessments/tlfb/types'
    import { t } from '$lib/i18n/translations'
    import { addResult } from '$lib/assessments/tlfb/tlfb'
    import { paths } from '$lib/paths'

    export let tlfbSession: TLFBSession

    // To track the current day index (starting from yesterday as 0)
    let currentDayIndex = 0
    const riskyUse = paths.modules.riskyUse

    // Function to increment the day index
    function nextDay() {
        if (currentDayIndex === 6) {
            addResult(tlfbSession)
                .then((id) => {
                    void goto(riskyUse.registerIntakeResultPrefix + id)
                })
                .catch((error) => {
                    console.error(error)
                })
        }
        currentDayIndex
            = currentDayIndex < 6 ? currentDayIndex + 1 : currentDayIndex
    }

    // Function to decrement the day index
    function previousDay() {
        if (currentDayIndex === 0) void goto(riskyUse.registerIntake)

        currentDayIndex
            = currentDayIndex > 0 ? currentDayIndex - 1 : currentDayIndex
    }
</script>

<div class="card w-full border bg-slate-50 sm:rounded-2xl sm:shadow-lg">
    <div class="card-body">
        <h2 class="card-title justify-between">
            {format(
                parseISO(tlfbSession.days[currentDayIndex].date),
                'EEEE, MMMM d'
            )}
            <span class="self-center pr-1 diagonal-fractions">
                {currentDayIndex + 1}/7
            </span>
        </h2>
        <div class="overflow-hidden">
            <table class="table">
                <tbody>
                    <!-- row 1 -->
                    <tr>
                        <td class="pl-0 font-semibold"
                        >{$t('register_intake.tlfb.beverages.wine')}</td
                        >
                        <td class="font-mono"
                        >{tlfbSession.days[currentDayIndex].beverages
                            .wine}</td
                        >
                        <td class="flex justify-end space-x-3 pr-0">
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.wine += 1
                                }}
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
                                        d="M12 6v12m6-6H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                disabled={tlfbSession.days[currentDayIndex]
                                    .beverages.wine === 0}
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.wine -= 1
                                }}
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
                                        d="M18 12H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                        </td>
                    </tr>
                    <!-- row 2 -->
                    <tr>
                        <td class="pl-0 font-semibold"
                        >{$t(
                            'register_intake.tlfb.beverages.strong_beer'
                        )}</td
                        >
                        <td class="font-mono"
                        >{tlfbSession.days[currentDayIndex].beverages
                            .strong_beer}</td
                        >
                        <td class="flex justify-end space-x-3 pr-0">
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.strong_beer += 1
                                }}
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
                                        d="M12 6v12m6-6H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                disabled={tlfbSession.days[currentDayIndex]
                                    .beverages.strong_beer === 0}
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.strong_beer -= 1
                                }}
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
                                        d="M18 12H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                        </td>
                    </tr>
                    <!-- row 3 -->
                    <tr>
                        <td class="pl-0 font-semibold"
                        >{$t(
                            'register_intake.tlfb.beverages.weak_beer'
                        )}</td
                        >
                        <td class="font-mono"
                        >{tlfbSession.days[currentDayIndex].beverages
                            .weak_beer}</td
                        >
                        <td class="flex justify-end space-x-3 pr-0">
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.weak_beer += 1
                                }}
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
                                        d="M12 6v12m6-6H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                disabled={tlfbSession.days[currentDayIndex]
                                    .beverages.weak_beer === 0}
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.weak_beer -= 1
                                }}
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
                                        d="M18 12H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                        </td>
                    </tr>
                    <!-- row 4 -->
                    <tr>
                        <td class="pl-0 font-semibold"
                        >{$t('register_intake.tlfb.beverages.spirit')}</td
                        >
                        <td class="font-mono"
                        >{tlfbSession.days[currentDayIndex].beverages
                            .spirit}</td
                        >
                        <td class="flex justify-end space-x-3 pr-0">
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.spirit += 1
                                }}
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
                                        d="M12 6v12m6-6H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                            <button
                                class="btn btn-circle btn-sm touch-manipulation"
                                disabled={tlfbSession.days[currentDayIndex]
                                    .beverages.spirit === 0}
                                on:click={() => {
                                    tlfbSession.days[
                                        currentDayIndex
                                    ].beverages.spirit -= 1
                                }}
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
                                        d="M18 12H6"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                </svg>
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
            <p class="pt-2">{$t('register_intake.tlfb.instruction')}</p>
        </div>

        <div class="mt-4 flex justify-between">
            <div class="card-actions justify-end">
                <button class="btn" on:click={() => previousDay()}
                >{currentDayIndex === 0
                    ? $t('common.button.restart')
                    : $t('common.button.back')}</button
                >
            </div>
            <div class="card-actions justify-end">
                <button class="btn btn-primary" on:click={() => nextDay()}
                >{$t('common.button.next')}</button
                >
            </div>
        </div>
    </div>
</div>
