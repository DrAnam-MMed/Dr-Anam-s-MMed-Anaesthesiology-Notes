import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  FileCheck2,
  Filter,
  RotateCcw,
  Search,
} from 'lucide-react';
import { PYQ_ARCHIVE_SOURCES, RawArchivePyqItem } from 'virtual:pyq-archive-registry';
import { PAST_YEAR_QUESTIONS, PastYearQuestion } from '../data/curriculum';

interface PastYearsArchiveProps {
  highlightedQuestionId?: string | null;
  onOpenSubsection?: (
    section: string,
    subsectionId: string,
    pyqSectionId?: string | null
  ) => void;
}

interface UnifiedArchiveQuestion {
  id: string;
  rawTitle: string;
  cleanTitle: string;
  year: string;
  yearNum: number;
  month: string;
  monthNum: number;
  section: string;
  subsectionId?: string;
  subsectionLabel: string;
  pyqSectionId?: string | null;
  marksAllocated?: React.ReactNode;
  questionLabel?: string;
  questionContent: React.ReactNode;
  performance?: React.ReactNode;
  reportContent?: React.ReactNode;
  searchableText: string;
}

const MONTH_ORDER: Record<string, number> = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
};

const MONTH_REGEX =
  /\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/i;
const YEAR_REGEX = /\b(19\d{2}|20\d{2})\b/;

function parseMonthAndYear(title: string, fallbackText = ''): {
  year: string;
  yearNum: number;
  month: string;
  monthNum: number;
  cleanTitle: string;
} {
  const combined = `${title} ${fallbackText}`;
  const monthMatch = title.match(MONTH_REGEX) ?? combined.match(MONTH_REGEX);
  const yearMatch = title.match(YEAR_REGEX) ?? combined.match(YEAR_REGEX);

  const monthRaw = monthMatch ? monthMatch[1] : '';
  const month = monthRaw
    ? monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase()
    : 'General';
  const monthNum = monthRaw ? MONTH_ORDER[monthRaw.toLowerCase()] ?? 0 : 0;

  const year = yearMatch ? yearMatch[1] : 'Archive';
  const yearNum = yearMatch ? Number.parseInt(yearMatch[1], 10) : 0;

  // Strip leading list prefix like "1. " or "A. " for crisp card headers
  const cleanTitle = title.replace(/^(?:\d+|[A-Z])\.\s+/, '').trim();

  return { year, yearNum, month, monthNum, cleanTitle };
}

function buildCurriculumFallbackQuestions(): UnifiedArchiveQuestion[] {
  return PAST_YEAR_QUESTIONS.map((q: PastYearQuestion) => {
    const searchable = [
      q.year,
      q.part,
      q.subject,
      q.format,
      q.question,
      q.clinicalContext,
      q.modelAnswer.summary,
      ...q.modelAnswer.structuredPoints.map((p) => `${p.heading} ${p.details.join(' ')}`),
      q.examinerTip,
    ]
      .join(' ')
      .toLowerCase();

    return {
      id: q.id,
      rawTitle: `${q.year} ${q.part} — ${q.format}`,
      cleanTitle: `${q.part} · ${q.format}`,
      year: String(q.year),
      yearNum: q.year,
      month: 'Conjoint',
      monthNum: 0,
      section: q.subject,
      subsectionLabel: `${q.part} (${q.format})`,
      marksAllocated: q.marks,
      questionContent: (
        <div className="space-y-2">
          <p className="font-medium text-[#231F20] dark:text-[#FFFFFF]">{q.question}</p>
          <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">{q.clinicalContext}</p>
        </div>
      ),
      reportContent: (
        <div className="space-y-4">
          <p>{q.modelAnswer.summary}</p>
          {q.modelAnswer.structuredPoints.map((pt) => (
            <div key={pt.heading} className="space-y-1.5">
              <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">{pt.heading}</p>
              <ul className="list-disc pl-5 space-y-1">
                {pt.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
          {q.modelAnswer.table && (
            <div className="overflow-x-auto rounded-lg border border-[#D59F0F]/25">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                    {q.modelAnswer.table.headers.map((h) => (
                      <th key={h} className="px-3 py-2 font-semibold text-[#D59F0F]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D59F0F]/15">
                  {q.modelAnswer.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="rounded-lg border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-xs">
            <strong className="text-[#D59F0F]">Examiner Tip: </strong>
            {q.examinerTip}
          </div>
        </div>
      ),
      searchableText: searchable,
    };
  });
}

function collectAllArchiveQuestions(): UnifiedArchiveQuestion[] {
  const seenIds = new Set<string>();
  const collected: UnifiedArchiveQuestion[] = [];

  for (const src of PYQ_ARCHIVE_SOURCES) {
    const subsectionLabel = src.subsectionNumber
      ? `${src.subsectionNumber} ${src.subsectionTitle}`
      : src.subsectionTitle;

    for (const rawItem of src.items as RawArchivePyqItem[]) {
      const uniqueId = seenIds.has(rawItem.id)
        ? `${src.subsectionId}::${rawItem.id}`
        : rawItem.id;
      seenIds.add(uniqueId);

      const rawText = src.searchableTexts[rawItem.id] ?? '';
      const parsed = parseMonthAndYear(rawItem.title, rawText);

      const marks = rawItem.marksAllocated ?? rawItem.questionNumber;
      const perf =
        rawItem.performance ?? rawItem.candidatePerformance ?? rawItem.passingRate;
      const report = rawItem.reportContent ?? rawItem.feedbackContent;

      collected.push({
        id: uniqueId,
        rawTitle: rawItem.title,
        cleanTitle: parsed.cleanTitle,
        year: parsed.year,
        yearNum: parsed.yearNum,
        month: parsed.month,
        monthNum: parsed.monthNum,
        section: src.section,
        subsectionId: src.subsectionId,
        subsectionLabel,
        pyqSectionId: src.pyqSectionId,
        marksAllocated: marks,
        questionLabel: rawItem.questionLabel,
        questionContent: rawItem.questionContent,
        performance: perf,
        reportContent: report,
        searchableText: `${rawItem.title} ${parsed.year} ${parsed.month} ${src.section} ${subsectionLabel} ${rawText}`.toLowerCase(),
      });
    }
  }

  for (const q of buildCurriculumFallbackQuestions()) {
    if (!seenIds.has(q.id)) {
      seenIds.add(q.id);
      collected.push(q);
    }
  }

  return collected;
}

const PAGE_SIZE = 25;

export function PastYearsArchive({
  highlightedQuestionId,
  onOpenSubsection,
}: PastYearsArchiveProps) {
  const allQuestions = useMemo(() => collectAllArchiveQuestions(), []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [selectedSubsection, setSelectedSubsection] = useState<string>('ALL');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [selectedMonth, setSelectedMonth] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest' | 'subsection'>('newest');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  // Available filter options derived dynamically from collected questions
  const sectionOptions = useMemo(() => {
    const set = new Set<string>();
    for (const q of allQuestions) set.add(q.section);
    return Array.from(set).sort();
  }, [allQuestions]);

  const subsectionOptions = useMemo(() => {
    const set = new Set<string>();
    for (const q of allQuestions) {
      if (selectedSection === 'ALL' || q.section === selectedSection) {
        set.add(q.subsectionLabel);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }, [allQuestions, selectedSection]);

  const yearOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of allQuestions) {
      if (!map.has(q.year)) map.set(q.year, q.yearNum);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([y]) => y);
  }, [allQuestions]);

  const monthOptions = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of allQuestions) {
      if (!map.has(q.month)) map.set(q.month, q.monthNum);
    }
    return Array.from(map.entries())
      .sort((a, b) => (a[1] || 99) - (b[1] || 99))
      .map(([m]) => m);
  }, [allQuestions]);

  // Reset subsection filter if parent section changes and no longer includes it
  useEffect(() => {
    if (selectedSubsection !== 'ALL' && !subsectionOptions.includes(selectedSubsection)) {
      setSelectedSubsection('ALL');
    }
  }, [selectedSection, selectedSubsection, subsectionOptions]);

  // Filter & sort
  const filteredQuestions = useMemo(() => {
    const tokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const matched = allQuestions.filter((q) => {
      if (selectedSection !== 'ALL' && q.section !== selectedSection) return false;
      if (selectedSubsection !== 'ALL' && q.subsectionLabel !== selectedSubsection) return false;
      if (selectedYear !== 'ALL' && q.year !== selectedYear) return false;
      if (selectedMonth !== 'ALL' && q.month !== selectedMonth) return false;
      if (tokens.length > 0) {
        for (const tok of tokens) {
          if (!q.searchableText.includes(tok)) return false;
        }
      }
      return true;
    });

    const sorted = [...matched];
    sorted.sort((a, b) => {
      if (sortOrder === 'newest') {
        if (b.yearNum !== a.yearNum) return b.yearNum - a.yearNum;
        if (b.monthNum !== a.monthNum) return b.monthNum - a.monthNum;
        return a.cleanTitle.localeCompare(b.cleanTitle, undefined, { numeric: true });
      }
      if (sortOrder === 'oldest') {
        if (a.yearNum !== b.yearNum) return a.yearNum - b.yearNum;
        if (a.monthNum !== b.monthNum) return a.monthNum - b.monthNum;
        return a.cleanTitle.localeCompare(b.cleanTitle, undefined, { numeric: true });
      }
      const secCmp = a.section.localeCompare(b.section);
      if (secCmp !== 0) return secCmp;
      const subCmp = a.subsectionLabel.localeCompare(b.subsectionLabel, undefined, { numeric: true });
      if (subCmp !== 0) return subCmp;
      return b.yearNum - a.yearNum || b.monthNum - a.monthNum;
    });

    return sorted;
  }, [
    allQuestions,
    searchQuery,
    selectedSection,
    selectedSubsection,
    selectedYear,
    selectedMonth,
    sortOrder,
  ]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [searchQuery, selectedSection, selectedSubsection, selectedYear, selectedMonth, sortOrder]);

  // Auto-scroll and expand when navigated from Search with highlightedQuestionId
  useEffect(() => {
    if (!highlightedQuestionId) return;
    setSearchQuery('');
    setSelectedSection('ALL');
    setSelectedSubsection('ALL');
    setSelectedYear('ALL');
    setSelectedMonth('ALL');
    setOpenIds((prev) => ({ ...prev, [highlightedQuestionId]: true }));

    const idx = filteredQuestions.findIndex((q) => q.id === highlightedQuestionId);
    if (idx >= visibleLimit) {
      setVisibleLimit(idx + 5);
    }

    const timer = window.setTimeout(() => {
      const el = cardRefs.current[highlightedQuestionId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [highlightedQuestionId]);

  const visibleQuestions = filteredQuestions.slice(0, visibleLimit);
  const allVisibleExpanded =
    visibleQuestions.length > 0 && visibleQuestions.every((q) => Boolean(openIds[q.id]));

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedSection !== 'ALL' ||
    selectedSubsection !== 'ALL' ||
    selectedYear !== 'ALL' ||
    selectedMonth !== 'ALL';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedSection('ALL');
    setSelectedSubsection('ALL');
    setSelectedYear('ALL');
    setSelectedMonth('ALL');
  };

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllVisible = () => {
    if (allVisibleExpanded) {
      setOpenIds((prev) => {
        const next = { ...prev };
        for (const q of visibleQuestions) delete next[q.id];
        return next;
      });
    } else {
      setOpenIds((prev) => {
        const next = { ...prev };
        for (const q of visibleQuestions) next[q.id] = true;
        return next;
      });
    }
  };

  return (
    <section id="past-years" className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <header className="space-y-3 border-b border-[#D59F0F]/25 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93] mb-1">
              <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
                Examination Archive
              </span>
              <span aria-hidden="true">·</span>
              <span>Master of Medicine (Anaesthesiology)</span>
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
              Past Years Questions
            </h3>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] px-4 py-2.5 text-right shrink-0">
            <p className="font-mono tabular-nums text-2xl font-bold text-[#D59F0F]">
              {allQuestions.length}
            </p>
            <p className="text-[11px] uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93]">
              Total Questions Collected
            </p>
          </div>
        </div>
      </header>

      {/* Filter & Search Bar */}
      <div className="rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#D59F0F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question stems, drugs, examiners' feedback, year, or topic..."
              aria-label="Filter past year questions"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#0D0804] text-sm text-[#231F20] dark:text-[#FFFFFF] placeholder:text-[#5C5852] dark:placeholder:text-[#A39E93] focus:outline-none focus:border-[#D59F0F]"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleAllVisible}
              disabled={visibleQuestions.length === 0}
              className="px-3.5 py-2.5 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
            >
              {allVisibleExpanded ? 'Collapse Reports' : 'Expand Reports'}
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-medium text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* 4 Tag Filters + Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93] mb-1">
              Section
            </label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#0D0804] text-xs text-[#231F20] dark:text-[#FFFFFF] focus:outline-none focus:border-[#D59F0F] cursor-pointer"
            >
              <option value="ALL">All Sections</option>
              {sectionOptions.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93] mb-1">
              Subsection
            </label>
            <select
              value={selectedSubsection}
              onChange={(e) => setSelectedSubsection(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#0D0804] text-xs text-[#231F20] dark:text-[#FFFFFF] focus:outline-none focus:border-[#D59F0F] cursor-pointer"
            >
              <option value="ALL">All Subsections</option>
              {subsectionOptions.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93] mb-1">
              Year
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#0D0804] text-xs text-[#231F20] dark:text-[#FFFFFF] focus:outline-none focus:border-[#D59F0F] cursor-pointer"
            >
              <option value="ALL">All Years</option>
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93] mb-1">
              Month
            </label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#0D0804] text-xs text-[#231F20] dark:text-[#FFFFFF] focus:outline-none focus:border-[#D59F0F] cursor-pointer"
            >
              <option value="ALL">All Months</option>
              {monthOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93] mb-1">
              Sort Order
            </label>
            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as 'newest' | 'oldest' | 'subsection')
              }
              className="w-full px-3 py-2 rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#0D0804] text-xs text-[#231F20] dark:text-[#FFFFFF] focus:outline-none focus:border-[#D59F0F] cursor-pointer"
            >
              <option value="newest">Newest Diet First</option>
              <option value="oldest">Oldest Diet First</option>
              <option value="subsection">Group by Section &amp; Subsection</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-[#D59F0F]" />
            Showing{' '}
            <strong className="font-mono tabular-nums text-[#231F20] dark:text-[#FFFFFF]">
              {visibleQuestions.length}
            </strong>{' '}
            of{' '}
            <strong className="font-mono tabular-nums text-[#231F20] dark:text-[#FFFFFF]">
              {filteredQuestions.length}
            </strong>{' '}
            matching questions
          </span>
          {filteredQuestions.length > visibleQuestions.length && (
            <button
              type="button"
              onClick={() => setVisibleLimit(filteredQuestions.length)}
              className="text-xs font-semibold text-[#D59F0F] hover:underline cursor-pointer"
            >
              Show all {filteredQuestions.length}
            </button>
          )}
        </div>
      </div>

      {/* Question Cards */}
      {visibleQuestions.length === 0 ? (
        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] py-12 px-6 text-center space-y-3">
          <p className="font-serif text-xl font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            No matching past year questions
          </p>
          <p className="text-sm text-[#5C5852] dark:text-[#A39E93]">
            Try clearing your filters or searching with a broader term.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {visibleQuestions.map((q) => {
            const isOpen = Boolean(openIds[q.id]);
            const isHighlighted = highlightedQuestionId === q.id;

            return (
              <article
                key={q.id}
                ref={(el) => {
                  cardRefs.current[q.id] = el;
                }}
                className={`rounded-xl border overflow-hidden transition-colors ${
                  isHighlighted
                    ? 'border-[#D59F0F] ring-2 ring-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310]'
                    : 'border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80'
                }`}
              >
                <div className="p-5 sm:p-6 space-y-4">
                  {/* Tags Row: Year, Month, Section, Subsection */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D59F0F]/45 bg-[#D59F0F]/15 text-[11px] font-mono tabular-nums font-semibold text-[#9C7006] dark:text-[#E5B83B]">
                        <span className="uppercase tracking-wider opacity-75">Year</span>
                        <span>{q.year}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] text-[11px] font-medium text-[#231F20] dark:text-[#E6E2DA]">
                        <span className="uppercase tracking-wider text-[10px] text-[#5C5852] dark:text-[#A39E93]">
                          Month
                        </span>
                        <span className="font-semibold">{q.month}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] text-[11px] font-medium text-[#231F20] dark:text-[#E6E2DA]">
                        <span className="uppercase tracking-wider text-[10px] text-[#5C5852] dark:text-[#A39E93]">
                          Section
                        </span>
                        <span className="font-semibold text-[#D59F0F]">{q.section}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] text-[11px] font-medium text-[#231F20] dark:text-[#E6E2DA]">
                        <span className="uppercase tracking-wider text-[10px] text-[#5C5852] dark:text-[#A39E93]">
                          Subsection
                        </span>
                        <span className="font-semibold">{q.subsectionLabel}</span>
                      </span>
                    </div>

                    {q.subsectionId && onOpenSubsection && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenSubsection(q.section, q.subsectionId!, q.pyqSectionId)
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D59F0F] hover:underline cursor-pointer shrink-0"
                      >
                        Open Notes
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Question Header */}
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
                    <h4 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                      {q.cleanTitle}
                    </h4>
                    {q.marksAllocated && (
                      <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                        Marks allocated: {q.marksAllocated}
                      </span>
                    )}
                  </div>

                  {/* Question Body */}
                  <div className="space-y-2.5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#D59F0F] mb-1">
                        {q.questionLabel ?? 'Question'}
                      </p>
                      <div>{q.questionContent}</div>
                    </div>

                    {q.performance && (
                      <p className="pt-1">
                        <strong className="text-[#D59F0F]">Candidates performance: </strong>
                        {q.performance}
                      </p>
                    )}
                  </div>

                  {/* Toggle Examiners' Report */}
                  {q.reportContent && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => toggleItem(q.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>
                          {isOpen
                            ? "Hide Examiners' Report Summary & Critical Takeaways"
                            : "Show Examiners' Report Summary & Critical Takeaways"}
                        </span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                  )}
                </div>

                {isOpen && q.reportContent && (
                  <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804]/60 space-y-3 text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    <h5 className="font-serif text-base sm:text-lg font-semibold text-[#D59F0F]">
                      Examiners&apos; Report Summary &amp; Critical Takeaways:
                    </h5>
                    {q.reportContent}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Footer */}
      {filteredQuestions.length > visibleQuestions.length && (
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
            className="px-5 py-2.5 rounded-lg border border-[#D59F0F]/40 bg-[#F8F7F4] dark:bg-[#171310] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
          >
            Load {Math.min(PAGE_SIZE, filteredQuestions.length - visibleQuestions.length)} More
            Questions
          </button>
          <button
            type="button"
            onClick={() => setVisibleLimit(filteredQuestions.length)}
            className="px-5 py-2.5 rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#0D0804] text-xs font-medium text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer"
          >
            Show All ({filteredQuestions.length})
          </button>
        </div>
      )}
    </section>
  );
}
