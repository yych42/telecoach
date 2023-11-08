import i18n from 'sveltekit-i18n';
import lang from './lang.json';

/** @type {import('sveltekit-i18n').Config} */
const config = {
	translations: {
		en: { lang },
		sv: { lang }
	},
	loaders: [
		{
			locale: 'en',
			key: 'common',
			loader: async () => (await import('./en/common.json')).default
		},
		{
			locale: 'sv',
			key: 'common',
			loader: async () => (await import('./sv/common.json')).default
		},
		{
			locale: 'en',
			key: 'home',
			loader: async () => (await import('./en/home.json')).default
		},
		{
			locale: 'sv',
			key: 'home',
			loader: async () => (await import('./sv/home.json')).default
		},
		{
			locale: 'en',
			key: 'register_intake',
			loader: async () => (await import('./en/risky_use/register_intake.json')).default
		},
		{
			locale: 'sv',
			key: 'register_intake',
			loader: async () => (await import('./sv/risky_use/register_intake.json')).default
		},
		{
			locale: 'en',
			key: 'learn',
			loader: async () => (await import('./en/risky_use/learn.json')).default
		},
		{
			locale: 'sv',
			key: 'learn',
			loader: async () => (await import('./sv/risky_use/learn.json')).default
		},
		{
			locale: 'en',
			key: 'research',
			loader: async () => (await import('./en/research.json')).default
		},
		{
			locale: 'sv',
			key: 'research',
			loader: async () => (await import('./sv/research.json')).default
		}
	],
	preprocess: 'preserveArrays'
};

export const { t, locale, locales, loading, loadTranslations } = new i18n(config);
