import i18n from 'sveltekit-i18n';
import lang from './lang.json';

/** @type {import('sveltekit-i18n').Config} */
const config = {
	translations: {
		en: { lang },
		se: { lang }
	},
	loaders: [
		{
			locale: 'en',
			key: 'common',
			loader: async () => (await import('./en/common.json')).default
		},
		{
			locale: 'se',
			key: 'common',
			loader: async () => (await import('./se/common.json')).default
		},
		{
			locale: 'en',
			key: 'home',
			loader: async () => (await import('./en/home.json')).default
		},
		{
			locale: 'se',
			key: 'home',
			loader: async () => (await import('./se/home.json')).default
		},
		{
			locale: 'en',
			key: 'register_intake',
			loader: async () => (await import('./en/risky_use/register_intake.json')).default
		},
		{
			locale: 'se',
			key: 'register_intake',
			loader: async () => (await import('./se/risky_use/register_intake.json')).default
		},
		{
			locale: 'en',
			key: 'learn',
			loader: async () => (await import('./en/risky_use/learn.json')).default
		}
	],
	preprocess: 'preserveArrays'
};

export const { t, locale, locales, loading, loadTranslations } = new i18n(config);
