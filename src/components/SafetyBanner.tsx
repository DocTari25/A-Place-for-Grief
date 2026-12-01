import React from 'react';
import {ArrowLeft, HeartHandshake, MessageSquare, Phone} from 'lucide-react';
import {HOPE_WEBSITE_URL} from '../data/groundingAndResources';
import type {EducationTopicId} from '../types/grief';
import {buildPath, type AppPage} from '../utils/routing';

interface SafetyBannerProps {
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
}

export function SafetyBanner({onNavigate}: SafetyBannerProps) {
  function handleNav(event: React.MouseEvent<HTMLAnchorElement>, page: AppPage) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    onNavigate(page);
  }

  return (
    <section
      id="safety"
      aria-labelledby="safety-title"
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

      <div className="mb-8">
        <p className="mb-2 text-[0.74rem] font-bold uppercase tracking-[0.16em] text-[#275c4d]">
          Immediate support &amp; clinical boundaries
        </p>
        <h1
          id="safety-title"
          className="text-balance m-0 text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.1] tracking-[-0.03em] text-[#263e37]"
        >
          If safety feels uncertain, start with immediate support.
        </h1>
      </div>

      <div className="flex flex-col items-start gap-5 rounded-2xl border border-[#cbd9cb] bg-[#e9ede5] p-6 sm:flex-row sm:p-8">
        <div
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#d5e2d5] text-[#275c4d]"
          aria-hidden="true"
        >
          <HeartHandshake className="h-6 w-6" />
        </div>
        <div className="min-w-0 flex-1 space-y-4">
          <p className="m-0 max-w-[900px] text-base leading-[1.7] text-[#355044]">
            For immediate danger or thoughts of suicide, contact local emergency services or an
            appropriate crisis resource now; in the U.S. or Canada, call or text{' '}
            <a href="tel:988" className="font-bold text-[#1d493d] underline underline-offset-4">
              988
            </a>
            . If you cannot stay safe, go to the nearest emergency department, tell someone you
            trust, and stay with them if possible.
          </p>
          <p className="m-0 max-w-[900px] text-[0.95rem] leading-[1.7] text-[#3c5448]">
            Serious or persistent impairment, trauma symptoms, substance-use risk, or medical
            concerns may warrant referral to a licensed clinical counselor, therapist, physician,
            psychiatrist, or other qualified provider. Bereavement counseling can help identify the
            next step, but is not emergency intervention or a substitute for diagnosis,
            psychotherapy, or medical care.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="tel:988"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#275c4d] bg-[#275c4d] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1d493d]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call 988 (U.S. &amp; Canada)
            </a>
            <a
              href="sms:988"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#8da696] bg-[#fffefa] px-5 py-2.5 text-sm font-bold text-[#263e37] transition-colors hover:bg-[#dce8dd]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Text 988
            </a>
            <a
              href="sms:741741?&body=HOME"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-[#c7d3c6] bg-[#fffefa] px-5 py-2.5 text-sm font-semibold text-[#3c5448] transition-colors hover:bg-[#dce8dd]"
            >
              Crisis Text Line: Text HOME to 741741
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[#d6ded5] bg-[#fffefa] p-6">
          <h2 className="m-0 mb-2 text-xl text-[#263e37]">Looking for non-urgent guidance?</h2>
          <p className="mb-4 text-sm text-[#52675d]">
            Explore grounding exercises or browse specific bereavement concerns at your own pace.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildPath('grounding')}
              onClick={(e) => handleNav(e, 'grounding')}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-[#275c4d] px-4 py-2 text-xs font-bold text-[#275c4d] hover:bg-[#dce8dd]"
            >
              Open grounding steps
            </a>
            <a
              href={buildPath('concerns')}
              onClick={(e) => handleNav(e, 'concerns')}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-[#c7d3c6] px-4 py-2 text-xs font-bold text-[#263e37] hover:bg-[#e9f0e9]"
            >
              Explore concerns
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d6ded5] bg-[#fffefa] p-6">
          <h2 className="m-0 mb-2 text-xl text-[#263e37]">
            HOPE Bereavement Care &amp; Legacy Consulting, Inc.
          </h2>
          <p className="mb-4 text-sm text-[#52675d]">
            Learn more about bereavement-focused supportive counseling and education offerings.
          </p>
          <a
            href={HOPE_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center rounded-lg border border-[#c7d3c6] px-4 py-2 text-xs font-bold text-[#075976] hover:bg-[#e9f0e9]"
          >
            Visit hopeblc.com ↗
          </a>
        </div>
      </div>
    </section>
  );
}
