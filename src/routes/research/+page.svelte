<script lang="ts">
	import { t } from '$lib/i18n/translations';
	import { liveQuery } from 'dexie';
	import { db, type PrivacySettings } from '$lib/local-db';
	import { uploadLocalDB } from '$lib/sync';

	let privacySettings = liveQuery(async () => {
		return await db.privacySettings.toArray();
	});

	$: settings = $privacySettings != null ? $privacySettings[0] : ({} as PrivacySettings);
	$: allowedAll = settings.usageHistory && settings.surveyData && settings.uniqueIdentificationCode;

	function saveSettings() {
		db.privacySettings.put(settings, 1);

		try {
			uploadLocalDB();
		} catch (error) {
			console.error(error);
		}
	}
</script>

<div role="alert" class="alert alert-warning mb-4">
	<svg
		xmlns="http://www.w3.org/2000/svg"
		class="stroke-current shrink-0 h-6 w-6"
		fill="none"
		viewBox="0 0 24 24"
		><path
			stroke-linecap="round"
			stroke-linejoin="round"
			stroke-width="2"
			d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
		/></svg
	>
	<span>This page is not ready yet. The checkboxes will not work.</span>
</div>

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
					for="allow-all">{$t('research.research_preference.options.allow_all')}</label
				><button
					type="button"
					role="checkbox"
					aria-checked={allowedAll}
					data-state={allowedAll ? 'checked' : 'unchecked'}
					value={allowedAll ? 'on' : 'off'}
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="allow-all"
					aria-label="Allow all"
					on:click={() => {
						if (allowedAll) {
							settings.usageHistory = false;
							settings.surveyData = false;
							settings.uniqueIdentificationCode = false;
						} else {
							settings.usageHistory = true;
							settings.surveyData = true;
							settings.uniqueIdentificationCode = true;
						}
					}}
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
					aria-checked={settings.usageHistory}
					data-state={settings.usageHistory ? 'checked' : 'unchecked'}
					value={settings.usageHistory ? 'on' : 'off'}
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="location-data"
					aria-label="Check usage history"
					on:click={() => {
						settings.usageHistory = !settings.usageHistory;
					}}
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
					aria-checked={settings.surveyData}
					data-state={settings.surveyData ? 'checked' : 'unchecked'}
					value={settings.surveyData ? 'on' : 'off'}
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="health-data"
					aria-label="Check survey data"
					on:click={() => {
						settings.surveyData = !settings.surveyData;
					}}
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
					aria-checked={settings.uniqueIdentificationCode}
					data-state={settings.uniqueIdentificationCode ? 'checked' : 'unchecked'}
					value={settings.uniqueIdentificationCode ? 'on' : 'off'}
					class="peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
					id="activity-data"
					aria-label="Check unique identification code"
					on:click={() => {
						settings.uniqueIdentificationCode = !settings.uniqueIdentificationCode;
					}}
				/>
			</div>
			<p class="text-sm text-gray-500 dark:text-gray-400 mt-2">
				{$t('research.research_preference.options.id.description')}
			</p>
		</div>
	</div>
	<div class="flex items-center p-6">
		<a class="btn" href="/">{$t('research.research_preference.button.cancel')}</a>
		<button class="btn btn-primary ml-auto" on:click={saveSettings}
			>{$t('research.research_preference.button.save')}</button
		>
	</div>
</div>
