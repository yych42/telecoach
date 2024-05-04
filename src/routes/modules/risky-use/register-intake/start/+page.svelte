<script lang='ts'>
  import { t } from '$lib/i18n/translations'
  import { paths } from '$lib/paths'
</script>

<div class='px-6'>
  <h1 class='text-lg font-semibold'>{$t('register_intake.intro.title')}</h1>
  <p class='py-2'>{$t('register_intake.intro.description')}</p>
  <a
    class='btn btn-primary mt-4 w-full'
    href={paths.modules.riskyUse.registerIntakeRegister}
  >{$t('register_intake.intro.start_button')}</a
  >
</div>
