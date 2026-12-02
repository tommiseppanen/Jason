import { I18n } from 'i18n-js';
import * as RNLocalize from 'react-native-localize';

import en from './en.json';
import fi from './fi.json';

const i18n = new I18n({
  en,
  fi,
});

i18n.enableFallback = true;
i18n.defaultLocale = 'en';

const locales = RNLocalize.getLocales();
if (Array.isArray(locales) && locales.length > 0) {
  i18n.locale = locales[0].languageCode;
}

export function strings(name, params = {}) {
  return i18n.t(name, params);
}

export default i18n;
