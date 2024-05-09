<script lang="ts">
    export let selectedValue: number
    export let id: number

    $: checked = selectedValue === id
</script>

<label
    class="relative inline-flex cursor-pointer flex-col items-center"
>
    <input
        name="likert"
        class="sr-only"
        {checked}
        type="radio"
        on:click={() => selectedValue = id}
    />
    <span class="size-10 rounded-full ring-2 ring-offset-2 transition-colors
        {checked
            ? ' bg-primary ring-primary'
            : ' bg-white ring-slate-400'}"
          aria-hidden="true"
    />
    <span class="mt-3 text-sm text-slate-400">{id}</span>
</label>
