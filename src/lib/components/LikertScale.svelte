<script lang='ts'>
  export let selectedValue = -1
  export let question = 'Hur stor är din kunskap om vilka risker som finns?'
  export let topLabels = ['Liten', 'NA', 'Medel', 'NA', 'Stor']
</script>

<div class='card mb-6 border bg-slate-50 p-6 shadow-lg'>
  <legend class='block text-center text-lg font-medium leading-6 text-gray-900'
  >{question}</legend
  >
  <div
    class='mb-3 mt-6 flex flex-row justify-between font-mono uppercase text-slate-500'
  >
    <span class='text-sm'>{topLabels[0]}</span>
    <span class="text-left text-sm {topLabels[1] === 'NA' ? 'opacity-0' : ''}"
    >{topLabels[1]}</span
    >
    <span class="text-center text-sm {topLabels[2] === 'NA' ? 'opacity-0' : ''}"
    >{topLabels[2]}</span
    >
    <span class="text-center text-sm {topLabels[3] === 'NA' ? 'opacity-0' : ''}"
    >{topLabels[3]}</span
    >
    <span class="text-right text-sm {topLabels[4] === 'NA' ? 'opacity-0' : ''}"
    >{topLabels[4]}</span
    >
  </div>
  <fieldset>
    <div class='flex items-center justify-between space-x-3'>
      <label
        class='relative -m-0.5 inline-flex cursor-pointer flex-col items-center justify-center rounded-full p-0.5 ring-pink-500 focus:outline-none'
      >
        <input
          type='radio'
          name='likert'
          value={1}
          bind:group={selectedValue}
          class='sr-only'
        />
        <span
          aria-hidden='true'
          class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue
            === 1
            ? 'bg-primary ring-primary'
            : 'bg-white ring-slate-400'}"
        ></span>
        <span class='mt-3 text-sm text-slate-400'>1</span>
      </label>

      <label
        class='relative -m-0.5 inline-flex cursor-pointer flex-col items-center justify-center rounded-full p-0.5 ring-pink-500 focus:outline-none'
      >
        <input
          type='radio'
          name='likert'
          value={2}
          bind:group={selectedValue}
          class='sr-only'
        />
        <span
          aria-hidden='true'
          class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue
            === 2
            ? 'bg-primary ring-primary'
            : 'bg-white ring-slate-400'}"
        ></span>
        <span class='mt-3 text-sm text-slate-400'>2</span>
      </label>

      <label
        class='relative -m-0.5 inline-flex cursor-pointer flex-col items-center justify-center rounded-full p-0.5 ring-pink-500 focus:outline-none'
      >
        <input
          type='radio'
          name='likert'
          value={3}
          bind:group={selectedValue}
          class='sr-only'
        />
        <span
          aria-hidden='true'
          class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue
            === 3
            ? 'bg-primary ring-primary'
            : 'bg-white ring-slate-400'}"
        ></span>
        <span class='mt-3 text-sm text-slate-400'>3</span>
      </label>

      <label
        class='relative -m-0.5 inline-flex cursor-pointer flex-col items-center justify-center rounded-full p-0.5 ring-pink-500 focus:outline-none'
      >
        <input
          type='radio'
          name='likert'
          value={4}
          bind:group={selectedValue}
          class='sr-only'
        />
        <span
          aria-hidden='true'
          class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue
            === 4
            ? 'bg-primary ring-primary'
            : 'bg-white ring-slate-400'}"
        ></span>
        <span class='mt-3 text-sm text-slate-400'>4</span>
      </label>

      <label
        class='relative -m-0.5 inline-flex cursor-pointer flex-col items-center justify-center rounded-full p-0.5 ring-pink-500 focus:outline-none'
      >
        <input
          type='radio'
          name='likert'
          value={5}
          bind:group={selectedValue}
          class='sr-only'
        />
        <span
          aria-hidden='true'
          class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue
            === 5
            ? 'bg-primary ring-primary'
            : 'bg-white ring-slate-400'}"
        ></span>
        <span class='mt-3 text-sm text-slate-400'>5</span>
      </label>
    </div>
  </fieldset>
</div>
