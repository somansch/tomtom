// The page's languages. A new one: add its file here, and its code to
// `locales` in astro.config.mjs.
import en from "./en.json";
import de from "./de.json";
import fr from "./fr.json";
import es from "./es.json";
import it from "./it.json";
import nl from "./nl.json";
import pl from "./pl.json";
import pt from "./pt.json";
import cs from "./cs.json";
import da from "./da.json";
import et from "./et.json";
import fi from "./fi.json";
import el from "./el.json";
import hu from "./hu.json";
import id from "./id.json";
import ja from "./ja.json";
import ko from "./ko.json";
import lt from "./lt.json";
import lv from "./lv.json";
import nb from "./nb.json";
import ro from "./ro.json";
import ru from "./ru.json";
import sk from "./sk.json";
import sv from "./sv.json";
import th from "./th.json";
import tr from "./tr.json";
import ca from "./ca.json";
import zhHant from "./zh-Hant.json";
import ar from "./ar.json";
import he from "./he.json";
import haWords from "./ha-words.json";

export const DEFAULT_LOCALE = "en";
export const LOCALES = {
  en: { name: "English", strings: en },
  de: { name: "Deutsch", strings: de },
  fr: { name: "Français", strings: fr },
  es: { name: "Español", strings: es },
  it: { name: "Italiano", strings: it },
  nl: { name: "Nederlands", strings: nl },
  pl: { name: "Polski", strings: pl },
  pt: { name: "Português", strings: pt },
  cs: { name: "Čeština", strings: cs },
  da: { name: "Dansk", strings: da },
  et: { name: "Eesti", strings: et },
  fi: { name: "Suomi", strings: fi },
  el: { name: "Ελληνικά", strings: el },
  hu: { name: "Magyar", strings: hu },
  id: { name: "Bahasa Indonesia", strings: id },
  ja: { name: "日本語", strings: ja },
  ko: { name: "한국어", strings: ko },
  lt: { name: "Lietuvių", strings: lt },
  lv: { name: "Latviešu", strings: lv },
  nb: { name: "Norsk bokmål", strings: nb },
  ro: { name: "Română", strings: ro },
  ru: { name: "Русский", strings: ru },
  sk: { name: "Slovenčina", strings: sk },
  sv: { name: "Svenska", strings: sv },
  th: { name: "ไทย", strings: th },
  tr: { name: "Türkçe", strings: tr },
  ca: { name: "Català", strings: ca },
  "zh-Hant": { name: "繁體中文", strings: zhHant },
  ar: { name: "العربية", strings: ar },
  he: { name: "עברית", strings: he },
};

// The page's address in a language, below the site's base.
export function localeUrl(base, locale) {
  return locale === DEFAULT_LOCALE ? base : `${base}${locale}/`;
}

// Home Assistant's own menu words, read from its frontend, put into a text.
export function withHaWords(locale, text) {
  const words = haWords[locale] || haWords.en;
  return text.replace(/\{(\w+)\}/g, (match, key) => words[key] || match);
}

// A documentation page's address below its language's root.
export function docPath(slug) {
  return slug === "overview" ? "docs/" : `docs/${slug}/`;
}
