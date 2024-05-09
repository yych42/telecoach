<script lang="ts">
    import LikertButton from './LikertButton.svelte'

    export let selectedValue = -1
    export let question = 'Hur stor är din kunskap om vilka risker som finns?'
    export let minLabel = ''
    export let midLabel = ''
    export let maxLabel = ''
</script>

<div class="card border bg-slate-50 p-6 shadow-lg text-slate-500">
    <legend
        class="block text-center text-lg font-medium leading-6 text-gray-900"
    >
        {question}
    </legend>
    <div
        class="mb-3 flex flex-row justify-between font-mono uppercase text-sm"
    >
        <span class="text-left">{minLabel}</span>
        {#if midLabel}
            <span class="text-center">{midLabel}</span>
        {/if}
        <span class="text-right">{maxLabel}</span>
    </div>
    <fieldset>
        <div class="flex items-center justify-between space-x-3">
            {#each [1, 2, 3, 4, 5] as id}
                <LikertButton {id} bind:selectedValue />
            {/each}
        </div>
    </fieldset>
</div>
