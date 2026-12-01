import {EDUCATION_TOPICS} from '../data/educationTopics';
import type {EducationTopicId} from '../types/grief';

export type AppPage = 'home' | 'learn' | 'concerns' | 'grounding' | 'safety' | 'care-plan';

export interface AppRoute {
  page: AppPage;
  topicId: EducationTopicId;
}

const VALID_TOPIC_IDS = new Set<string>(EDUCATION_TOPICS.map((t) => t.id));

export function isEducationTopicId(value: string): value is EducationTopicId {
  return VALID_TOPIC_IDS.has(value);
}

export function parseRoute(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';

  if (normalized === '/' || normalized === '/home') {
    return {page: 'home', topicId: 'understanding'};
  }
  if (normalized === '/learn') {
    return {page: 'learn', topicId: 'understanding'};
  }
  if (normalized.startsWith('/learn/')) {
    const slug = normalized.slice('/learn/'.length);
    return {
      page: 'learn',
      topicId: isEducationTopicId(slug) ? slug : 'understanding',
    };
  }
  if (normalized === '/concerns') {
    return {page: 'concerns', topicId: 'understanding'};
  }
  if (normalized === '/grounding') {
    return {page: 'grounding', topicId: 'understanding'};
  }
  if (normalized === '/safety') {
    return {page: 'safety', topicId: 'understanding'};
  }
  if (normalized === '/care-plan') {
    return {page: 'care-plan', topicId: 'understanding'};
  }

  return {page: 'home', topicId: 'understanding'};
}

export function buildPath(page: AppPage, topicId: EducationTopicId = 'understanding'): string {
  switch (page) {
    case 'home':
      return '/';
    case 'learn':
      return `/learn/${topicId}`;
    case 'concerns':
      return '/concerns';
    case 'grounding':
      return '/grounding';
    case 'safety':
      return '/safety';
    case 'care-plan':
      return '/care-plan';
  }
}

export function getPageTitle(route: AppRoute): string {
  const base = 'A Place for Grief';
  switch (route.page) {
    case 'home':
      return `${base} — A guide to loss and support`;
    case 'learn': {
      const topic = EDUCATION_TOPICS.find((t) => t.id === route.topicId);
      return topic ? `${topic.tabLabel} — ${base}` : `Learn about grief — ${base}`;
    }
    case 'concerns':
      return `Explore concerns — ${base}`;
    case 'grounding':
      return `A moment to pause — ${base}`;
    case 'safety':
      return `Immediate safety support — ${base}`;
    case 'care-plan':
      return `My Care Plan for Today — ${base}`;
  }
}
