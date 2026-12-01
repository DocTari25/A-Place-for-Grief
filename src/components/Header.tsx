import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import type {EducationTopicId} from '../types/grief';
import {buildPath, type AppPage} from '../utils/routing';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  currentPage: AppPage;
  savedCount: number;
  onNavigate: (page: AppPage, topicId?: EducationTopicId) => void;
}

export function Header({currentPage, savedCount, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleLinkClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    topicId?: EducationTopicId,
  ) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page, topicId);
  }

  const navItems: Array<{page: AppPage; label: string; topicId?: EducationTopicId}> = [
    {page: 'home', label: 'Home'},
    {page: 'learn', label: 'Learn about grief', topicId: 'understanding'},
    {page: 'concerns', label: 'Explore concerns'},
    {page: 'grounding', label: 'Grounding'},
    {
      page: 'care-plan',
      label: savedCount > 0 ? `Care plan (${savedCount})` : 'Care plan',
    },
  ];

  return (
    <header className="border-b border-[#d6ded5] bg-[#f7f5ee]">
      <div className="mx-auto flex min-h-[76px] w-full max-w-[1180px] items-center justify-between gap-3 px-4 sm:min-h-[82px] sm:px-8 md:gap-8">
        {/* Zone 1: Brand wordmark (single-line) */}
        <a
          href={buildPath('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="A Place for Grief, home page"
          className="flex shrink-0 items-center gap-2.5 no-underline whitespace-nowrap sm:gap-3"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#d6ded5] bg-[#fffefa] sm:h-11 sm:w-11">
            <BrandMark className="h-8 w-8 sm:h-9 sm:w-9" />
          </span>
          <span className="font-editorial text-[1.15rem] tracking-[-0.025em] text-[#263e37] sm:text-2xl">
            A Place for Grief
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden items-center gap-6 text-sm font-semibold text-[#263e37] md:flex"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const active = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={buildPath(item.page, item.topicId)}
                onClick={(e) => handleLinkClick(e, item.page, item.topicId)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:underline hover:underline-offset-[6px] ${
                  active
                    ? 'font-bold text-[#1d493d] underline underline-offset-[6px]'
                    : 'text-[#3c5448]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action (+ mobile menu toggle) */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-page-nav"
            aria-label={mobileMenuOpen ? 'Close page menu' : 'Open page menu'}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#c7d3c6] bg-[#fffefa] text-[#263e37] hover:bg-[#e9f0e9] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <a
            href={buildPath('safety')}
            onClick={(e) => handleLinkClick(e, 'safety')}
            aria-current={currentPage === 'safety' ? 'page' : undefined}
            className={`whitespace-nowrap shrink-0 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${
              currentPage === 'safety'
                ? 'border-[#1d493d] bg-[#1d493d] text-white'
                : 'border-[#275c4d] text-[#275c4d] hover:bg-[#275c4d] hover:text-white'
            }`}
          >
            Need help now?
          </a>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-page-nav"
          aria-label="Mobile page navigation"
          className="border-t border-[#d6ded5] bg-[#fffefa] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={buildPath(item.page, item.topicId)}
                  onClick={(e) => handleLinkClick(e, item.page, item.topicId)}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? 'bg-[#dce8dd] text-[#1d493d]'
                      : 'text-[#263e37] hover:bg-[#f1f5ee]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
