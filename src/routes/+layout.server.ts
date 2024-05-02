import type { LayoutServerLoad } from './$types'
import {
  defaultLocale,
  loadTranslations,
  locales,
  translations,
} from '$lib/i18n/translations'

export const load: LayoutServerLoad = async ({ url, cookies, request }) => {
  const { pathname } = url

  // Try to get the locale from cookie
  let locale = (cookies.get('lang') || '').toLowerCase()

  // Get user preferred locale
  if (!locale) {
    // eslint-disable-next-line ts/restrict-template-expressions
    locale = `${`${request.headers.get('accept-language')}`.match(
      /[a-zA-Z]+?(?=-|_|,|;)/,
    )}`.toLowerCase()
  }

  // Get defined locales
  const supportedLocales = locales.get().map(l => l.toLowerCase())

  // Use default locale if current locale is not supported
  if (!supportedLocales.includes(locale))
    locale = defaultLocale

  await loadTranslations(locale, pathname) // keep this just before the `return`

  return {
    i18n: { locale, route: pathname },
    translations: translations.get(), // `translations` on server contain all translations loaded by different clients
  }
}
