<script>
	/**
	 * @type {string}
	 */
	export let title;
</script>

<div
	class="bg-base-100 shadow-lg hover:shadow-xl hover:cursor-pointer transition-shadow rounded-2xl"
>
	<div class="collapse" tabindex="0" role="button">
		<figure>
			<slot name="cover" />
			<div class="flex flex-row items-center justify-between p-6">
				<h2 class="card-title">{title}</h2>

				<svg
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke-width="1.5"
					stroke="currentColor"
					class="w-7 h-7 bg-slate-100 rounded-full p-1"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M6.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM18.75 12a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
					/>
				</svg>
			</div>
		</figure>

		<div class="collapse-content">
			<slot name="content" />
		</div>
	</div>
</div>
