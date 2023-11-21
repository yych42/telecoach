<script>
  export let selectedValue = -1;
  export let caption = 'Caption';
  export let content = 'Hur stor är din kunskap om vilka risker som finns?';
</script>

<div
  class="first:rounded-t-2xl last:rounded-b-2xl shadow-lg p-6 border-t border-x last:border-b bg-slate-50"
>
  <legend class="block text-sm font-mono font-mediumtext-left mb-2">{caption}</legend>
  <legend class="block leading-relaxed text-gray-900 text-left mb-4">{content}</legend>
  <fieldset>
    <div class="flex items-center space-x-3 justify-start">
      <label
        class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
      >
			     <input type="radio" name="likert" value={1} bind:group={selectedValue} class="sr-only" />
			     <svg
			       xmlns="http://www.w3.org/2000/svg"
			       fill="none"
			       viewBox="0 0 24 24"
			       stroke-width="1.5"
			       stroke="currentColor"
			       class="w-6 h-6 transition-colors stroke-primary {selectedValue >= 1
			         ? 'fill-primary'
			         : 'fill-white'}"
			     >
			       <path
			         stroke-linecap="round"
			         stroke-linejoin="round"
			         d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
					/>
				</svg>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={2} bind:group={selectedValue} class="sr-only" />
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-6 h-6 transition-colors stroke-primary {selectedValue >= 2
						? 'fill-primary'
						: 'fill-white'}"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
					/>
				</svg>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={3} bind:group={selectedValue} class="sr-only" />
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-6 h-6 transition-colors stroke-primary {selectedValue >= 3
						? 'fill-primary'
						: 'fill-white'}"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
					/>
				</svg>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={4} bind:group={selectedValue} class="sr-only" />
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-6 h-6 transition-colors stroke-primary {selectedValue >= 4
						? 'fill-primary'
						: 'fill-white'}"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
					/>
				</svg>
			</label>

			<label
				class="relative -m-0.5 inline-flex flex-col cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none ring-pink-500"
			>
				<input type="radio" name="likert" value={5} bind:group={selectedValue} class="sr-only" />
				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-6 h-6 transition-colors stroke-primary {selectedValue >= 5
						? 'fill-primary'
						: 'fill-white'}"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
					/>
				</svg>
			</label>
		</div>
	</fieldset>
</div>
