import fs from 'fs';
import path from 'path';
import type { Plugin } from 'vite';

export type SearchModuleName =
  | 'Pharmacology'
  | 'Equipments'
  | 'Anaesthesiology'
  | 'ICU'
  | 'Pain';

export interface ContentSectionDoc {
  id: string;
  module: SearchModuleName;
  subsectionId: string;
  subsectionNumber: string;
  subsectionTitle: string;
  sectionId?: string;
  sectionTitle: string;
  headings: string;
  text: string;
}

const VIRTUAL_MODULE_ID = 'virtual:study-search-index';
const RESOLVED_VIRTUAL_MODULE_ID = `\0${VIRTUAL_MODULE_ID}`;
const PYQ_VIRTUAL_MODULE_ID = 'virtual:pyq-archive-registry';
const RESOLVED_PYQ_VIRTUAL_MODULE_ID = `\0${PYQ_VIRTUAL_MODULE_ID}`;

const HTML_ENTITIES: Record<string, string> = {
  nbsp: ' ',
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  rsquo: '’',
  lsquo: '‘',
  ldquo: '“',
  rdquo: '”',
  ndash: '–',
  mdash: '—',
  times: '×',
  divide: '÷',
  plusmn: '±',
  ge: '≥',
  le: '≤',
  ne: '≠',
  asymp: '≈',
  approx: '≈',
  rarr: '→',
  larr: '←',
  harr: '↔',
  uarr: '↑',
  darr: '↓',
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  kappa: 'κ',
  lambda: 'λ',
  mu: 'μ',
  tau: 'τ',
  sigma: 'σ',
  deg: '°',
  prime: '′',
  Prime: '″',
  hellip: '…',
  middot: '·',
  bull: '•',
  minus: '−',
};

function decodeEntities(input: string): string {
  return input
    .replace(/&([a-zA-Z]+);/g, (full, name: string) => HTML_ENTITIES[name] ?? full)
    .replace(/&#(\d+);/g, (_full, dec: string) => {
      const code = Number.parseInt(dec, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_full, hex: string) => {
      const code = Number.parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    });
}

function cleanLatexToText(tex: string): string {
  return tex
    .replace(/\\\\/g, '\\')
    .replace(/\\(?:text|mathrm|mathbf|mathit|operatorname)\s*\{([^{}]*)\}/g, ' $1 ')
    .replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1 / $2 ')
    .replace(/\\(alpha|beta|gamma|delta|kappa|mu|sigma|tau|lambda)/g, ' $1 ')
    .replace(/\\(approx|equiv|sim)/g, ' ≈ ')
    .replace(/\\(to|rightarrow|longrightarrow)/g, ' → ')
    .replace(/\\(leftrightarrow)/g, ' ↔ ')
    .replace(/\\uparrow/g, ' ↑ ')
    .replace(/\\downarrow/g, ' ↓ ')
    .replace(/\\(?:times|cdot)/g, ' × ')
    .replace(/\\(?:ge|geq)/g, ' ≥ ')
    .replace(/\\(?:le|leq)/g, ' ≤ ')
    .replace(/\\ln/g, 'ln')
    .replace(/\\log/g, 'log')
    .replace(/\\%/g, '%')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function isCssOrTechnicalToken(str: string): boolean {
  const s = str.trim();
  if (!s) return true;
  if (/^(#[0-9a-fA-F]{3,8}|M[\d.\s,-]+|[a-z]+-[#A-Za-z0-9/[\].-]+)$/.test(s)) return true;
  // Common Tailwind class string patterns
  if (
    /^(?:flex|grid|block|inline|hidden|relative|absolute|fixed|sticky|w-|h-|p-|px-|py-|pt-|pb-|pl-|pr-|m-|mx-|my-|mt-|mb-|ml-|mr-|space-|gap-|text-\[|bg-|border|rounded|font-|leading-|tracking-|scroll-mt|overflow-|divide-|items-|justify-|shrink|min-|max-|col-span|dark:)/.test(
      s
    ) &&
    !/[.!?]/.test(s) &&
    s.split(/\s+/).every((tok) => /^[a-z0-9:[\]#/.,_%()-]+$/i.test(tok) && /[-:[\]/]/.test(tok))
  ) {
    return true;
  }
  if (/^(?:[a-z]+-){1,}[a-z0-9]+$/i.test(s) && !/\s/.test(s)) {
    // e.g. pk-sec-2, scroll-mt-6, pk-pyq-oct-2013-q1
    if (/^(?:pk|pd|hyp|inh|mr|nmb|la|op|noa|sym|ah|ac|ap|gr|ad|asm|at|diu|antithy|aa|ivf|am|ut|amc|rgo|bp|co|ecg|nmm|doa|temp|dm|ards|cp)-/.test(s)) {
      return true;
    }
  }
  return false;
}

interface SectionBucket {
  sectionId: string;
  headings: string[];
  chunks: string[];
}

const NON_CONTENT_ATTRS = new Set([
  'className',
  'class',
  'style',
  'key',
  'id',
  'href',
  'src',
  'type',
  'role',
  'viewBox',
  'd',
  'points',
  'fill',
  'stroke',
  'strokeWidth',
  'strokeLinecap',
  'strokeLinejoin',
  'strokeDasharray',
  'markerEnd',
  'markerStart',
  'x',
  'y',
  'x1',
  'x2',
  'y1',
  'y2',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'dx',
  'dy',
  'width',
  'height',
  'xmlns',
  'preserveAspectRatio',
  'textAnchor',
  'dominantBaseline',
  'fontFamily',
  'fontSize',
  'fontWeight',
  'letterSpacing',
  'scope',
  'colSpan',
  'rowSpan',
  'loading',
  'decoding',
  'aria-hidden',
  'aria-labelledby',
  'aria-controls',
  'aria-expanded',
  'aria-modal',
  'tabIndex',
]);

const HEADING_TAGS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const JSX_START_TAGS = new Set([
  'section',
  'div',
  'span',
  'p',
  'ul',
  'ol',
  'li',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'strong',
  'em',
  'b',
  'i',
  'sub',
  'sup',
  'blockquote',
  'article',
  'aside',
  'header',
  'footer',
  'figure',
  'figcaption',
  'img',
  'svg',
  'text',
  'tspan',
  'pre',
  'code',
  'button',
  'a',
  'MathTex',
]);

function readQuoted(src: string, start: number, preserveBackslashes = false): { value: string; end: number } {
  const quote = src[start];
  let i = start + 1;
  let out = '';
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\' && i + 1 < src.length) {
      const next = src[i + 1];
      if (preserveBackslashes) {
        if (next === quote) {
          out += quote;
          i += 2;
          continue;
        }
        out += '\\' + next;
        i += 2;
        continue;
      }
      if (next === 'n') out += ' ';
      else if (next === 't') out += ' ';
      else out += next;
      i += 2;
      continue;
    }
    if (ch === quote) {
      return { value: out, end: i + 1 };
    }
    out += ch;
    i += 1;
  }
  return { value: out, end: i };
}

function extractSectionsFromTsx(
  src: string,
  defaultSectionId = '__preamble__'
): Map<string, SectionBucket> {
  const buckets = new Map<string, SectionBucket>();
  const ensureBucket = (secId: string): SectionBucket => {
    let b = buckets.get(secId);
    if (!b) {
      b = { sectionId: secId, headings: [], chunks: [] };
      buckets.set(secId, b);
    }
    return b;
  };

  let currentSectionId = defaultSectionId;
  const sectionStack: string[] = [];
  const headingStack: string[] = [];
  let inHeadingDepth = 0;
  let activeHeadingText: string[] = [];

  const pushText = (raw: string) => {
    const decoded = decodeEntities(raw).replace(/\s+/g, ' ').trim();
    if (!decoded) return;
    const bucket = ensureBucket(currentSectionId);
    bucket.chunks.push(decoded);
    if (inHeadingDepth > 0) {
      activeHeadingText.push(decoded);
    }
  };

  // Skip import statements at top
  let i = 0;
  const len = src.length;
  let jsxDepth = 0;

  const isTagStartAt = (pos: number): boolean => {
    if (src[pos] !== '<') return false;
    if (src[pos + 1] === '>') return true; // Fragment <>
    if (src[pos + 1] === '/') {
      const m = src.slice(pos + 2, pos + 32).match(/^([A-Za-z][A-Za-z0-9]*)\s*>/);
      return Boolean(m && (JSX_START_TAGS.has(m[1]) || jsxDepth > 0));
    }
    const m = src.slice(pos + 1, pos + 40).match(/^([A-Za-z][A-Za-z0-9]*)(?=[\s/>])/);
    if (!m) return false;
    if (jsxDepth > 0) return true;
    return JSX_START_TAGS.has(m[1]);
  };

  while (i < len) {
    // Skip TS import lines outside JSX
    if (jsxDepth === 0 && (i === 0 || src[i - 1] === '\n') && src.startsWith('import ', i)) {
      const nl = src.indexOf('\n', i);
      i = nl === -1 ? len : nl + 1;
      continue;
    }

    // Comments outside JSX text
    if (jsxDepth === 0) {
      if (src.startsWith('//', i)) {
        const nl = src.indexOf('\n', i);
        i = nl === -1 ? len : nl + 1;
        continue;
      }
      if (src.startsWith('/*', i)) {
        const end = src.indexOf('*/', i + 2);
        i = end === -1 ? len : end + 2;
        continue;
      }
    }

    if (isTagStartAt(i)) {
      // Fragment <> or </>
      if (src.startsWith('<>', i)) {
        jsxDepth += 1;
        i += 2;
        continue;
      }
      if (src.startsWith('</>', i)) {
        jsxDepth = Math.max(0, jsxDepth - 1);
        i += 3;
        continue;
      }

      // Closing tag </Tag>
      if (src[i + 1] === '/') {
        const closeMatch = src.slice(i + 2, i + 50).match(/^([A-Za-z][A-Za-z0-9]*)\s*>/);
        if (closeMatch) {
          const tagName = closeMatch[1];
          jsxDepth = Math.max(0, jsxDepth - 1);
          if (tagName === 'section' && sectionStack.length > 0) {
            currentSectionId = sectionStack.pop() ?? defaultSectionId;
          }
          if (HEADING_TAGS.has(tagName) && inHeadingDepth > 0) {
            inHeadingDepth -= 1;
            if (inHeadingDepth === 0 && activeHeadingText.length > 0) {
              const heading = activeHeadingText.join(' ').replace(/\s+/g, ' ').trim();
              if (heading) ensureBucket(currentSectionId).headings.push(heading);
              activeHeadingText = [];
              headingStack.pop();
            }
          }
          i += 2 + closeMatch[0].length;
          continue;
        }
      }

      // Opening or self-closing tag <Tag ...>
      const openMatch = src.slice(i + 1, i + 60).match(/^([A-Za-z][A-Za-z0-9]*)(?=[\s/>])/);
      if (openMatch) {
        const tagName = openMatch[1];
        i += 1 + tagName.length;
        let selfClosing = false;
        let attrId: string | null = null;
        let attrTex: string | null = null;
        let attrAlt: string | null = null;

        while (i < len) {
          // Skip whitespace
          while (i < len && /\s/.test(src[i])) i += 1;
          if (src.startsWith('/>', i)) {
            selfClosing = true;
            i += 2;
            break;
          }
          if (src[i] === '>') {
            i += 1;
            break;
          }
          const attrMatch = src.slice(i, i + 50).match(/^([A-Za-z_][A-Za-z0-9_-]*)/);
          if (!attrMatch) {
            i += 1;
            continue;
          }
          const attrName = attrMatch[1];
          i += attrName.length;
          while (i < len && /\s/.test(src[i])) i += 1;
          if (src[i] !== '=') {
            continue;
          }
          i += 1;
          while (i < len && /\s/.test(src[i])) i += 1;

          let rawAttrVal = '';
          if (src[i] === '"' || src[i] === "'") {
            const q = readQuoted(src, i, attrName === 'tex');
            rawAttrVal = q.value;
            i = q.end;
          } else if (src[i] === '{') {
            // Scan balanced braces
            let depth = 1;
            let j = i + 1;
            const innerStart = j;
            while (j < len && depth > 0) {
              if (src[j] === '"' || src[j] === "'" || src[j] === '`') {
                j = readQuoted(src, j).end;
                continue;
              }
              if (src[j] === '{') depth += 1;
              else if (src[j] === '}') depth -= 1;
              j += 1;
            }
            const expr = src.slice(innerStart, j - 1).trim();
            if (
              (expr.startsWith('"') && expr.endsWith('"')) ||
              (expr.startsWith("'") && expr.endsWith("'")) ||
              (expr.startsWith('`') && expr.endsWith('`'))
            ) {
              rawAttrVal = expr.slice(1, -1);
            }
            i = j;
          }

          if (attrName === 'id' && rawAttrVal) {
            attrId = rawAttrVal;
          } else if (tagName === 'MathTex' && attrName === 'tex' && rawAttrVal) {
            attrTex = rawAttrVal;
          } else if (tagName === 'img' && attrName === 'alt' && rawAttrVal) {
            attrAlt = rawAttrVal;
          } else if (!NON_CONTENT_ATTRS.has(attrName) && attrName === 'title' && rawAttrVal) {
            pushText(rawAttrVal);
          }
        }

        if (tagName === 'section' && attrId) {
          if (!selfClosing) {
            sectionStack.push(currentSectionId);
            currentSectionId = attrId;
          }
        }

        if (attrTex) {
          const mathText = cleanLatexToText(attrTex);
          if (mathText) pushText(mathText);
        }
        if (attrAlt && !isCssOrTechnicalToken(attrAlt)) {
          pushText(attrAlt);
        }

        if (!selfClosing) {
          jsxDepth += 1;
          if (HEADING_TAGS.has(tagName)) {
            inHeadingDepth += 1;
            headingStack.push(tagName);
          }
        }
        continue;
      }
    }

    if (jsxDepth > 0) {
      if (src[i] === '{') {
        // Inside JSX expression { ... }
        if (src.startsWith('{/*', i)) {
          const end = src.indexOf('*/}', i + 3);
          i = end === -1 ? len : end + 3;
          continue;
        }
        // Check if simple string literal like {' '} or {"text"}
        let braceDepth = 1;
        let j = i + 1;
        while (j < len && braceDepth > 0) {
          if (src[j] === '"' || src[j] === "'" || src[j] === '`') {
            const q = readQuoted(src, j);
            if (!isCssOrTechnicalToken(q.value) && q.value.trim().length > 1) {
              pushText(q.value);
            }
            j = q.end;
            continue;
          }
          if (src[j] === '<' && isTagStartAt(j)) {
            // Nested JSX inside expression (e.g., .map(() => (<tr>...</tr>)))
            break;
          }
          if (src[j] === '{') braceDepth += 1;
          else if (src[j] === '}') braceDepth -= 1;
          j += 1;
        }
        if (j < len && src[j] === '<' && isTagStartAt(j)) {
          // Let outer loop handle nested JSX tag; advance to j
          i = j;
        } else {
          i = j;
        }
        continue;
      }

      // Collect plain JSX text until next < or {
      let textEnd = i;
      while (textEnd < len && src[textEnd] !== '<' && src[textEnd] !== '{') {
        textEnd += 1;
      }
      if (textEnd > i) {
        const rawChunk = src.slice(i, textEnd);
        pushText(rawChunk);
        i = textEnd;
        continue;
      }
    } else {
      // Outside JSX (e.g. PYQ_ITEMS array string fields like title: '1. October 2013...')
      if (src[i] === '"' || src[i] === "'" || src[i] === '`') {
        // Check preceding identifier (skip id: '...' or className: '...')
        const lookback = src.slice(Math.max(0, i - 30), i);
        const q = readQuoted(src, i);
        i = q.end;
        if (
          !/\b(?:id|className|href|src|key|type|from)\s*:\s*$/.test(lookback) &&
          !isCssOrTechnicalToken(q.value) &&
          q.value.trim().length >= 3 &&
          /[a-zA-Z]{2,}/.test(q.value)
        ) {
          // Heuristic: likely a PYQ item title or structured text field
          if (/\b(?:title|question|answer|summary|tip|heading|label|caption)\s*:\s*$/.test(lookback)) {
            pushText(q.value);
          }
        }
        continue;
      }
    }

    i += 1;
  }

  return buckets;
}

function parseContentComponentMap(modalSrc: string): Record<string, string> {
  const map: Record<string, string> = {};
  const regex =
    /'([a-z0-9-]+)'\s*:\s*lazy\(\s*\(\)\s*=>\s*import\(\s*'\.\/([A-Za-z0-9_]+)'\s*\)/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(modalSrc)) !== null) {
    map[m[1]] = m[2];
  }
  return map;
}

function parseSubsectionMeta(curriculumSrc: string): Record<string, { number: string; title: string }> {
  const meta: Record<string, { number: string; title: string }> = {};
  const regex =
    /\{\s*id:\s*'([a-z0-9-]+)',\s*number:\s*'([^']+)',\s*title:\s*'([^']+)'/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(curriculumSrc)) !== null) {
    meta[m[1]] = { number: m[2], title: m[3] };
  }
  return meta;
}

function parseTocMap(tocSrc: string): Record<string, Record<string, string>> {
  const result: Record<string, Record<string, string>> = {};
  const subBlockRegex = /'([a-z0-9-]+)'\s*:\s*\[([\s\S]*?)\]/g;
  let subMatch: RegExpExecArray | null;
  while ((subMatch = subBlockRegex.exec(tocSrc)) !== null) {
    const subId = subMatch[1];
    const body = subMatch[2];
    const secMap: Record<string, string> = {};
    const itemRegex = /\{\s*id:\s*'([^']+)',\s*title:\s*'([^']+)'/g;
    let itemMatch: RegExpExecArray | null;
    while ((itemMatch = itemRegex.exec(body)) !== null) {
      secMap[itemMatch[1]] = itemMatch[2];
    }
    result[subId] = secMap;
  }
  return result;
}

function parseImportedLocalComponents(contentSrc: string): string[] {
  const imports: string[] = [];
  const regex = /import\s+\{[^}]+\}\s+from\s+'\.\/([A-Za-z0-9_]+)'/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(contentSrc)) !== null) {
    const name = m[1];
    if (name !== 'MathTex' && name !== 'SectionScrollObserver') {
      imports.push(name);
    }
  }
  return imports;
}

export function buildStudySearchIndex(rootDir: string): ContentSectionDoc[] {
  const srcDir = path.join(rootDir, 'src');
  const compDir = path.join(srcDir, 'components');
  const dataDir = path.join(srcDir, 'data');

  const curriculumSrc = fs.readFileSync(path.join(dataDir, 'curriculum.ts'), 'utf8');
  const subMeta = parseSubsectionMeta(curriculumSrc);

  const tocFiles = [
    'pharmacologyToc.ts',
    'equipmentsToc.ts',
    'anaesthesiologyToc.ts',
    'icuToc.ts',
    'painToc.ts',
  ];
  const allTocs: Record<string, Record<string, string>> = {};
  for (const tf of tocFiles) {
    const p = path.join(dataDir, tf);
    if (fs.existsSync(p)) {
      Object.assign(allTocs, parseTocMap(fs.readFileSync(p, 'utf8')));
    }
  }

  const modalConfigs: Array<{ module: SearchModuleName; modalFile: string }> = [
    { module: 'Pharmacology', modalFile: 'PharmacologyModal.tsx' },
    { module: 'Equipments', modalFile: 'EquipmentsModal.tsx' },
    { module: 'Anaesthesiology', modalFile: 'AnaesthesiologyModal.tsx' },
    { module: 'ICU', modalFile: 'ICUModal.tsx' },
    { module: 'Pain', modalFile: 'PainModal.tsx' },
  ];

  const docs: ContentSectionDoc[] = [];

  for (const cfg of modalConfigs) {
    const modalPath = path.join(compDir, cfg.modalFile);
    if (!fs.existsSync(modalPath)) continue;
    const componentMap = parseContentComponentMap(fs.readFileSync(modalPath, 'utf8'));

    for (const [subsectionId, compName] of Object.entries(componentMap)) {
      const compPath = path.join(compDir, `${compName}.tsx`);
      if (!fs.existsSync(compPath)) continue;

      const meta = subMeta[subsectionId] ?? { number: '', title: compName };
      const tocMap = allTocs[subsectionId] ?? {};
      const mainSrc = fs.readFileSync(compPath, 'utf8');

      // Merge sections from main component and any imported child section components
      const mergedBuckets = new Map<string, SectionBucket>();
      const mergeFromSrc = (fileSrc: string, fallbackSecId: string) => {
        const extracted = extractSectionsFromTsx(fileSrc, fallbackSecId);
        for (const [secId, bucket] of extracted.entries()) {
          const existing = mergedBuckets.get(secId);
          if (!existing) {
            mergedBuckets.set(secId, {
              sectionId: secId,
              headings: [...bucket.headings],
              chunks: [...bucket.chunks],
            });
          } else {
            existing.headings.push(...bucket.headings);
            existing.chunks.push(...bucket.chunks);
          }
        }
      };

      mergeFromSrc(mainSrc, '__preamble__');

      const childImports = parseImportedLocalComponents(mainSrc);
      for (const childName of childImports) {
        const childPath = path.join(compDir, `${childName}.tsx`);
        if (fs.existsSync(childPath)) {
          const childSrc = fs.readFileSync(childPath, 'utf8');
          // Default fallback section id if child doesn't declare <section id="...">
          const fallbackId =
            childName.endsWith('PyqSection')
              ? Object.keys(tocMap).find((k) => k.endsWith('-pyq')) ?? '__pyq__'
              : '__preamble__';
          mergeFromSrc(childSrc, fallbackId);
        }
      }

      for (const [secId, bucket] of mergedBuckets.entries()) {
        const text = bucket.chunks.join(' ').replace(/\s+/g, ' ').trim();
        if (!text || text.length < 12) continue;

        const isVirtualSec = secId.startsWith('__');
        const resolvedSecId = isVirtualSec ? undefined : secId;
        const sectionTitle =
          tocMap[secId] ??
          bucket.headings[0] ??
          (secId === '__pyq__' ? 'Past Years Questions' : meta.title);

        // Clean redundant subsection title prefix from preamble if short
        if (secId === '__preamble__' && text.length < 180 && mergedBuckets.size > 1) {
          continue;
        }

        docs.push({
          id: `${subsectionId}::${secId}`,
          module: cfg.module,
          subsectionId,
          subsectionNumber: meta.number,
          subsectionTitle: meta.title,
          sectionId: resolvedSecId,
          sectionTitle,
          headings: Array.from(new Set(bucket.headings)).join(' · '),
          text,
        });
      }
    }
  }

  return docs;
}

function extractPerQuestionSearchText(pyqSrc: string): Record<string, string> {
  const startMatch = pyqSrc.match(/(?:export\s+)?const\s+PYQ_ITEMS[^=]*=\s*\[/);
  if (!startMatch || startMatch.index === undefined) return {};
  const arrayStart = startMatch.index + startMatch[0].length;
  const exportFnIdx = pyqSrc.indexOf('export function', arrayStart);
  const arrayBody = pyqSrc.slice(arrayStart, exportFnIdx === -1 ? pyqSrc.length : exportFnIdx);

  const idMatches: Array<{ id: string; idx: number }> = [];
  const idRegex = /\bid:\s*'([^']+)'/g;
  let m: RegExpExecArray | null;
  while ((m = idRegex.exec(arrayBody)) !== null) {
    idMatches.push({ id: m[1], idx: m.index });
  }

  const out: Record<string, string> = {};
  for (let i = 0; i < idMatches.length; i += 1) {
    const cur = idMatches[i];
    const nextIdx = i + 1 < idMatches.length ? idMatches[i + 1].idx : arrayBody.length;
    const itemSlice = arrayBody.slice(cur.idx, nextIdx);
    const extracted = extractSectionsFromTsx(itemSlice, '__item__');
    const bucket = extracted.get('__item__');
    if (bucket) {
      out[cur.id] = bucket.chunks.join(' ').replace(/\s+/g, ' ').trim();
    }
  }
  return out;
}

export function buildPyqArchiveModuleCode(rootDir: string): string {
  const srcDir = path.join(rootDir, 'src');
  const compDir = path.join(srcDir, 'components');
  const dataDir = path.join(srcDir, 'data');

  const curriculumSrc = fs.readFileSync(path.join(dataDir, 'curriculum.ts'), 'utf8');
  const subMeta = parseSubsectionMeta(curriculumSrc);

  const tocFiles = [
    'pharmacologyToc.ts',
    'equipmentsToc.ts',
    'anaesthesiologyToc.ts',
    'icuToc.ts',
    'painToc.ts',
  ];
  const allTocs: Record<string, Record<string, string>> = {};
  for (const tf of tocFiles) {
    const p = path.join(dataDir, tf);
    if (fs.existsSync(p)) {
      Object.assign(allTocs, parseTocMap(fs.readFileSync(p, 'utf8')));
    }
  }

  const modalConfigs: Array<{ module: SearchModuleName; modalFile: string }> = [
    { module: 'Pharmacology', modalFile: 'PharmacologyModal.tsx' },
    { module: 'Equipments', modalFile: 'EquipmentsModal.tsx' },
    { module: 'Anaesthesiology', modalFile: 'AnaesthesiologyModal.tsx' },
    { module: 'ICU', modalFile: 'ICUModal.tsx' },
    { module: 'Pain', modalFile: 'PainModal.tsx' },
  ];

  const imports: string[] = [];
  const entries: string[] = [];
  const seenFiles = new Set<string>();
  let idx = 0;

  for (const cfg of modalConfigs) {
    const modalPath = path.join(compDir, cfg.modalFile);
    if (!fs.existsSync(modalPath)) continue;
    const componentMap = parseContentComponentMap(fs.readFileSync(modalPath, 'utf8'));

    for (const [subsectionId, compName] of Object.entries(componentMap)) {
      const compPath = path.join(compDir, `${compName}.tsx`);
      if (!fs.existsSync(compPath)) continue;
      const mainSrc = fs.readFileSync(compPath, 'utf8');
      const childImports = parseImportedLocalComponents(mainSrc);

      for (const childName of childImports) {
        if (!childName.endsWith('PyqSection')) continue;
        const childPath = path.join(compDir, `${childName}.tsx`);
        if (!fs.existsSync(childPath)) continue;
        const childSrc = fs.readFileSync(childPath, 'utf8');
        if (!/\bPYQ_ITEMS\b/.test(childSrc)) continue;

        seenFiles.add(`${childName}.tsx`);
        const varName = `pyq_${idx}`;
        idx += 1;
        const importPath = `/src/components/${childName}.tsx`;
        imports.push(`import { PYQ_ITEMS as ${varName} } from '${importPath}';`);

        const meta = subMeta[subsectionId] ?? { number: '', title: compName };
        const tocMap = allTocs[subsectionId] ?? {};
        const pyqSecIdFromTag = childSrc.match(/<section[^>]*\bid="([^"]+)"/)?.[1];
        const pyqSecId =
          pyqSecIdFromTag ?? Object.keys(tocMap).find((k) => k.endsWith('-pyq')) ?? null;
        const searchableTexts = extractPerQuestionSearchText(childSrc);

        entries.push(`  {
    section: ${JSON.stringify(cfg.module)},
    subsectionId: ${JSON.stringify(subsectionId)},
    subsectionNumber: ${JSON.stringify(meta.number)},
    subsectionTitle: ${JSON.stringify(meta.title)},
    pyqSectionId: ${JSON.stringify(pyqSecId)},
    items: ${varName},
    searchableTexts: ${JSON.stringify(searchableTexts)},
  }`);
      }
    }
  }

  return `${imports.join('\n')}\n\nexport const PYQ_ARCHIVE_SOURCES = [\n${entries.join(',\n')}\n];\n`;
}

export function studySearchIndexPlugin(): Plugin {
  let rootDir = process.cwd();
  return {
    name: 'study-search-index-plugin',
    configResolved(config) {
      rootDir = config.root;
    },
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
      if (id === PYQ_VIRTUAL_MODULE_ID) {
        return RESOLVED_PYQ_VIRTUAL_MODULE_ID;
      }
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const docs = buildStudySearchIndex(rootDir);
        return `export const FULL_CONTENT_SECTIONS = ${JSON.stringify(docs)};`;
      }
      if (id === RESOLVED_PYQ_VIRTUAL_MODULE_ID) {
        return buildPyqArchiveModuleCode(rootDir);
      }
    },
    transform(code, id) {
      if (
        id.endsWith('PyqSection.tsx') &&
        !/\bexport\s+const\s+PYQ_ITEMS\b/.test(code) &&
        /\bconst\s+PYQ_ITEMS\b/.test(code)
      ) {
        return {
          code: code.replace(/\bconst\s+PYQ_ITEMS\b/, 'export const PYQ_ITEMS'),
          map: null,
        };
      }
    },
  };
}
