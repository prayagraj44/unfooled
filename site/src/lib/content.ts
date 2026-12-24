/*
 * Reads content/site.yaml, the one place for words, links and switches.
 * A missing or empty value stops the build with one plain line, so a half-broken page never ships.
 */
import { parse } from "yaml";
import raw from "../../content/site.yaml?raw";

export interface Pattern {
  id: string;
  name: string;
  example: string;
  why: string;
  fixed?: boolean;
}

/** One picture of the panel, from public/panel/. */
export interface Shot {
  image: string;
  width: number;
  height: number;
  title: string;
  text: string;
  alt: string;
}

export interface Content {
  seo: { title: string; description: string };
  links: { store: string; article: string; source: string; author: string; counter: string };
  button: { soon: string; live: string };
  nav: { demo: string; limits: string; data: string };
  hero: { listed: string; joiner: string; honest: string; note: string; intro: string; price: string; try: string };
  demo: {
    title: string;
    caption: string;
    frame: string;
    switch: string;
    off: string;
    on: string;
    listTitle: string;
    fixed: string;
    marked: string;
  };
  patterns: Pattern[];
  item: {
    title: string;
    alt: string;
    wide: { width: number; height: number };
    narrow: { width: number; height: number };
    points: { title: string; text: string }[];
    real: {
      title: string;
      text: string;
      shots: { image: string; width: number; height: number; text: string; alt: string }[];
    }[];
    emi: { image: string; title: string; text: string; alt: string; width: number; height: number }[];
  };
  panel: { title: string; text: string; previous: string; next: string; shots: Shot[] };
  limits: { title: string; items: { title: string; text: string }[] };
  data: { title: string; text: string[] };
  status: { title: string; rows: [string, string][] };
  footer: { haiku: string[]; madeBy: string; article: string; source: string; privacy: string };
  labels: { skip: string; theme: string; updated: string };
}

const REQUIRED: Record<string, readonly string[]> = {
  seo: ["title", "description"],
  links: ["author"],
  button: ["soon", "live"],
  nav: ["demo", "limits", "data"],
  hero: ["listed", "joiner", "honest", "note", "intro", "price", "try"],
  demo: ["title", "caption", "frame", "switch", "off", "on", "listTitle", "fixed", "marked"],
  item: ["title", "alt", "wide", "narrow", "points", "real", "emi"],
  panel: ["title", "text", "previous", "next", "shots"],
  limits: ["title", "items"],
  data: ["title", "text"],
  status: ["title", "rows"],
  footer: ["haiku", "madeBy", "article", "source", "privacy"],
  labels: ["skip", "theme", "updated"],
};
/** These may stay empty until the address exists. */
const OPTIONAL_LINKS = ["store", "article", "source", "counter"] as const;

function stop(message: string): never {
  throw new Error(`content/site.yaml: ${message}`);
}

function load(): Content {
  const data = parse(raw) ?? {};
  for (const [section, keys] of Object.entries(REQUIRED)) {
    for (const key of keys) {
      const value = data[section]?.[key];
      if (value === undefined || value === null || value.length === 0) {
        stop(`"${section}.${key}" is missing or empty.`);
      }
    }
  }
  if (!Array.isArray(data.patterns) || data.patterns.length === 0) stop(`"patterns" is empty.`);
  for (const [i, { id, name, example, why }] of data.patterns.entries()) {
    if (!id || !name || !example || !why) stop(`pattern ${i + 1} needs id, name, example and why.`);
  }
  for (const key of OPTIONAL_LINKS) {
    const link = (data.links[key] ??= "");
    if (link && !link.startsWith("https://")) stop(`"links.${key}" must start with https://`);
  }
  return data as Content;
}

export const content = load();
