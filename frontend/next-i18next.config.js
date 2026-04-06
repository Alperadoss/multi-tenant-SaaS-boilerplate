/** @type {import('next-i18next').UserConfig} */
const config = {
  i18n: {
    locales: ["en", "tr"],
    defaultLocale: "en",
    localeDetection: false,
  },
  defaultNS: "common",
  localePath:
    typeof window === "undefined"
      ? require("path").resolve("./public/locales")
      : "/public/locales",
  ns: ["common"],
  reloadOnPrerender: process.env.NODE_ENV === "development",
};

module.exports = config;
