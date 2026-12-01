import React, {useState} from 'react';
import {ArrowRight, ArrowUpRight, Bookmark, Compass, HeartHandshake, BookOpen, Wind, Type} from 'lucide-react';
import {NEVADA_DISCLOSURE} from '../data/groundingAndResources';
import type {EducationTopicId} from '../types/grief';
import {buildPath, type AppPage} from '../utils/routing';

interface HeroSectionProps {
  largeText: boolean;
  savedCount: number;
  onToggleLargeText: () => void;
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
}

export function HeroSection({
  largeText,
  savedCount,
  onToggleLargeText,
  onNavigate,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  function handleLinkClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    topicId?: EducationTopicId,
  ) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page, topicId);
  }

  return (
    <section className="pt-5 pb-14 sm:pt-10 sm:pb-20" aria-labelledby="hero-title">
      <div className="mx-auto w-full max-w-[1180px] px-4 sm:px-8">
        <div className="grid min-h-[480px] grid-cols-1 items-stretch overflow-hidden rounded-[22px] bg-[#dce8dd] lg:grid-cols-[1.12fr_0.88fr]">
          <div className="order-2 flex flex-col items-start justify-center p-7 sm:p-11 lg:order-1 lg:p-16">
            <p className="mb-5 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#275c4d]">
              Knowledge, compassion, and room for hope
            </p>
            <h1
              id="hero-title"
              className="text-balance mb-6 text-[clamp(2.75rem,5.8vw,5.4rem)] leading-[1.06] tracking-[-0.04em] text-[#263e37]"
            >
              There is no one way to{' '}
              <em className="font-normal italic text-[#4a6f5e]">grieve.</em>
            </h1>
            <p className="mb-8 max-w-[520px] text-[1.04rem] leading-[1.75] text-[#355044]">
              Loss can change the shape of an ordinary day. Find language for what you’re
              experiencing and explore gentle options for coping with a trained bereavement
              counselor who honors your story through supportive counseling and education.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildPath('learn', 'understanding')}
                onClick={(e) => handleLinkClick(e, 'learn', 'understanding')}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[#275c4d] bg-[#275c4d] px-6 py-3 text-sm font-bold text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#1d493d]"
              >
                Start learning <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={buildPath('concerns')}
                onClick={(e) => handleLinkClick(e, 'concerns')}
                className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full border border-[#7d9b8e] bg-transparent px-6 py-3 text-sm font-bold text-[#263e37] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#cfe0d1]"
              >
                Explore concerns
              </a>
            </div>
          </div>

          <div className="relative order-1 min-h-[220px] overflow-hidden bg-gradient-to-b from-[#cfdcd1] via-[#9ab3a2] to-[#3f5e50] lg:order-2 lg:min-h-full">
            <svg
              viewBox="0 0 600 700"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e7ebe1" />
                  <stop offset="45%" stopColor="#b9cdbd" />
                  <stop offset="100%" stopColor="#3c5c4e" />
                </linearGradient>
                <radialGradient id="dawnSun" cx="55%" cy="32%" r="55%">
                  <stop offset="0%" stopColor="#fff7e2" stopOpacity="0.88" />
                  <stop offset="50%" stopColor="#e5e9d7" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#9ab3a2" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="600" height="700" fill="url(#dawnSky)" />
              <rect width="600" height="700" fill="url(#dawnSun)" />
              <g fill="#5b7a6b" fillOpacity="0.45">
                <rect x="60" y="100" width="16" height="600" />
                <rect x="145" y="60" width="22" height="640" />
                <rect x="285" y="120" width="14" height="580" />
                <rect x="440" y="75" width="20" height="625" />
                <rect x="530" y="140" width="15" height="560" />
              </g>
              <g fill="#2e4b3e" fillOpacity="0.78">
                <rect x="20" y="0" width="26" height="700" />
                <rect x="205" y="0" width="32" height="700" />
                <rect x="375" y="0" width="24" height="700" />
                <rect x="490" y="0" width="28" height="700" />
              </g>
              <path
                d="M0 570 Q150 535 300 565 T600 550 L600 700 L0 700 Z"
                fill="#263e37"
                fillOpacity="0.82"
              />
            </svg>

            {!imageFailed && (
              <img
                id="hero-forest-image"
                src="https://images.pexels.com/photos/789397/pexels-photo-789397.jpeg"
                alt="Sunrays filtering through trees in a quiet forest at dawn"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="relative z-10 h-full w-full object-cover"
              />
            )}
          </div>
        </div>

        {/* Intro Note & Reading Comfort */}
        <div className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center sm:py-8">
          <div className="flex items-start gap-4 text-[0.91rem] text-[#52675d]">
            <span
              className="mt-3 hidden h-px w-10 shrink-0 bg-[#275c4d] sm:block"
              aria-hidden="true"
            />
            <p className="m-0 max-w-[820px]">
              Your grief does not need to fit a timetable. {NEVADA_DISCLOSURE} The support offered
              may vary with your situation; start with what feels useful today.
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#c7d3c6] bg-[#fffefa] px-3.5 py-2 text-xs font-semibold text-[#263e37] transition-colors hover:bg-[#e9f0e9] sm:self-center"
          >
            <Type className="h-3.5 w-3.5 text-[#275c4d]" aria-hidden="true" />
            {largeText ? 'Standard text size' : 'Larger reading text'}
          </button>
        </div>

        {/* Dedicated Page Directory Cards */}
        <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <a
            href={buildPath('learn', 'understanding')}
            onClick={(e) => handleLinkClick(e, 'learn', 'understanding')}
            className="group flex flex-col justify-between rounded-2xl border border-[#d6ded5] bg-[#fffefa] p-6 no-underline transition-colors hover:border-[#8fb098] hover:bg-[#f9fbf7]"
          >
            <div>
              <BookOpen className="mb-3 h-5 w-5 text-[#275c4d]" aria-hidden="true" />
              <h2 className="m-0 text-xl text-[#263e37]">Learn about grief</h2>
              <p className="mt-2 mb-4 text-sm text-[#52675d]">
                8 focused topic pages covering grief models, coping, legacy, and support.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#275c4d] group-hover:underline">
              Open learning topics <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>

          <a
            href={buildPath('concerns')}
            onClick={(e) => handleLinkClick(e, 'concerns')}
            className="group flex flex-col justify-between rounded-2xl border border-[#d6ded5] bg-[#fffefa] p-6 no-underline transition-colors hover:border-[#8fb098] hover:bg-[#f9fbf7]"
          >
            <div>
              <Compass className="mb-3 h-5 w-5 text-[#275c4d]" aria-hidden="true" />
              <h2 className="m-0 text-xl text-[#263e37]">Explore concerns</h2>
              <p className="mt-2 mb-4 text-sm text-[#52675d]">
                Browse 27 concerns across 14 categories with today’s steps and reflection prompts.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#275c4d] group-hover:underline">
              Browse concerns <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>

          <a
            href={buildPath('grounding')}
            onClick={(e) => handleLinkClick(e, 'grounding')}
            className="group flex flex-col justify-between rounded-2xl border border-[#d6ded5] bg-[#fffefa] p-6 no-underline transition-colors hover:border-[#8fb098] hover:bg-[#f9fbf7]"
          >
            <div>
              <Wind className="mb-3 h-5 w-5 text-[#275c4d]" aria-hidden="true" />
              <h2 className="m-0 text-xl text-[#263e37]">A moment to pause</h2>
              <p className="mt-2 mb-4 text-sm text-[#52675d]">
                Simple 3-step grounding and an optional 4–6 breath pacer for difficult waves.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#275c4d] group-hover:underline">
              Open grounding <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>

          <a
            href={buildPath('care-plan')}
            onClick={(e) => handleLinkClick(e, 'care-plan')}
            className="group flex flex-col justify-between rounded-2xl border border-[#d6ded5] bg-[#fffefa] p-6 no-underline transition-colors hover:border-[#8fb098] hover:bg-[#f9fbf7]"
          >
            <div>
              <Bookmark className="mb-3 h-5 w-5 text-[#275c4d]" aria-hidden="true" />
              <h2 className="m-0 text-xl text-[#263e37]">
                My Care Plan{savedCount > 0 ? ` (${savedCount})` : ''}
              </h2>
              <p className="mt-2 mb-4 text-sm text-[#52675d]">
                Saved steps, private device-only notes, and low-energy messages to send.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#275c4d] group-hover:underline">
              View care plan <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* Immediate Safety Callout Strip linking to Safety Page */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#cbd9cb] bg-[#e9ede5] p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-[#275c4d]" aria-hidden="true" />
            <p className="m-0 text-sm text-[#355044]">
              <strong className="text-[#263e37]">
                If safety feels uncertain, start with immediate support.
              </strong>{' '}
              In the U.S. or Canada, call or text{' '}
              <a href="tel:988" className="font-bold text-[#1d493d] underline underline-offset-2">
                988
              </a>
              .
            </p>
          </div>
          <a
            href={buildPath('safety')}
            onClick={(e) => handleLinkClick(e, 'safety')}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#275c4d] bg-[#fffefa] px-4 py-1.5 text-xs font-bold text-[#275c4d] hover:bg-[#275c4d] hover:text-white"
          >
            Safety guidance <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
