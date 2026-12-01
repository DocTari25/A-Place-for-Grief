/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, {useCallback, useEffect, useState} from 'react';
import {CarePlanPage} from './components/CarePlanPage';
import {ConcernsLibrary} from './components/ConcernsLibrary';
import {EducationSection} from './components/EducationSection';
import {Footer} from './components/Footer';
import {GroundingSection} from './components/GroundingSection';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {SafetyBanner} from './components/SafetyBanner';
import type {CarePlanState, EducationTopicId} from './types/grief';
import {
  EMPTY_CARE_PLAN,
  parseStoredCarePlan,
  setReflectionInPlan,
  toggleActionStepInPlan,
  toggleConcernInPlan,
  toggleTopicInPlan,
} from './utils/concernSearch';
import {
  buildPath,
  getPageTitle,
  parseRoute,
  type AppPage,
  type AppRoute,
} from './utils/routing';

const STORAGE_KEY = 'hope-place-for-grief-care-plan-v1';
const TEXT_SIZE_KEY = 'hope-place-for-grief-large-text-v1';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseRoute(typeof window !== 'undefined' ? window.location.pathname : '/'),
  );

  const [carePlan, setCarePlan] = useState<CarePlanState>(() => {
    try {
      return parseStoredCarePlan(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return EMPTY_CARE_PLAN;
    }
  });

  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(TEXT_SIZE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title = getPageTitle(route);
  }, [route]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(carePlan));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [carePlan]);

  useEffect(() => {
    document.documentElement.dataset.textSize = largeText ? 'large' : 'standard';
    try {
      window.localStorage.setItem(TEXT_SIZE_KEY, String(largeText));
    } catch {
      // Ignore storage errors
    }
  }, [largeText]);

  const navigate = useCallback((page: AppPage, topicId: EducationTopicId = 'understanding') => {
    const nextPath = buildPath(page, topicId);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute({page, topicId});
    window.scrollTo({top: 0, behavior: 'auto'});
  }, []);

  const savedCount = carePlan.savedConcernIds.length + carePlan.savedTopicIds.length;

  function handleToggleSaveConcern(concernId: string) {
    setCarePlan((prev) => toggleConcernInPlan(prev, concernId));
  }

  function handleToggleSaveTopic(topicId: EducationTopicId) {
    setCarePlan((prev) => toggleTopicInPlan(prev, topicId));
  }

  function handleToggleStep(stepKey: string) {
    setCarePlan((prev) => toggleActionStepInPlan(prev, stepKey));
  }

  function handleSaveReflection(concernId: string, text: string) {
    setCarePlan((prev) => setReflectionInPlan(prev, concernId, text));
  }

  function handleClearPlan() {
    setCarePlan(EMPTY_CARE_PLAN);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f5ee] text-[#263e37]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#275c4d] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPage={route.page} savedCount={savedCount} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && (
          <HeroSection
            largeText={largeText}
            savedCount={savedCount}
            onToggleLargeText={() => setLargeText((prev) => !prev)}
            onNavigate={navigate}
          />
        )}

        {route.page === 'safety' && <SafetyBanner onNavigate={navigate} />}

        {route.page === 'learn' && (
          <EducationSection
            topicId={route.topicId}
            savedTopicIds={carePlan.savedTopicIds}
            onNavigate={navigate}
            onToggleSaveTopic={handleToggleSaveTopic}
          />
        )}

        {route.page === 'concerns' && (
          <ConcernsLibrary
            carePlan={carePlan}
            onNavigate={navigate}
            onToggleSaveConcern={handleToggleSaveConcern}
            onToggleStep={handleToggleStep}
            onSaveReflection={handleSaveReflection}
          />
        )}

        {route.page === 'grounding' && <GroundingSection onNavigate={navigate} />}

        {route.page === 'care-plan' && (
          <CarePlanPage
            carePlan={carePlan}
            onNavigate={navigate}
            onRemoveConcern={handleToggleSaveConcern}
            onRemoveTopic={handleToggleSaveTopic}
            onClearAll={handleClearPlan}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
