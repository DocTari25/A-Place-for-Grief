import React, {useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Bookmark, BookmarkCheck} from 'lucide-react';
import {EDUCATION_TOPICS} from '../data/educationTopics';
import type {EducationTopicId} from '../types/grief';
import {buildPath, type AppPage} from '../utils/routing';

interface EducationSectionProps {
  topicId: EducationTopicId;
  savedTopicIds: EducationTopicId[];
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
  onToggleSaveTopic: (topicId: EducationTopicId) => void;
}

export function EducationSection({
  topicId,
  savedTopicIds,
  onNavigate,
  onToggleSaveTopic,
}: EducationSectionProps) {
  const [gentleView, setGentleView] = useState(false);
  const tabRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const activeIndex = Math.max(
    0,
    EDUCATION_TOPICS.findIndex((t) => t.id === topicId),
  );
  const activeTopic = EDUCATION_TOPICS[activeIndex] ?? EDUCATION_TOPICS[0];
  const prevTopic = activeIndex > 0 ? EDUCATION_TOPICS[activeIndex - 1] : null;
  const nextTopic =
    activeIndex < EDUCATION_TOPICS.length - 1 ? EDUCATION_TOPICS[activeIndex + 1] : null;
  const isSaved = savedTopicIds.includes(activeTopic.id);

  function handleTabLinkClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    targetTopicId?: EducationTopicId,
  ) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page, targetTopicId);
  }

  function handleTabKeyDown(event: React.KeyboardEvent<HTMLAnchorElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % EDUCATION_TOPICS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + EDUCATION_TOPICS.length) % EDUCATION_TOPICS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = EDUCATION_TOPICS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTopic = EDUCATION_TOPICS[nextIndex];
      onNavigate('learn', targetTopic.id);
      const nextLink = tabRefs.current[nextIndex];
      if (nextLink) {
        nextLink.focus();
        nextLink.scrollIntoView({block: 'nearest', inline: 'nearest'});
      }
    }
  }

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="mx-auto w-full max-w-[1180px] px-4 py-10 sm:px-8 sm:py-14"
    >
      <div className="mb-6">
        <a
          href={buildPath('home')}
          onClick={(e) => handleTabLinkClick(e, 'home')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#275c4d] no-underline hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Home
        </a>
      </div>

      <div className="mb-7 flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-9">
        <div>
          <p className="mb-3 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#275c4d]">
            Learn at your own pace
          </p>
          <h1
            id="education-title"
            className="text-balance m-0 text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.1] tracking-[-0.03em] text-[#263e37]"
          >
            A little understanding can help.
          </h1>
        </div>

        <div className="flex flex-col items-start gap-3 lg:items-end">
          <p className="m-0 max-w-[390px] text-[0.95rem] text-[#52675d] lg:text-right">
            Each topic opens on its own page. These ideas are invitations to explore, not steps you
            must complete.
          </p>
          <div
            className="inline-flex items-center gap-1 rounded-lg border border-[#d6ded5] bg-[#eef2ea] p-1"
            role="group"
            aria-label="Reading depth"
          >
            <button
              type="button"
              onClick={() => setGentleView(false)}
              className={`min-h-[34px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                !gentleView
                  ? 'bg-[#fffefa] text-[#263e37] shadow-sm'
                  : 'text-[#52675d] hover:text-[#263e37]'
              }`}
            >
              Full guide
            </button>
            <button
              type="button"
              onClick={() => setGentleView(true)}
              className={`min-h-[34px] whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                gentleView
                  ? 'bg-[#fffefa] text-[#263e37] shadow-sm'
                  : 'text-[#52675d] hover:text-[#263e37]'
              }`}
            >
              Brief summary
            </button>
          </div>
        </div>
      </div>

      {/* Topic Page Switcher */}
      <nav
        id="education-tabs"
        aria-label="Grief education topics"
        className="flex gap-2 overflow-x-auto px-0.5 pt-1 pb-4"
      >
        {EDUCATION_TOPICS.map((topic, index) => {
          const selected = topic.id === activeTopic.id;
          return (
            <a
              key={topic.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`tab-${topic.id}`}
              href={buildPath('learn', topic.id)}
              aria-current={selected ? 'page' : undefined}
              onClick={(e) => handleTabLinkClick(e, 'learn', topic.id)}
              onKeyDown={(e) => handleTabKeyDown(e, index)}
              className={`min-w-[190px] max-w-[240px] shrink-0 rounded-xl border px-4 py-3 text-left text-[0.86rem] font-bold leading-[1.35] no-underline transition-colors ${
                selected
                  ? 'border-[#024559] bg-[#024559] text-white'
                  : 'border-[#d6ded5] bg-[#fffefa] text-[#263e37] hover:bg-[#e9f0e9]'
              }`}
            >
              {topic.tabLabel}
            </a>
          );
        })}
      </nav>

      {/* Dedicated Topic Page Content */}
      <article
        id={`panel-${activeTopic.id}`}
        aria-labelledby={`topic-heading-${activeTopic.id}`}
        className="min-h-[280px] rounded-[18px] border border-[#d6ded5] bg-[#fffefa] p-6 shadow-[0_18px_50px_rgba(32,60,48,0.07)] sm:p-10"
      >
        <div className="mb-5 flex flex-col justify-between gap-4 border-b border-[#e8ede7] pb-4 sm:flex-row sm:items-start">
          <div>
            <p className="mb-1.5 text-xs font-semibold text-[#52675d]">
              Topic <span className="tabular-nums">{activeIndex + 1}</span> of{' '}
              <span className="tabular-nums">{EDUCATION_TOPICS.length}</span>
              <span aria-hidden="true"> · </span>
              {activeTopic.tabLabel}
            </p>
            <h2
              id={`topic-heading-${activeTopic.id}`}
              className="text-balance m-0 text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.15] tracking-[-0.025em] text-[#263e37]"
            >
              {activeTopic.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onToggleSaveTopic(activeTopic.id)}
            aria-pressed={isSaved}
            aria-label={
              isSaved
                ? `Remove "${activeTopic.tabLabel}" from care plan`
                : `Save "${activeTopic.tabLabel}" to care plan`
            }
            className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
              isSaved
                ? 'border-[#275c4d] bg-[#dce8dd] text-[#1d493d]'
                : 'border-[#c7d3c6] bg-[#fbfcf8] text-[#263e37] hover:bg-[#e9f0e9]'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="h-4 w-4 text-[#275c4d]" aria-hidden="true" />
                Saved to care plan
              </>
            ) : (
              <>
                <Bookmark className="h-4 w-4 text-[#52675d]" aria-hidden="true" />
                Save topic
              </>
            )}
          </button>
        </div>

        <div className="max-w-[78ch] space-y-4 text-[#425b4e]">
          {!gentleView && (
            <>
              {activeTopic.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="m-0 leading-[1.72]">
                  {paragraph.lead && (
                    <strong className="font-bold text-[#263e37]">{paragraph.lead} </strong>
                  )}
                  {paragraph.text}
                </p>
              ))}

              {activeTopic.bullets && activeTopic.bullets.length > 0 && (
                <ul className="my-4 list-disc space-y-2.5 pl-6 marker:text-[#275c4d]">
                  {activeTopic.bullets.map((bullet, idx) => (
                    <li key={idx} className="leading-[1.68]">
                      {bullet.lead && (
                        <strong className="font-bold text-[#263e37]">{bullet.lead} </strong>
                      )}
                      {bullet.text}
                      {bullet.link && (
                        <>
                          {' '}
                          <a
                            href={bullet.link.href}
                            target={bullet.link.external ? '_blank' : undefined}
                            rel={bullet.link.external ? 'noopener noreferrer' : undefined}
                            className="font-bold text-[#075976] underline underline-offset-4"
                          >
                            {bullet.link.label}
                            {bullet.link.external && <span aria-hidden="true"> ↗</span>}
                          </a>
                          .
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}

          {activeTopic.note && (
            <div className="rounded-xl border border-[#c7d6c3] bg-[#eef3e9] px-5 py-3.5 text-[#345246]">
              {activeTopic.note}
            </div>
          )}

          <p className="m-0 leading-[1.72]">
            <strong className="font-bold text-[#263e37]">Example and takeaway: </strong>
            {activeTopic.exampleAndTakeaway}
          </p>

          <p className="m-0 leading-[1.72]">
            <strong className="font-bold text-[#263e37]">Start here: </strong>
            {activeTopic.startHere}
          </p>
        </div>

        {/* Previous / Next Topic Page Navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e8ede7] pt-5">
          {prevTopic ? (
            <a
              href={buildPath('learn', prevTopic.id)}
              onClick={(e) => handleTabLinkClick(e, 'learn', prevTopic.id)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#d6ded5] bg-[#fbfcf8] px-4 py-2 text-xs font-bold text-[#263e37] no-underline hover:bg-[#e9f0e9]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#275c4d]" aria-hidden="true" />
              <span>Previous: {prevTopic.tabLabel}</span>
            </a>
          ) : (
            <span />
          )}

          {nextTopic ? (
            <a
              href={buildPath('learn', nextTopic.id)}
              onClick={(e) => handleTabLinkClick(e, 'learn', nextTopic.id)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#275c4d] bg-[#275c4d] px-4 py-2 text-xs font-bold text-white no-underline hover:bg-[#1d493d]"
            >
              <span>Next: {nextTopic.tabLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <a
              href={buildPath('concerns')}
              onClick={(e) => handleTabLinkClick(e, 'concerns')}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#275c4d] bg-[#275c4d] px-4 py-2 text-xs font-bold text-white no-underline hover:bg-[#1d493d]"
            >
              <span>Continue to Explore concerns</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </article>
    </section>
  );
}
