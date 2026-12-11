/**
 * Content model for Vietnam, Becoming 2030.
 *
 * Rule of the data layer: every VERIFIED item carries `src` — the page number(s) in
 * "British Council in Viet Nam — Annual Report 2024–25". SPECULATIVE items (the 2030
 * visions, campaign lines) carry no `src` and are rendered with a visible "vision" label.
 */
export type Lang = 'en' | 'vi';
export type L = { en: string; vi: string };

/** How strong the evidence is. Never present a lower level as a higher one. */
export type Evidence =
  | 'activity' // something that was delivered
  | 'output' // a countable result of delivery
  | 'outcome' // a demonstrated change reported in the source
  | 'ambition'; // a stated long-term aim — not achieved impact

export type WorldId = 'heritage' | 'together' | 'postcode' | 'delta' | 'learn' | 'discovery';

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: L;
  evidence: Evidence;
  src: number;
  /** optional visualisation */
  viz?: 'dots' | 'ring';
  /** for ring: percentage 0–100 */
  pct?: number;
  pctLabel?: L;
}

export interface Story {
  title: L;
  body: L;
  projects: string[];
  photo?: string;
  caption?: L;
  src: number[];
}

export interface Person {
  /** Names are printed exactly as in the report (which omits Vietnamese diacritics). */
  name: string;
  role: L;
  /** Verbatim (EN) from the report; VI is a working translation flagged for approval. */
  quote?: L;
  photo?: string;
  /** Report page where the person or their project appears. */
  src: number;
  /**
   * DEMO ONLY. When set, the quote does not come from the report: it was copied verbatim from the
   * published interview at `url`. Needs the speaker's permission (or a fresh interview) before launch.
   */
  ext?: { pub: string; date: string; url: string };
}

export interface World {
  id: WorldId;
  n: number;
  color: string;
  ink: string;
  title: L;
  short: L;
  /** Screen A — speculative provocation */
  imagine: L;
  imagineSub: L;
  /** Screen B — speculative scenes. NOT facts. */
  visions: L[];
  /** Screen C — verified */
  happeningLead: L;
  stories: Story[];
  /** Screen D — verified */
  stats: Stat[];
  statsNote: L;
  /** Screen E — verified */
  people: Person[];
  peopleNote?: L;
  /** Screen F — aspiration */
  becoming: L;
  /** Share card */
  pledge: L;
  fact: L;
  factSrc: number;
  motion: L;
  rationale: L;
}

export type Strand = 'arts' | 'he' | 'studyuk' | 'ispf' | 'youth' | 'english' | 'teaching' | 'exams' | 'org';

export interface Figure {
  text: L;
  evidence: Evidence;
  src: number;
}

export interface Project {
  id: string;
  name: L;
  strand: Strand;
  worlds: WorldId[];
  summary: L;
  partners: string[];
  places: string[];
  figures: Figure[];
  ambition?: L;
  pages: number[];
  /** Set when the report gives too little to tell the story responsibly. */
  flag?: L;
}

export interface Place {
  id: string;
  name: L;
  country: 'vn' | 'uk';
  lat: number;
  lon: number;
  major?: boolean;
}
