import React, {useMemo, useRef, useState} from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  PenLine,
  Search,
  X,
} from 'lucide-react';
import {FILTER_GROUP_OPTIONS, GRIEF_CATEGORIES} from '../data/griefConcerns';
import type {CarePlanState, ConcernFilterGroup, EducationTopicId, GriefConcern} from '../types/grief';
import {filterConcerns, formatResultSummary} from '../utils/concernSearch';
import {buildPath, type AppPage} from '../utils/routing';

interface ConcernsLibraryProps {
  carePlan: CarePlanState;
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
  onToggleSaveConcern: (concernId: string) => void;
  onToggleStep: (stepKey: string) => void;
  onSaveReflection: (concernId: string, text: string) => void;
}

export function ConcernsLibrary({
  carePlan,
  onNavigate,
  onToggleSaveConcern,
  onToggleStep,
  onSaveReflection,
}: ConcernsLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGroup, setFilterGroup] = useState<ConcernFilterGroup>('all');
  const [openConcernIds, setOpenConcernIds] = useState<Record<string, boolean>>({});
  const [openNoteIds, setOpenNoteIds] = useState<Record<string, boolean>>({});
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(
    () => filterConcerns(GRIEF_CATEGORIES, searchQuery, filterGroup),
    [searchQuery, filterGroup],
  );

  const hasActiveFilters = searchQuery.trim().length > 0 || filterGroup !== 'all';

  const visibleConcernIds = useMemo(
    () => filtered.categories.flatMap((cat) => cat.items.map((item) => item.id)),
    [filtered],
  );

  const anyVisibleOpen = visibleConcernIds.some((id) => Boolean(openConcernIds[id]));

  function handleNav(event: React.MouseEvent<HTMLAnchorElement>, page: AppPage) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page);
  }

  function resetAllFilters() {
    setSearchQuery('');
    setFilterGroup('all');
    searchInputRef.current?.focus();
  }

  function toggleConcernOpen(concernId: string) {
    setOpenConcernIds((prev) => ({
      ...prev,
      [concernId]: !prev[concernId],
    }));
  }

  function toggleExpandAllVisible() {
    if (anyVisibleOpen) {
      setOpenConcernIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const id of visibleConcernIds) {
        next[id] = true;
      }
      setOpenConcernIds(next);
    }
  }

  function toggleNoteEditor(concernId: string) {
    setOpenNoteIds((prev) => ({
      ...prev,
      [concernId]: !prev[concernId],
    }));
  }

  return (
    <section
      id="guide"
      aria-labelledby="guide-title"
      className="mx-auto w-full max-w-[1180px] px-4 py-10 sm:px-8 sm:py-14"
    >
      <div className="mb-6">
        <a
          href={buildPath('home')}
          onClick={(e) => handleNav(e, 'home')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#275c4d] no-underline hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Home
        </a>
      </div>

      <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-9">
        <div>
          <p className="mb-3 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#275c4d]">
            Find a starting point
          </p>
          <h1
            id="guide-title"
            className="text-balance m-0 text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.1] tracking-[-0.03em] text-[#263e37]"
          >
            Explore what’s coming up
          </h1>
        </div>
        <p className="m-0 max-w-[400px] text-[0.95rem] text-[#52675d]">
          Search a concern or choose a gentle focus area below. Each expandable guide offers
          possibilities, not a prescribed path.
        </p>
      </div>

      {/* Search & Filter Panel */}
      <div className="mb-4 rounded-[17px] border border-[#d6ded5] bg-[#fffefa] p-4 shadow-[0_18px_50px_rgba(32,60,48,0.07)] sm:p-5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#526d5e]"
            aria-hidden="true"
          />
          <label htmlFor="issue-search" className="sr-only">
            Search grief concerns
          </label>
          <input
            ref={searchInputRef}
            id="issue-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Try “sleep”, “guilt”, “family”, or “safety”"
            autoComplete="off"
            className="w-full rounded-[10px] border border-[#aebeb0] bg-[#fbfcf8] py-3.5 pr-10 pl-12 text-base text-[#263e37] placeholder:text-[#64766a]"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                searchInputRef.current?.focus();
              }}
              aria-label="Clear search text"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1.5 text-[#52675d] hover:bg-[#e9f0e9] hover:text-[#263e37]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Brain-fog friendly quick topic filter buttons */}
        <div
          className="mt-3.5 flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter concerns by focus area"
        >
          {FILTER_GROUP_OPTIONS.map((option) => {
            const active = filterGroup === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setFilterGroup(option.id)}
                aria-pressed={active}
                className={`min-h-[38px] whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#024559] bg-[#024559] text-white'
                    : 'border-[#d6ded5] bg-[#fbfcf8] text-[#3c5448] hover:bg-[#e9f0e9]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Meta */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-[0.86rem] text-[#52675d]">
        <span id="result-count" role="status" aria-live="polite" className="tabular-nums">
          {formatResultSummary(filtered.totalConcerns, filtered.totalCategories)}
        </span>

        <div className="flex items-center gap-4">
          {filtered.totalConcerns > 0 && (
            <button
              type="button"
              onClick={toggleExpandAllVisible}
              className="min-h-[36px] text-xs font-bold text-[#275c4d] underline underline-offset-4 hover:text-[#1d493d]"
            >
              {anyVisibleOpen ? 'Collapse all open' : 'Expand visible guides'}
            </button>
          )}
          <button
            id="clear-filters"
            type="button"
            onClick={resetAllFilters}
            className="min-h-[36px] text-xs font-bold text-[#275c4d] underline underline-offset-4 hover:text-[#1d493d] disabled:opacity-40"
            disabled={!hasActiveFilters}
          >
            Clear search
          </button>
        </div>
      </div>

      {/* Categories & Concerns */}
      {filtered.totalConcerns > 0 ? (
        <div id="issue-grid" className="grid gap-4">
          {filtered.categories.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`issue-category-${group.id}`}
              className="rounded-[17px] border border-[#d6ded5] bg-[#edf2e9] p-4 sm:p-6"
            >
              <h2
                id={`issue-category-${group.id}`}
                className="m-0 mb-3.5 text-[1.55rem] leading-tight text-[#263e37] sm:text-[1.75rem]"
              >
                {group.category}
              </h2>

              <div className="grid gap-2.5">
                {group.items.map((concern) => (
                  <ConcernItemCard
                    key={concern.id}
                    concern={concern}
                    isOpen={Boolean(openConcernIds[concern.id])}
                    isSaved={carePlan.savedConcernIds.includes(concern.id)}
                    completedSteps={carePlan.completedSteps}
                    reflectionText={carePlan.reflections[concern.id] ?? ''}
                    noteOpen={
                      Boolean(openNoteIds[concern.id]) || Boolean(carePlan.reflections[concern.id])
                    }
                    onNavigateSafety={(e) => handleNav(e, 'safety')}
                    onToggleOpen={() => toggleConcernOpen(concern.id)}
                    onToggleSave={() => onToggleSaveConcern(concern.id)}
                    onToggleStep={onToggleStep}
                    onToggleNoteEditor={() => toggleNoteEditor(concern.id)}
                    onSaveReflection={(text) => onSaveReflection(concern.id, text)}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div
          id="empty-state"
          className="rounded-2xl border border-dashed border-[#a9bfae] bg-[#fffefa] px-5 py-11 text-center"
        >
          <h2 className="mb-2 text-2xl text-[#263e37]">No exact match, and that’s okay.</h2>
          <p className="mx-auto mb-5 max-w-[460px] text-[#52675d]">
            Try a broader word or view every concern. If you need urgent help, visit the safety
            support page.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              id="empty-reset"
              type="button"
              onClick={resetAllFilters}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#275c4d] bg-[#275c4d] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1d493d]"
            >
              Show all concerns
            </button>
            <a
              href={buildPath('safety')}
              onClick={(e) => handleNav(e, 'safety')}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#8da696] px-6 py-2.5 text-sm font-bold text-[#263e37] no-underline hover:bg-[#e9f0e9]"
            >
              Safety guidance
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

interface ConcernItemCardProps {
  concern: GriefConcern;
  isOpen: boolean;
  isSaved: boolean;
  completedSteps: Record<string, boolean>;
  reflectionText: string;
  noteOpen: boolean;
  onNavigateSafety: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  onToggleOpen: () => void;
  onToggleSave: () => void;
  onToggleStep: (stepKey: string) => void;
  onToggleNoteEditor: () => void;
  onSaveReflection: (text: string) => void;
}

function ConcernItemCard({
  concern,
  isOpen,
  isSaved,
  completedSteps,
  reflectionText,
  noteOpen,
  onNavigateSafety,
  onToggleOpen,
  onToggleSave,
  onToggleStep,
  onToggleNoteEditor,
  onSaveReflection,
}: ConcernItemCardProps) {
  const isUrgent = concern.title === 'Thoughts of suicide or inability to stay safe';

  return (
    <div
      id={`concern-${concern.id}`}
      className={`overflow-hidden rounded-[12px] border bg-[#fffefa] transition-shadow ${
        isOpen
          ? 'border-[#8fb098] shadow-[0_8px_24px_rgba(32,60,48,0.06)]'
          : 'border-[#d4ded4]'
      }`}
    >
      <div className="flex items-stretch">
        <button
          type="button"
          onClick={onToggleOpen}
          aria-expanded={isOpen}
          aria-controls={`concern-body-${concern.id}`}
          className="flex flex-1 items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#f6faf4]"
        >
          <span className="min-w-0">
            <span className="block font-bold leading-[1.35] text-[#263e37]">{concern.title}</span>
            {!isOpen && (
              <span className="mt-1 block text-xs text-[#52675d]">{concern.summary}</span>
            )}
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-[#275c4d] transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
      </div>

      {isOpen && (
        <div
          id={`concern-body-${concern.id}`}
          className="space-y-4 border-t border-[#d6ded5] px-5 pt-4 pb-5 text-[0.92rem] leading-[1.68] text-[#435a4e]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <span className="text-xs font-medium text-[#52675d]">
              {concern.category}
              {isSaved ? ' · Saved in your care plan' : ''}
            </span>
            <button
              type="button"
              onClick={onToggleSave}
              aria-pressed={isSaved}
              aria-label={
                isSaved
                  ? `Remove "${concern.title}" from care plan`
                  : `Save "${concern.title}" to care plan`
              }
              className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                isSaved
                  ? 'border-[#275c4d] bg-[#dce8dd] text-[#1d493d]'
                  : 'border-[#c7d3c6] bg-[#fbfcf8] text-[#263e37] hover:bg-[#e9f0e9]'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="h-3.5 w-3.5 text-[#275c4d]" aria-hidden="true" />
                  Saved for today
                </>
              ) : (
                <>
                  <Bookmark className="h-3.5 w-3.5 text-[#52675d]" aria-hidden="true" />
                  Save for today
                </>
              )}
            </button>
          </div>

          <p className="m-0">
            <strong className="font-bold text-[#263e37]">What this may feel like: </strong>
            {concern.summary} This can touch mood, thoughts, body, relationships and ordinary
            routines differently from person to person.
          </p>

          <p className="m-0">
            <strong className="font-bold text-[#263e37]">What may be happening: </strong>
            {concern.whatMayBeHappening}
          </p>

          <div className="space-y-2.5">
            <p className="m-0">
              <strong className="font-bold text-[#263e37]">What can help: </strong>
              Speaking with a trained bereavement counselor about {concern.supportFocus}. This
              supportive, structured space can help you understand your experience, identify
              immediate needs, and develop next steps through grief education, coping planning,
              remembrance, communication, meaning or legacy work, and connection to community or
              spiritual resources where welcome. For today: {concern.immediateCare}
            </p>
            <p className="m-0 text-[0.87rem] text-[#52675d]">{concern.referralNote}</p>
          </div>

          <div className="rounded-xl border border-[#dbe4da] bg-[#f8faf5] p-4">
            <p className="m-0 mb-2">
              <strong className="font-bold text-[#263e37]">
                A practical immediate action plan for today:{' '}
              </strong>
              {concern.actionPlanToday}
            </p>
            <div className="mt-3 space-y-1.5 border-t border-[#e4ece2] pt-3">
              <p className="m-0 text-xs font-semibold text-[#52675d]">
                Optional gentle checklist (pick only what helps today):
              </p>
              <ul className="m-0 list-none space-y-1.5 p-0">
                {concern.actionSteps.map((stepText, idx) => {
                  const stepKey = `${concern.id}::${idx}`;
                  const checked = Boolean(completedSteps[stepKey]);
                  return (
                    <li key={stepKey}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleStep(stepKey)}
                        className="flex w-full items-start gap-2.5 rounded-lg px-2 py-1.5 text-left text-[0.86rem] text-[#263e37] transition-colors hover:bg-[#eef3e9]"
                      >
                        <span
                          className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border ${
                            checked
                              ? 'border-[#275c4d] bg-[#275c4d] text-white'
                              : 'border-[#8da696] bg-[#fffefa]'
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <Check className="h-3 w-3" />}
                        </span>
                        <span className={checked ? 'text-[#52675d]' : ''}>{stepText}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-[#e3e9e1] bg-[#fcfcf9] p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <p className="m-0">
                <strong className="font-bold text-[#263e37]">
                  Reflection or conversation prompt:{' '}
                </strong>
                {concern.reflectionPrompt}
              </p>
              <button
                type="button"
                onClick={onToggleNoteEditor}
                className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-[#d6ded5] bg-[#fffefa] px-2.5 py-1 text-xs font-semibold text-[#275c4d] hover:bg-[#e9f0e9]"
              >
                <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
                {noteOpen ? 'Hide private note' : 'Jot a private note'}
              </button>
            </div>

            {noteOpen && (
              <div className="mt-3">
                <label
                  htmlFor={`note-${concern.id}`}
                  className="mb-1 block text-xs font-semibold text-[#52675d]"
                >
                  Private reflection for "{concern.title}" (saved only on this device)
                </label>
                <textarea
                  id={`note-${concern.id}`}
                  rows={2}
                  value={reflectionText}
                  onChange={(e) => onSaveReflection(e.target.value)}
                  placeholder="Write a few words if it helps—no one else can see this."
                  className="w-full rounded-lg border border-[#c3d0c4] bg-[#fffefa] p-2.5 text-sm text-[#263e37] placeholder:text-[#7c8e82]"
                />
              </div>
            )}
          </div>

          <div
            className={`rounded-xl border p-4 ${
              isUrgent
                ? 'border-[#d99d7a] bg-[#f7e5d8] text-[#263e37]'
                : 'border-[#ebd4c5] bg-[#f7ede5] text-[#3e4c45]'
            }`}
          >
            <p className="m-0">
              <strong className="font-bold text-[#263e37]">
                When to contact a qualified professional, medical provider, or urgent/emergency
                support:{' '}
              </strong>
              {concern.professionalGuidance} A single symptom does not establish a diagnosis. If you
              may harm yourself, cannot stay safe, or face immediate danger, call local emergency
              services or go to an emergency department; in the U.S. or Canada call or text{' '}
              <a href="tel:988" className="font-bold text-[#1d493d] underline underline-offset-2">
                988
              </a>{' '}
              or visit the{' '}
              <a
                href={buildPath('safety')}
                onClick={onNavigateSafety}
                className="font-bold text-[#1d493d] underline underline-offset-2"
              >
                safety guidance page
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
