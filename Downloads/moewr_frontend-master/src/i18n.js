import registry_en from './locales/eng/registry.json';
import registry_so from './locales/som/registry.json';
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import minister_en from "./locales/eng/about/ministers.json";
import minister_so from "./locales/som/about/ministers.json";
import ministry_en from "./locales/eng/about/ministry.json";
import ministry_so from "./locales/som/about/ministry.json";
import water_en from "./locales/eng/department/water.json";
import water_so from "./locales/som/department/water.json";
import energy_en from "./locales/eng/department/energy.json";
import energy_so from "./locales/som/department/energy.json";
import adminFinance_en from "./locales/eng/department/adminFinance.json";
import adminFinance_so from "./locales/som/department/adminFinanace.json";
import policyPlanning_en from "./locales/eng/department/policyplanning.json";
import policyPlanning_so from "./locales/som/department/policyPlanning.json";
import common_en from "./locales/eng/common.json";
import common_so from "./locales/som/common.json";

const resources = {
  en: { registry: registry_en, minister: minister_en, ministry: ministry_en, water: water_en, energy: energy_en, adminFinance: adminFinance_en, policyPlanning: policyPlanning_en, common: common_en },
  so: { registry: registry_so, minister: minister_so, ministry: ministry_so, water: water_so, energy: energy_so, adminFinance: adminFinance_so, policyPlanning: policyPlanning_so, common: common_so },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: ["en", "so"],
    ns: Object.keys(resources.en),
    defaultNS: "minister",
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },
  });

export default i18n;

