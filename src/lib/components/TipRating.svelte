<script lang="ts">
    import RatingStar from './RatingStar.svelte'

    export let selectedValue: number
    export let caption = 'Caption'
    export let content = 'Hur stor är din kunskap om vilka risker som finns?'
</script>

<div
    class="border-x border-t bg-slate-50 p-6 shadow-lg first:rounded-t-2xl last:rounded-b-2xl last:border-b"
>
    <legend class="font-medium text-left mb-2 block font-mono text-sm">
        {caption}
    </legend>
    <legend class="mb-4 block text-left leading-relaxed text-gray-900">
        {content}
    </legend>
    <fieldset>
        <div class="flex items-center justify-start space-x-3">
            {#each [1, 2, 3, 4, 5] as id}
                <RatingStar {id} bind:selectedValue />
            {/each}
        </div>
    </fieldset>
</div>
