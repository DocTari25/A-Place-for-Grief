export type EducationTopicId =
  | 'understanding'
  | 'models'
  | 'approaches'
  | 'coping'
  | 'meaning'
  | 'brain'
  | 'families'
  | 'resources';

export interface EducationListItem {
  lead?: string;
  text: string;
}

export interface EducationLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface EducationTopic {
  id: EducationTopicId;
  tabLabel: string;
  heading: string;
  paragraphs: Array<{
    lead?: string;
    text: string;
    links?: EducationLink[];
  }>;
  bullets?: Array<{
    lead?: string;
    text: string;
    link?: EducationLink;
  }>;
  note?: string;
  exampleAndTakeaway: string;
  startHere: string;
}

export type ConcernFilterGroup =
  | 'all'
  | 'emotions'
  | 'body-mind'
  | 'daily-life'
  | 'relationships'
  | 'meaning-loss'
  | 'safety';

export interface GriefConcern {
  id: string;
  category: string;
  filterGroup: Exclude<ConcernFilterGroup, 'all'>;
  title: string;
  summary: string;
  immediateCare: string;
  professionalGuidance: string;
  keywords: string;
  whatMayBeHappening: string;
  actionPlanToday: string;
  actionSteps: string[];
  reflectionPrompt: string;
  supportFocus: string;
  referralNote: string;
}

export interface GriefCategory {
  id: string;
  category: string;
  filterGroup: Exclude<ConcernFilterGroup, 'all'>;
  items: GriefConcern[];
}

export interface GroundingStep {
  number: string;
  title: string;
  description: string;
}

export interface MessageTemplate {
  id: string;
  label: string;
  message: string;
}

export interface CarePlanState {
  savedConcernIds: string[];
  savedTopicIds: EducationTopicId[];
  reflections: Record<string, string>;
  completedSteps: Record<string, boolean>;
}
