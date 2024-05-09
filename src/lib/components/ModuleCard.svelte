<script lang="ts">
    export let title: string
</script>

<div
    class="overflow-clip rounded-2xl bg-base-100 shadow-lg transition-shadow hover:shadow-xl"
>
    <slot name="cover" />
    <div class="flex flex-row items-center justify-between p-6">
        <h2 class="card-title cursor-default select-none">{title}</h2>

        <!-- Ellipsis -->
        <!-- <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke-width="1.5"
      stroke="currentColor"
      class="size-7 bg-slate-100 rounded-full p-1"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
      />
    </svg> -->
    </div>

    <div class="select-none px-4 pb-4">
        <slot name="content" />
    </div>
</div>
