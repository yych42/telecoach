<script>
	import { t } from '$lib/i18n/translations';

	let dataSharingPrefs = {
		allow_all: false,
		usage: false,
		survey: false,
		id: false
	};
</script>

<svelte:head>
	<title>{$t('common.title.join_research')} - TeleCoach</title>
</svelte:head>

<div
	class="rounded-2xl border bg-card text-card-foreground shadow-sm w-full max-w-lg"
	data-v0-t="card"
>
	<div class="flex flex-col space-y-1.5 p-6">
		<h3 class="text-2xl font-semibold leading-none tracking-tight">
			{$t('research.research_preference.title')}
		</h3>
		<p class="text-sm text-muted-foreground pt-2">
			{$t('research.research_preference.description')}
		</p>
	</div>
	<div class="p-6 border-t pt-4 space-y-6">
		<div>
			<div class="flex items-center justify-between">
				<label
					class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
					for="location-data">{$t('research.research_preference.options.allow_all')}</label
				><button
					type="button"
					role="checkbox"
					aria-checked="false"
					data-state="unchecked"
					value="on"
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="location-data"
					aria-label="Check usage history"
				/><input
					aria-hidden="true"
					tabindex="-1"
					type="checkbox"
					value="on"
					style="transform: translateX(-100%); position: absolute; pointer-events: none; opacity: 0; margin: 0px;"
				/>
			</div>
		</div>
		<div>
			<div class="flex items-center justify-between">
				<label
					class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
					for="location-data">{$t('research.research_preference.options.usage.title')}</label
				><button
					type="button"
					role="checkbox"
					aria-checked="false"
					data-state="unchecked"
					value="on"
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="location-data"
					aria-label="Check usage history"
				/><input
					aria-hidden="true"
					tabindex="-1"
					type="checkbox"
					value="on"
					style="transform: translateX(-100%); position: absolute; pointer-events: none; opacity: 0; margin: 0px;"
				/>
			</div>
			<p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
				{$t('research.research_preference.options.usage.description')}
			</p>
		</div>
		<div>
			<div class="flex items-center justify-between">
				<label
					class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
					for="health-data">{$t('research.research_preference.options.survey.title')}</label
				><button
					type="button"
					role="checkbox"
					aria-checked="false"
					data-state="unchecked"
					value="on"
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="health-data"
					aria-label="Check survey data"
				/><input
					aria-hidden="true"
					tabindex="-1"
					type="checkbox"
					value="on"
					style="transform: translateX(-100%); position: absolute; pointer-events: none; opacity: 0; margin: 0px;"
				/>
			</div>
			<p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
				{$t('research.research_preference.options.survey.description')}
			</p>
		</div>
		<div>
			<div class="flex items-center justify-between">
				<label
					class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
					for="activity-data">{$t('research.research_preference.options.id.title')}</label
				><button
					type="button"
					role="checkbox"
					aria-checked="false"
					data-state="unchecked"
					value="on"
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="activity-data"
					aria-label="Check unique identification code"
				/><input
					aria-hidden="true"
					tabindex="-1"
					type="checkbox"
					value="on"
					style="transform: translateX(-100%); position: absolute; pointer-events: none; opacity: 0; margin: 0px;"
				/>
			</div>
			<p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
				{$t('research.research_preference.options.id.description')}
			</p>
		</div>
	</div>
	<div class="flex items-center p-6">
		<a class="btn" href="/">{$t('research.research_preference.button.cancel')}</a>
		<button class="btn btn-primary ml-auto">{$t('research.research_preference.button.save')}</button
		>
	</div>
</div>
