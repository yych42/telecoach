<script lang="ts">
    export let selectedValue: number
    export let id: number

    $: checked = selectedValue >= id
</script>

<label
    class="relative -m-0.5 inline-flex cursor-pointer flex-col items-center justify-center rounded-full p-0.5 ring-pink-500 focus:outline-none"
>
    <input
        name="likert"
        class="sr-only"
        {checked}
        type="radio"
        on:click={() => selectedValue = id}
    />
    <svg
        class="size-6 stroke-primary transition-colors
            {checked
                ? 'fill-primary'
                : 'fill-white'}"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
</label>
