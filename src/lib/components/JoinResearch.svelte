<script>
	import { t } from '$lib/i18n/translations';
</script>

<a
	href="/research"
	class="mt-2 w-full py-2 pl-4 pr-2 bg-blue-500 rounded-2xl flex items-center justify-between shadow-lg hover:shadow-xl transition-shadow"
>
	<p class="text-white text-sm">{$t('research.homescreen_prompt')}</p>
	<i
		class="inline-flex items-center justify-center rounded-lg text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2"
		><svg
			xmlns="http://www.w3.org/2000/svg"
			width="24"
			height="24"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			class=" h-5 w-5 text-white"><path d="m9 18 6-6-6-6" /></svg
		></i
	>
</a>
