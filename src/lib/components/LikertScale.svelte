<script>
	export let selectedValue = -1;
	export let question = 'Hur stor är din kunskap om vilka risker som finns?';
	export let topLabels = ['Liten', 'NA', 'Medel', 'NA', 'Stor'];
</script>

<div class="card shadow-lg p-6 border bg-slate-50 mb-6">
	<legend class="block text-lg font-medium leading-6 text-gray-900 text-center">{question}</legend>
	<div class="mt-6 mb-3 flex flex-row justify-between uppercase font-mono text-slate-500">
		<span class="text-sm">{topLabels[0]}</span>
		<span class="text-sm text-left {topLabels[1] === 'NA' ? 'opacity-0' : ''}">{topLabels[1]}</span>
		<span class="text-sm text-center {topLabels[2] === 'NA' ? 'opacity-0' : ''}"
			>{topLabels[2]}</span
		>
		<span class="text-sm text-center {topLabels[3] === 'NA' ? 'opacity-0' : ''}"
			>{topLabels[3]}</span
		>
		<span class="text-sm text-right {topLabels[4] === 'NA' ? 'opacity-0' : ''}">{topLabels[4]}</span
		>
	</div>
	<fieldset>
		<div class="flex items-center space-x-3 justify-between">
			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={1} bind:group={selectedValue} class="sr-only" />
				<span
					aria-hidden="true"
					class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue === 1
						? 'ring-primary bg-primary'
						: 'ring-slate-400 bg-white'}"
				/>
				<span class="mt-3 text-sm text-slate-400">1</span>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={2} bind:group={selectedValue} class="sr-only" />
				<span
					aria-hidden="true"
					class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue === 2
						? 'ring-primary bg-primary'
						: 'ring-slate-400 bg-white'}"
				/>
				<span class="mt-3 text-sm text-slate-400">2</span>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={3} bind:group={selectedValue} class="sr-only" />
				<span
					aria-hidden="true"
					class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue === 3
						? 'ring-primary bg-primary'
						: 'ring-slate-400 bg-white'}"
				/>
				<span class="mt-3 text-sm text-slate-400">3</span>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={4} bind:group={selectedValue} class="sr-only" />
				<span
					aria-hidden="true"
					class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue === 4
						? 'ring-primary bg-primary'
						: 'ring-slate-400 bg-white'}"
				/>
				<span class="mt-3 text-sm text-slate-400">4</span>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={5} bind:group={selectedValue} class="sr-only" />
				<span
					aria-hidden="true"
					class="h-10 w-10 rounded-full ring-2 ring-offset-2 transition-colors {selectedValue === 5
						? 'ring-primary bg-primary'
						: 'ring-slate-400 bg-white'}"
				/>
				<span class="mt-3 text-sm text-slate-400">5</span>
			</label>
		</div>
	</fieldset>
</div>
