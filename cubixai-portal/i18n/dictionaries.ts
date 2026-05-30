import type { Locale } from "./config";
import zh from "./dictionaries/zh.json";
import en from "./dictionaries/en.json";

const dictionaries = { zh, en } as const;

export type Dictionary = typeof zh;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
