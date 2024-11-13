import i18n from "sveltekit-i18n";
import type { Config } from "sveltekit-i18n";
import lang from "./lang.json";

export const defaultLocale = "en";

const config: Config = {
  translations: {
    en: { lang },
    sv: { lang },
    ar: { lang },
    zh: { lang },
  },
  fallbackLocale: "en",
  loaders: [
    {
      locale: "en",
      key: "common",
      loader: async () => (await import("./en/common.json")).default,
    },
    {
      locale: "sv",
      key: "common",
      loader: async () => (await import("./sv/common.json")).default,
    },
    {
      locale: "ar",
      key: "common",
      loader: async () => (await import("./ar/common.json")).default,
    },
    {
      locale: "zh",
      key: "common",
      loader: async () => (await import("./zh/common.json")).default,
    },
    {
      locale: "en",
      key: "data",
      routes: ["/", "manage-data"],
      loader: async () => (await import("./en/data.json")).default,
    },
    {
      locale: "sv",
      key: "data",
      routes: ["/", "manage-data"],
      loader: async () => (await import("./sv/data.json")).default,
    },
    {
      locale: "ar",
      key: "data",
      routes: ["/", "manage-data"],
      loader: async () => (await import("./ar/data.json")).default,
    },
    {
      locale: "zh",
      key: "data",
      routes: ["/", "manage-data"],
      loader: async () => (await import("./zh/data.json")).default,
    },
    {
      locale: "en",
      key: "home",
      loader: async () => (await import("./en/home.json")).default,
    },
    {
      locale: "sv",
      key: "home",
      loader: async () => (await import("./sv/home.json")).default,
    },
    {
      locale: "ar",
      key: "home",
      loader: async () => (await import("./ar/home.json")).default,
    },
    {
      locale: "zh",
      key: "home",
      loader: async () => (await import("./zh/home.json")).default,
    },
    {
      locale: "en",
      key: "register_intake",
      loader: async () =>
        (await import("./en/risky_use/register_intake.json")).default,
    },
    {
      locale: "sv",
      key: "register_intake",
      loader: async () =>
        (await import("./sv/risky_use/register_intake.json")).default,
    },
    {
      locale: "ar",
      key: "register_intake",
      loader: async () =>
        (await import("./ar/risky_use/register_intake.json")).default,
    },
    {
      locale: "zh",
      key: "register_intake",
      loader: async () =>
        (await import("./zh/risky_use/register_intake.json")).default,
    },
    {
      locale: "en",
      key: "learn",
      loader: async () => (await import("./en/risky_use/learn.json")).default,
    },
    {
      locale: "sv",
      key: "learn",
      loader: async () => (await import("./sv/risky_use/learn.json")).default,
    },
    {
      locale: "ar",
      key: "learn",
      loader: async () => (await import("./ar/risky_use/learn.json")).default,
    },
    {
      locale: "zh",
      key: "learn",
      loader: async () => (await import("./zh/risky_use/learn.json")).default,
    },
    {
      locale: "en",
      key: "research",
      routes: ["/", "research"],
      loader: async () => (await import("./en/research.json")).default,
    },
    {
      locale: "sv",
      key: "research",
      routes: ["/", "research"],
      loader: async () => (await import("./sv/research.json")).default,
    },
    {
      locale: "ar",
      key: "research",
      routes: ["/", "research"],
      loader: async () => (await import("./ar/research.json")).default,
    },
    {
      locale: "zh",
      key: "research",
      routes: ["/", "research"],
      loader: async () => (await import("./zh/research.json")).default,
    },
    {
      locale: "en",
      key: "risk_situations",
      loader: async () =>
        (await import("./en/say_no/risk_situations.json")).default,
    },
    {
      locale: "sv",
      key: "risk_situations",
      loader: async () =>
        (await import("./sv/say_no/risk_situations.json")).default,
    },
    {
      locale: "ar",
      key: "risk_situations",
      loader: async () =>
        (await import("./ar/say_no/risk_situations.json")).default,
    },
    {
      locale: "zh",
      key: "risk_situations",
      loader: async () =>
        (await import("./zh/say_no/risk_situations.json")).default,
    },
    {
      locale: "en",
      key: "five_strategies",
      loader: async () =>
        (await import("./en/say_no/five_strategies.json")).default,
    },
    {
      locale: "sv",
      key: "five_strategies",
      loader: async () =>
        (await import("./sv/say_no/five_strategies.json")).default,
    },
    {
      locale: "ar",
      key: "five_strategies",
      loader: async () =>
        (await import("./ar/say_no/five_strategies.json")).default,
    },
    {
      locale: "zh",
      key: "five_strategies",
      loader: async () =>
        (await import("./zh/say_no/five_strategies.json")).default,
    },
    {
      locale: "en",
      key: "body_language",
      loader: async () =>
        (await import("./en/say_no/body_language.json")).default,
    },
    {
      locale: "sv",
      key: "body_language",
      loader: async () =>
        (await import("./sv/say_no/body_language.json")).default,
    },
    {
      locale: "ar",
      key: "body_language",
      loader: async () =>
        (await import("./ar/say_no/body_language.json")).default,
    },
    {
      locale: "zh",
      key: "body_language",
      loader: async () =>
        (await import("./zh/say_no/body_language.json")).default,
    },
    {
      locale: "en",
      key: "relaxation",
      loader: async () =>
        (await import("./en/feel_better/relaxation.json")).default,
    },
    {
      locale: "sv",
      key: "relaxation",
      loader: async () =>
        (await import("./sv/feel_better/relaxation.json")).default,
    },
    {
      locale: "ar",
      key: "relaxation",
      loader: async () =>
        (await import("./ar/feel_better/relaxation.json")).default,
    },
    {
      locale: "zh",
      key: "relaxation",
      loader: async () =>
        (await import("./zh/feel_better/relaxation.json")).default,
    },
    {
      locale: "en",
      key: "positive_thoughts",
      loader: async () =>
        (await import("./en/feel_better/positive_thoughts.json")).default,
    },
    {
      locale: "sv",
      key: "positive_thoughts",
      loader: async () =>
        (await import("./sv/feel_better/positive_thoughts.json")).default,
    },
    {
      locale: "ar",
      key: "positive_thoughts",
      loader: async () =>
        (await import("./ar/feel_better/positive_thoughts.json")).default,
    },
    {
      locale: "zh",
      key: "positive_thoughts",
      loader: async () =>
        (await import("./zh/feel_better/positive_thoughts.json")).default,
    },
    {
      locale: "en",
      key: "cope",
      loader: async () => (await import("./en/feel_better/cope.json")).default,
    },
    {
      locale: "sv",
      key: "cope",
      loader: async () => (await import("./sv/feel_better/cope.json")).default,
    },
    {
      locale: "ar",
      key: "cope",
      loader: async () => (await import("./ar/feel_better/cope.json")).default,
    },
    {
      locale: "zh",
      key: "cope",
      loader: async () => (await import("./zh/feel_better/cope.json")).default,
    },
  ],
  preprocess: "preserveArrays",
};

export const {
  t,
  loading,
  locales,
  locale,
  translations,
  loadTranslations,
  addTranslations,
  setLocale,
  setRoute,
  // eslint-disable-next-line new-cap
} = new i18n(config);
