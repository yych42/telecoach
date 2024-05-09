<script lang="ts">
    import LikertScale from '$lib/components/LikertScale.svelte'
    import { t } from '$lib/i18n/translations'
    import HomeButton from '$lib/components/HomeButton.svelte'
</script>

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
    maxLabel={$t('learn.risk_value_expectancy_survey.1.labels.max')}
    minLabel={$t('learn.risk_value_expectancy_survey.1.labels.min')}
    question={$t('learn.risk_value_expectancy_survey.1.title')}
/>

<LikertScale
    maxLabel={$t('learn.risk_value_expectancy_survey.2.labels.max')}
    minLabel={$t('learn.risk_value_expectancy_survey.2.labels.min')}
    question={$t('learn.risk_value_expectancy_survey.2.title')}
/>

<LikertScale
    maxLabel={$t('learn.risk_value_expectancy_survey.3.labels.max')}
    minLabel={$t('learn.risk_value_expectancy_survey.3.labels.min')}
    question={$t('learn.risk_value_expectancy_survey.3.title')}
/>

<LikertScale
    maxLabel={$t('learn.risk_value_expectancy_survey.4.labels.max')}
    minLabel={$t('learn.risk_value_expectancy_survey.4.labels.min')}
    question={$t('learn.risk_value_expectancy_survey.4.title')}
/>

<HomeButton />
