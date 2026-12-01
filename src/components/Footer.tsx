import React from 'react';
import {HOPE_WEBSITE_URL} from '../data/groundingAndResources';
import type {EducationTopicId} from '../types/grief';
import {buildPath, type AppPage} from '../utils/routing';

interface FooterProps {
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
}

export function Footer({onNavigate}: FooterProps) {
  function handleNav(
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
    <footer className="bg-[#263e37] py-11 text-[#eef2e9]">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col justify-between gap-7 px-5 sm:px-8 md:flex-row md:items-end">
        <div>
          <div className="font-editorial text-[1.7rem] leading-tight text-[#fffefa]">
            A Place for Grief
          </div>
          <p className="mt-2.5 max-w-[650px] text-[0.84rem] leading-relaxed text-[#dae7dc]">
            HOPE Bereavement Care &amp; Legacy Consulting, Inc. offers bereavement-focused
            supportive counseling and education through a trained bereavement counselor operating
            under a ministerial exemption in Nevada, as described by the counselor. Scope varies by
            situation. Serious, persistent, traumatic, substance-related, medical, or safety
            concerns may warrant referral to a licensed or otherwise qualified professional. This
            resource and bereavement counseling are not substitutes for diagnosis, psychotherapy,
            medical care, or emergency support.
          </p>
        </div>

        <nav
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.85rem]"
          aria-label="Footer navigation"
        >
          <a
            href={buildPath('home')}
            onClick={(e) => handleNav(e, 'home')}
            className="whitespace-nowrap underline underline-offset-4 hover:text-white"
          >
            Home
          </a>
          <a
            href={buildPath('learn', 'understanding')}
            onClick={(e) => handleNav(e, 'learn', 'understanding')}
            className="whitespace-nowrap underline underline-offset-4 hover:text-white"
          >
            Education
          </a>
          <a
            href={buildPath('concerns')}
            onClick={(e) => handleNav(e, 'concerns')}
            className="whitespace-nowrap underline underline-offset-4 hover:text-white"
          >
            Browse concerns
          </a>
          <a
            href={buildPath('grounding')}
            onClick={(e) => handleNav(e, 'grounding')}
            className="whitespace-nowrap underline underline-offset-4 hover:text-white"
          >
            Grounding
          </a>
          <a
            href={buildPath('care-plan')}
            onClick={(e) => handleNav(e, 'care-plan')}
            className="whitespace-nowrap underline underline-offset-4 hover:text-white"
          >
            Care plan
          </a>
          <a
            href={buildPath('safety')}
            onClick={(e) => handleNav(e, 'safety')}
            className="whitespace-nowrap underline underline-offset-4 hover:text-white"
          >
            Safety guidance
          </a>
          <a
            href={HOPE_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap underline underline-offset-4 hover:text-white"
          >
            hopeblc.com ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
