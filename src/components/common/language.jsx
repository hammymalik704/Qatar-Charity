import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from "react";
import { dictionary, months } from "./urdu";

const LanguageContext = createContext({ lang: "en", rtl: false, toggle: () => {} });

export const useLang = () => useContext(LanguageContext);

const textAttrs = ["placeholder", "aria-label", "title", "alt"];
const skipTags = new Set(["SCRIPT", "STYLE", "TEXTAREA", "NOSCRIPT", "CODE"]);

const textStore = new WeakMap();
const attrStore = new WeakMap();

const dateWord = (value) => months[value] || value;

const lookup = (text) => {
  const key = text.replace(/\s+/g, " ").trim();
  if (!key) return null;
  if (dictionary[key]) return dictionary[key];
  if (months[key]) return months[key];

  const date = key.match(/^(\d{2})-([A-Za-z]{3})-(\d{4})$/);
  if (date && months[date[2]]) return `${date[1]} ${months[date[2]]} ${date[3]}`;

  const t = (value) => lookup(value) || value;
  let m;

  if ((m = key.match(/^["“](.+)["”]$/))) return `“${t(m[1])}”`;
  if ((m = key.match(/^Last (\d+) Months?$/))) return `پچھلے ${m[1]} ماہ`;

  if ((m = key.match(/^(.+): All$/))) return `${t(m[1])}: تمام`;
  if ((m = key.match(/^(\d+) campaigns? (approved|rejected)\.$/i))) {
    const one = m[1] === "1";
    const word = m[2].toLowerCase() === "approved" ? "منظور" : "مسترد";
    return `${m[1]} ${one ? "مہم" : "مہمات"} ${word} کر دی ${one ? "گئی" : "گئیں"}۔`;
  }
  if ((m = key.match(/^(.+) was added but flagged: this National ID already exists\.$/)))
    return `${m[1]} شامل کر دیا گیا لیکن نشان زد ہے: یہ قومی شناختی نمبر پہلے سے موجود ہے۔`;
  if ((m = key.match(/^(.+) added as (.+)\.$/))) return `${m[1]} کو ${m[2]} کے طور پر شامل کر دیا گیا۔`;
  if ((m = key.match(/^Synced with Sandi at (.+)\.$/))) return `سندی کے ساتھ ${m[1]} پر ہم آہنگ کیا گیا۔`;
  if ((m = key.match(/^"(.+)" created and sent for Authority approval\.$/)))
    return `"${m[1]}" بنا دی گئی اور اتھارٹی کی منظوری کے لیے بھیج دی گئی۔`;
  if ((m = key.match(/^(.+) uploaded and sent for Authority review\.$/)))
    return `${m[1]} اپ لوڈ ہو گئی اور اتھارٹی کے جائزے کے لیے بھیج دی گئی۔`;
  if ((m = key.match(/^(#RPT-\d+) \((.+), (.+)\) is being generated\.$/)))
    return `${m[1]} (${t(m[2])}، ${t(m[3])}) تیار کی جا رہی ہے۔`;
  if ((m = key.match(/^(.+) is not a supported file type\.$/))) return `${m[1]} معاون فائل کی قسم نہیں ہے۔`;
  if ((m = key.match(/^(.+) is larger than 10MB\.$/))) return `${m[1]} کا سائز 10MB سے زیادہ ہے۔`;
  if ((m = key.match(/^Remove (.+)$/))) return `${m[1]} ہٹائیں`;
  if ((m = key.match(/^Donation trends from (\w+) to (\w+)$/)))
    return `${dateWord(m[1])} سے ${dateWord(m[2])} تک عطیات کے رجحانات`;

  return null;
};

const translateText = (text) => {
  const found = lookup(text);
  if (!found) return text;
  return text.match(/^\s*/)[0] + found + text.match(/\s*$/)[0];
};

const applyText = (node) => {
  const value = node.nodeValue;
  const entry = textStore.get(node);
  if (entry && entry.translated === value) return;
  const next = translateText(value);
  if (next === value) {
    textStore.delete(node);
    return;
  }
  textStore.set(node, { original: value, translated: next });
  node.nodeValue = next;
};

const applyAttr = (element, name) => {
  const value = element.getAttribute(name);
  if (value === null) return;
  const entries = attrStore.get(element) || {};
  const entry = entries[name];
  if (entry && entry.translated === value) return;
  const next = translateText(value);
  if (next === value) {
    if (entry) delete entries[name];
    return;
  }
  entries[name] = { original: value, translated: next };
  attrStore.set(element, entries);
  element.setAttribute(name, next);
};

const skipped = (element) => skipTags.has(element.tagName) || element.hasAttribute("data-notranslate");

const walk = (node, text, attr) => {
  if (node.nodeType === 3) {
    text(node);
    return;
  }
  if (node.nodeType !== 1 || skipped(node)) return;
  textAttrs.forEach((name) => attr(node, name));
  node.childNodes.forEach((child) => walk(child, text, attr));
};

const restoreText = (node) => {
  const entry = textStore.get(node);
  if (entry && node.nodeValue === entry.translated) node.nodeValue = entry.original;
  textStore.delete(node);
};

const restoreAttr = (element, name) => {
  const entries = attrStore.get(element);
  const entry = entries && entries[name];
  if (entry && element.getAttribute(name) === entry.translated) element.setAttribute(name, entry.original);
  if (entries) delete entries[name];
};

const readStored = () => {
  try {
    return localStorage.getItem("lang") === "ur" ? "ur" : "en";
  } catch {
    return "en";
  }
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readStored);

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lang", lang);
    } catch {}
    if (lang !== "ur") return undefined;

    walk(document.body, applyText, applyAttr);

    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        if (record.type === "characterData") {
          if (!record.target.parentElement || !skipped(record.target.parentElement)) applyText(record.target);
        } else if (record.type === "attributes") {
          if (!skipped(record.target)) applyAttr(record.target, record.attributeName);
        } else {
          record.addedNodes.forEach((added) => walk(added, applyText, applyAttr));
        }
      });
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: textAttrs,
    });

    return () => {
      observer.disconnect();
      walk(document.body, restoreText, restoreAttr);
    };
  }, [lang]);

  const toggle = useCallback(() => {
    const root = document.documentElement;
    root.classList.add("lang-switching");
    setTimeout(() => {
      setLang((current) => (current === "ur" ? "en" : "ur"));
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("lang-switching")));
    }, 200);
  }, []);

  const value = useMemo(() => ({ lang, rtl: lang === "ur", toggle }), [lang, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
