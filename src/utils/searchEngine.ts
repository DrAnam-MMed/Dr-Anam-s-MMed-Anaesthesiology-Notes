import { FULL_CONTENT_SECTIONS } from 'virtual:study-search-index';
import {
  ANAESTHESIOLOGY_SUBSECTIONS,
  DRUG_PROFILES,
  EQUIPMENTS_SUBSECTIONS,
  ICU_SUBSECTIONS,
  PAIN_SUBSECTIONS,
  PAST_YEAR_QUESTIONS,
  PHARMACOLOGY_SUBSECTIONS,
  SAMPLE_NOTES,
} from '../data/curriculum';

export type SearchItemType =
  | 'Pharmacology'
  | 'Equipments'
  | 'Anaesthesiology'
  | 'ICU'
  | 'Pain'
  | 'Note'
  | 'Drug'
  | 'Past Year';

export interface SearchResultItem {
  id: string;
  type: SearchItemType;
  title: string;
  subtitle: string;
  category: string;
  snippet?: string;
  isSectionHit?: boolean;
  targetNoteId?: string;
  targetQuestionId?: string;
  targetPharmacologyId?: string;
  targetEquipmentsId?: string;
  targetAnaesthesiologyId?: string;
  targetIcuId?: string;
  targetPainId?: string;
  targetSectionId?: string;
}

interface IndexedDoc {
  item: SearchResultItem;
  rawBody: string;
  normTitle: string;
  normCategory: string;
  normHeadings: string;
  normBody: string;
  normAll: string;
}

const SUB_SUP_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
  '½': '1/2',
  'α': 'alpha',
  'β': 'beta',
  'γ': 'gamma',
  'δ': 'delta',
  'κ': 'kappa',
  'μ': 'mu',
  'µ': 'mu',
  'τ': 'tau',
  'σ': 'sigma',
  '–': '-',
  '—': '-',
  '−': '-',
  '’': "'",
  '‘': "'",
  '“': '"',
  '”': '"',
};

export function normalizeSearchText(input: string): string {
  let out = input.toLowerCase();
  out = out.replace(/[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻½αβγδκμµτσ–—−’‘“”]/g, (ch) => SUB_SUP_MAP[ch] ?? ch);
  // Also allow subscript underscores like q_h, e_h, cl_int, t_1/2, v_d to match qh, eh, clint, t1/2, vd
  const compactMath = out.replace(/([a-z0-9])_([a-z0-9/]+)/g, '$1$2');
  const spacedUnderscore = out.replace(/_/g, ' ');
  return compactMath === spacedUnderscore ? spacedUnderscore : `${spacedUnderscore} ${compactMath}`;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildTokenDisplayRegexPattern(token: string): string {
  // Allow ASCII digits/greek words to highlight Unicode subscripts/symbols in raw display text
  const reverseMap: Record<string, string> = {
    '0': '[0₀⁰]',
    '1': '[1₁¹]',
    '2': '[2₂²]',
    '3': '[3₃³]',
    '4': '[4₄⁴]',
    '5': '[5₅⁵]',
    '6': '[6₆⁶]',
    '7': '[7₇⁷]',
    '8': '[8₈⁸]',
    '9': '[9₉⁹]',
    '-': '[-–—−]',
  };
  let pattern = '';
  for (const ch of token.toLowerCase()) {
    pattern += reverseMap[ch] ?? escapeRegExp(ch);
  }
  return pattern;
}

export function buildHighlightRegex(query: string): RegExp | null {
  const tokens = tokenizeQuery(query)
    .filter((t) => t.length >= 2)
    .sort((a, b) => b.length - a.length);
  if (tokens.length === 0) return null;
  const parts = tokens.map(buildTokenDisplayRegexPattern);
  return new RegExp(`(${parts.join('|')})`, 'gi');
}

function tokenizeQuery(query: string): string[] {
  const norm = query
    .toLowerCase()
    .replace(/[₀-₉⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻½αβγδκμµτσ–—−’‘“”]/g, (ch) => SUB_SUP_MAP[ch] ?? ch)
    .replace(/_/g, '');
  return norm
    .split(/\s+/)
    .map((t) => t.replace(/^[^\w/+%-]+|[^\w/+%-]+$/g, ''))
    .filter(Boolean);
}

function buildContextualSnippet(rawText: string, query: string, tokens: string[]): string {
  const clean = rawText.replace(/\s+/g, ' ').trim();
  if (!clean) return '';

  let matchIndex = -1;
  const trimmedQ = query.trim();
  if (trimmedQ.length >= 2) {
    const phrasePattern = buildTokenDisplayRegexPattern(trimmedQ).replace(/\s+/g, '\\s+');
    try {
      const m = new RegExp(phrasePattern, 'i').exec(clean);
      if (m) matchIndex = m.index;
    } catch {
      // ignore invalid regex
    }
  }

  if (matchIndex === -1) {
    for (const tok of tokens) {
      try {
        const wb = new RegExp(`\\b${buildTokenDisplayRegexPattern(tok)}`, 'i').exec(clean);
        if (wb) {
          matchIndex = wb.index;
          break;
        }
        const sub = new RegExp(buildTokenDisplayRegexPattern(tok), 'i').exec(clean);
        if (sub) {
          matchIndex = sub.index;
          break;
        }
      } catch {
        const idx = clean.toLowerCase().indexOf(tok.toLowerCase());
        if (idx !== -1) {
          matchIndex = idx;
          break;
        }
      }
    }
  }

  if (matchIndex === -1) {
    return clean.length > 155 ? `${clean.slice(0, 152)}…` : clean;
  }

  const windowBefore = 52;
  const windowTotal = 165;
  let start = Math.max(0, matchIndex - windowBefore);
  if (start > 0) {
    const nextSpace = clean.indexOf(' ', start);
    if (nextSpace !== -1 && nextSpace < matchIndex) {
      start = nextSpace + 1;
    }
  }
  let end = Math.min(clean.length, start + windowTotal);
  if (end < clean.length) {
    const lastSpace = clean.lastIndexOf(' ', end);
    if (lastSpace > matchIndex + 10) {
      end = lastSpace;
    }
  }

  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  return `${prefix}${clean.slice(start, end).trim()}${suffix}`;
}

let cachedDocs: IndexedDoc[] | null = null;
let cachedDefaultItems: SearchResultItem[] | null = null;

function buildUnifiedIndex(): { docs: IndexedDoc[]; defaults: SearchResultItem[] } {
  if (cachedDocs && cachedDefaultItems) {
    return { docs: cachedDocs, defaults: cachedDefaultItems };
  }

  const docs: IndexedDoc[] = [];
  const defaults: SearchResultItem[] = [];

  const pushDoc = (
    item: SearchResultItem,
    headings: string,
    rawBody: string,
    includeInDefaults = false
  ) => {
    if (includeInDefaults) {
      defaults.push(item);
    }
    const normTitle = normalizeSearchText(item.title);
    const normCategory = normalizeSearchText(`${item.type} ${item.category}`);
    const normHeadings = normalizeSearchText(headings);
    const normBody = normalizeSearchText(`${item.subtitle} ${rawBody}`);
    docs.push({
      item,
      rawBody,
      normTitle,
      normCategory,
      normHeadings,
      normBody,
      normAll: `${normTitle} ${normCategory} ${normHeadings} ${normBody}`,
    });
  };

  // 1. Subsection overviews (Pharmacology, Equipments, Anaesthesiology, ICU, Pain)
  for (const sub of PHARMACOLOGY_SUBSECTIONS) {
    const eqText = (sub.equations ?? [])
      .map((e) => `${e.name} ${e.formula} ${e.interpretation}`)
      .join(' ');
    const kpText = sub.keyPoints.map((kp) => `${kp.heading} ${kp.items.join(' ')}`).join(' ');
    const tblText = sub.table
      ? `${sub.table.caption} ${sub.table.headers.join(' ')} ${sub.table.rows.flat().join(' ')}`
      : '';
    pushDoc(
      {
        id: sub.id,
        type: 'Pharmacology',
        title: sub.title,
        subtitle: sub.subtitle,
        category: `Pharmacology · Subsection ${sub.number}`,
        targetPharmacologyId: sub.id,
      },
      sub.keyPoints.map((kp) => kp.heading).join(' · '),
      `${sub.summary} ${eqText} ${kpText} ${tblText} ${sub.clinicalPearl}`,
      true
    );
  }

  for (const sub of EQUIPMENTS_SUBSECTIONS) {
    pushDoc(
      {
        id: sub.id,
        type: 'Equipments',
        title: sub.title,
        subtitle: sub.subtitle,
        category: `Equipments · Subsection ${sub.number}`,
        targetEquipmentsId: sub.id,
      },
      sub.title,
      sub.subtitle,
      true
    );
  }

  for (const sub of ANAESTHESIOLOGY_SUBSECTIONS) {
    pushDoc(
      {
        id: sub.id,
        type: 'Anaesthesiology',
        title: sub.title,
        subtitle: sub.subtitle,
        category: `Anaesthesiology · Subsection ${sub.number}`,
        targetAnaesthesiologyId: sub.id,
      },
      sub.title,
      sub.subtitle,
      true
    );
  }

  for (const sub of ICU_SUBSECTIONS) {
    pushDoc(
      {
        id: sub.id,
        type: 'ICU',
        title: sub.title,
        subtitle: sub.subtitle,
        category: `ICU · Subsection ${sub.number}`,
        targetIcuId: sub.id,
      },
      sub.title,
      sub.subtitle,
      true
    );
  }

  for (const sub of PAIN_SUBSECTIONS) {
    pushDoc(
      {
        id: sub.id,
        type: 'Pain',
        title: sub.title,
        subtitle: sub.subtitle,
        category: `Pain · Subsection ${sub.number}`,
        targetPainId: sub.id,
      },
      sub.title,
      sub.subtitle,
      true
    );
  }

  // 2. Featured Sample Notes (including Physiology)
  for (const n of SAMPLE_NOTES) {
    const eqText = (n.keyEquations ?? [])
      .map((e) => `${e.name} ${e.formula} ${e.interpretation}`)
      .join(' ');
    const secText = n.sections
      .map((s) => `${s.heading} ${s.body.join(' ')} ${(s.bulletPoints ?? []).join(' ')}`)
      .join(' ');
    const tblText = n.table
      ? `${n.table.caption} ${n.table.headers.join(' ')} ${n.table.rows.flat().join(' ')}`
      : '';
    pushDoc(
      {
        id: n.id,
        type: 'Note',
        title: n.title,
        subtitle: n.subtitle,
        category: `${n.moduleTitle} · ${n.chapterNumber}`,
        targetNoteId: n.id,
      },
      n.sections.map((s) => s.heading).join(' · '),
      `${n.leadParagraph} ${eqText} ${secText} ${tblText} ${n.clinicalPearl.title} ${n.clinicalPearl.content}`,
      true
    );
  }

  // 3. Quick Drug Profiles
  for (const d of DRUG_PROFILES) {
    const targetPharmacologyId =
      d.id === 'sevoflurane'
        ? 'pharm-inhalational-agents'
        : d.id === 'rocuronium'
        ? 'pharm-muscle-relaxants'
        : d.id === 'remifentanil'
        ? 'pharm-opioids'
        : 'pharm-hypnotic-agents';
    const metricsText = d.metrics.map((m) => `${m.label}: ${m.value}`).join(' · ');
    pushDoc(
      {
        id: d.id,
        type: 'Drug',
        title: d.name,
        subtitle: `${d.classLabel} — ${d.inductionDose}`,
        category: 'Pharmacology Quick Reference',
        targetPharmacologyId,
      },
      `${d.name} ${d.classLabel}`,
      `${d.mechanism} Onset: ${d.onset}. Clearance: ${d.clearance}. CSHT: ${d.contextSensitiveHalfTime}. ${metricsText}. ${d.keyPearl}`,
      true
    );
  }

  // 4. Past Years Archive Questions
  for (const q of PAST_YEAR_QUESTIONS) {
    const ptsText = q.modelAnswer.structuredPoints
      .map((p) => `${p.heading} ${p.details.join(' ')}`)
      .join(' ');
    const tblText = q.modelAnswer.table
      ? `${q.modelAnswer.table.caption} ${q.modelAnswer.table.headers.join(' ')} ${q.modelAnswer.table.rows.flat().join(' ')}`
      : '';
    pushDoc(
      {
        id: q.id,
        type: 'Past Year',
        title: `${q.year} ${q.part} · ${q.subject}`,
        subtitle: q.question,
        category: `${q.format} · ${q.marks}`,
        targetQuestionId: q.id,
      },
      q.modelAnswer.structuredPoints.map((p) => p.heading).join(' · '),
      `${q.question} ${q.clinicalContext} ${q.modelAnswer.summary} ${ptsText} ${tblText} ${q.examinerTip}`,
      true
    );
  }

  // 5. Full-Text Study Sections extracted dynamically from all *Content.tsx & *PyqSection.tsx files
  for (const sec of FULL_CONTENT_SECTIONS) {
    const item: SearchResultItem = {
      id: sec.id,
      type: sec.module,
      title: sec.sectionTitle,
      subtitle: `${sec.subsectionNumber ? `${sec.subsectionNumber} ` : ''}${sec.subsectionTitle}`,
      category: `${sec.module} · ${sec.subsectionTitle}`,
      isSectionHit: true,
      targetSectionId: sec.sectionId,
    };

    if (sec.module === 'Pharmacology') item.targetPharmacologyId = sec.subsectionId;
    else if (sec.module === 'Equipments') item.targetEquipmentsId = sec.subsectionId;
    else if (sec.module === 'Anaesthesiology') item.targetAnaesthesiologyId = sec.subsectionId;
    else if (sec.module === 'ICU') item.targetIcuId = sec.subsectionId;
    else if (sec.module === 'Pain') item.targetPainId = sec.subsectionId;

    pushDoc(
      item,
      `${sec.subsectionTitle} ${sec.sectionTitle} ${sec.headings}`,
      sec.text,
      false
    );
  }

  cachedDocs = docs;
  cachedDefaultItems = defaults;
  return { docs, defaults };
}

export function searchStudyContent(query: string): {
  results: SearchResultItem[];
  totalCount: number;
} {
  const { docs, defaults } = buildUnifiedIndex();
  const trimmed = query.trim();
  if (!trimmed) {
    return { results: defaults, totalCount: defaults.length };
  }

  const tokens = tokenizeQuery(trimmed);
  if (tokens.length === 0) {
    return { results: defaults, totalCount: defaults.length };
  }

  const normPhrase = tokens.join(' ');
  const tokenRegexes = tokens.map((t) => {
    const escaped = escapeRegExp(t);
    return {
      token: t,
      wordBoundary: new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i'),
      prefixBoundary: new RegExp(`(?:^|[^a-z0-9])${escaped}`, 'i'),
    };
  });

  const scored: Array<{ item: SearchResultItem; score: number }> = [];

  for (const doc of docs) {
    let matchesAll = true;
    for (const tok of tokens) {
      if (!doc.normAll.includes(tok)) {
        matchesAll = false;
        break;
      }
    }
    if (!matchesAll) continue;

    let score = 0;

    if (normPhrase.length >= 2) {
      if (doc.normTitle.includes(normPhrase)) score += 220;
      else if (doc.normHeadings.includes(normPhrase)) score += 135;
      else if (doc.normBody.includes(normPhrase)) score += 65;
    }

    for (const tr of tokenRegexes) {
      if (tr.wordBoundary.test(doc.normTitle)) score += 70;
      else if (tr.prefixBoundary.test(doc.normTitle)) score += 50;
      else if (doc.normTitle.includes(tr.token)) score += 32;

      if (tr.wordBoundary.test(doc.normHeadings)) score += 42;
      else if (tr.prefixBoundary.test(doc.normHeadings)) score += 26;
      else if (doc.normHeadings.includes(tr.token)) score += 15;

      if (tr.wordBoundary.test(doc.normBody)) score += 22;
      else if (tr.prefixBoundary.test(doc.normBody)) score += 14;
      else if (doc.normBody.includes(tr.token)) score += 7;

      if (doc.normCategory.includes(tr.token)) score += 10;
    }

    // Slight boost for exact section hits when body/heading matches, and for top-level subsection hits when title matches
    if (doc.item.isSectionHit) {
      score += 8;
    } else if (doc.normTitle.includes(normPhrase)) {
      score += 25;
    }

    const snippet = buildContextualSnippet(doc.rawBody, trimmed, tokens);
    scored.push({
      item: {
        ...doc.item,
        snippet: snippet || doc.item.subtitle,
      },
      score,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  const MAX_RESULTS = 50;
  return {
    results: scored.slice(0, MAX_RESULTS).map((s) => s.item),
    totalCount: scored.length,
  };
}
