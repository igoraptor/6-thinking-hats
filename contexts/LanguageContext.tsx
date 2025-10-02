import React, { createContext, useState, useMemo, ReactNode } from 'react';
import { Language } from '../types';
import { translations } from '../i18n/translations';

type HatRelatedKey = 'hatNames' | 'hatDescriptions' | 'hatReminders';
type ErrorKey = 'errors';

type TranslationObject = typeof translations.en;

// FIX: Constrain keyof to string to avoid issues with symbols in template literal types.
type NestedKey<T extends HatRelatedKey> = `${T}.${keyof TranslationObject[T] & string}`;
type ErrorNestedKey = `errors.${keyof TranslationObject['errors']}`;

// FIX: Exclude keys that point to nested objects to resolve type ambiguity with template literal keys.
type TranslationKey = Exclude<keyof TranslationObject, ErrorKey | HatRelatedKey>;

type FullTranslationKey = TranslationKey | NestedKey<HatRelatedKey> | ErrorNestedKey;


interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: FullTranslationKey) => string;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>('en');

  // FIX: Aligned the function signature with the LanguageContextType interface for better type safety.
  const t = (key: FullTranslationKey): string => {
    const keys = key.split('.');
    let result: any = translations[lang];
    for (const k of keys) {
      result = result?.[k];
    }
    // FIX: Ensure that if a translation key points to an object, the key itself is returned instead of the object.
    return typeof result === 'string' ? result : key;
  };

  const value = useMemo(() => ({ lang, setLang, t }), [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
