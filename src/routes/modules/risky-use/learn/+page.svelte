<script>
	import LikertScale from '$lib/components/LikertScale.svelte';
	import { t } from '$lib/i18n/translations';
</script>

<svelte:head>
	<title>{$t('common.title.risky_use')} - TeleCoach</title>
</svelte:head>

<div class="px-6 flex flex-col space-y-4 pb-6">
	<h2 class="text-lg font-semibold">{$t('learn.lower_risk.title')}</h2>
	<p>{$t('learn.lower_risk.1')}</p>

	<h2 class="text-lg font-semibold">{$t('learn.misuse.title')}</h2>
	<p>{$t('learn.misuse.1')}</p>
	<p>{$t('learn.misuse.2')}</p>

	<h2 class="text-lg font-semibold">{$t('learn.harmful_use.title')}</h2>
	<p>{$t('learn.harmful_use.1')}</p>
	<p>{$t('learn.harmful_use.2')}</p>
	<p>{$t('learn.harmful_use.3')}</p>

	<h2 class="text-lg font-semibold">{$t('learn.binge_drinking.title')}</h2>
	<p>{$t('learn.binge_drinking.1')}</p>

	<LikertScale
		question={$t('learn.risk_value_expectancy_survey.1.title')}
		topLabels={$t('learn.risk_value_expectancy_survey.1.labels')}
	/>

	<LikertScale
		question={$t('learn.risk_value_expectancy_survey.2.title')}
		topLabels={$t('learn.risk_value_expectancy_survey.2.labels')}
	/>

	<LikertScale
		question={$t('learn.risk_value_expectancy_survey.3.title')}
		topLabels={$t('learn.risk_value_expectancy_survey.3.labels')}
	/>

	<LikertScale
		question={$t('learn.risk_value_expectancy_survey.4.title')}
		topLabels={$t('learn.risk_value_expectancy_survey.4.labels')}
	/>

	<a href="/" class="btn btn-ghost"
		><svg
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
			viewBox="0 0 24 24"
			stroke-width="1.5"
			stroke="currentColor"
			class="w-3 h-3"
		>
			<path
				stroke-linecap="round"
				stroke-linejoin="round"
				d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
			/>
		</svg>
		{$t(`common.button.go_home`)}
	</a>
</div>
