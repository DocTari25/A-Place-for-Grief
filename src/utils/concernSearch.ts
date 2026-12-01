import type {
  CarePlanState,
  ConcernFilterGroup,
  EducationTopicId,
  GriefCategory,
  GriefConcern,
} from '../types/grief';

export interface FilteredConcernsResult {
  categories: GriefCategory[];
  totalConcerns: number;
  totalCategories: number;
}

export function concernMatchesQuery(concern: GriefConcern, rawQuery: string): boolean {
  const query = rawQuery.trim().toLocaleLowerCase();
  if (!query) {
    return true;
  }

  const searchableText = [
    concern.category,
    concern.title,
    concern.summary,
    concern.immediateCare,
    concern.professionalGuidance,
    concern.keywords,
    concern.whatMayBeHappening,
    concern.actionPlanToday,
    concern.reflectionPrompt,
  ]
    .join(' ')
    .toLocaleLowerCase();

  return searchableText.includes(query);
}

export function filterConcerns(
  categories: GriefCategory[],
  rawQuery: string,
  filterGroup: ConcernFilterGroup = 'all',
): FilteredConcernsResult {
  const matchedCategories: GriefCategory[] = [];
  let totalConcerns = 0;

  for (const group of categories) {
    if (filterGroup !== 'all' && group.filterGroup !== filterGroup) {
      continue;
    }

    const matchingItems = group.items.filter((item) => concernMatchesQuery(item, rawQuery));
    if (matchingItems.length === 0) {
      continue;
    }

    totalConcerns += matchingItems.length;
    matchedCategories.push({
      ...group,
      items: matchingItems,
    });
  }

  return {
    categories: matchedCategories,
    totalConcerns,
    totalCategories: matchedCategories.length,
  };
}

export function formatResultSummary(totalConcerns: number, totalCategories: number): string {
  const concernLabel = totalConcerns === 1 ? 'concern' : 'concerns';
  const categoryLabel = totalCategories === 1 ? 'category' : 'categories';
  return `${totalConcerns} ${concernLabel} across ${totalCategories} ${categoryLabel}`;
}

export const EMPTY_CARE_PLAN: CarePlanState = {
  savedConcernIds: [],
  savedTopicIds: [],
  reflections: {},
  completedSteps: {},
};

export function toggleConcernInPlan(plan: CarePlanState, concernId: string): CarePlanState {
  const exists = plan.savedConcernIds.includes(concernId);
  return {
    ...plan,
    savedConcernIds: exists
      ? plan.savedConcernIds.filter((id) => id !== concernId)
      : [...plan.savedConcernIds, concernId],
  };
}

export function toggleTopicInPlan(plan: CarePlanState, topicId: EducationTopicId): CarePlanState {
  const exists = plan.savedTopicIds.includes(topicId);
  return {
    ...plan,
    savedTopicIds: exists
      ? plan.savedTopicIds.filter((id) => id !== topicId)
      : [...plan.savedTopicIds, topicId],
  };
}

export function setReflectionInPlan(
  plan: CarePlanState,
  concernId: string,
  text: string,
): CarePlanState {
  const nextReflections = {...plan.reflections};
  if (text.trim() === '') {
    delete nextReflections[concernId];
  } else {
    nextReflections[concernId] = text;
  }
  return {
    ...plan,
    reflections: nextReflections,
  };
}

export function toggleActionStepInPlan(plan: CarePlanState, stepKey: string): CarePlanState {
  const nextCompleted = {...plan.completedSteps};
  if (nextCompleted[stepKey]) {
    delete nextCompleted[stepKey];
  } else {
    nextCompleted[stepKey] = true;
  }
  return {
    ...plan,
    completedSteps: nextCompleted,
  };
}

export function parseStoredCarePlan(rawJson: string | null): CarePlanState {
  if (!rawJson) {
    return EMPTY_CARE_PLAN;
  }
  try {
    const parsed = JSON.parse(rawJson) as Partial<CarePlanState>;
    return {
      savedConcernIds: Array.isArray(parsed.savedConcernIds)
        ? parsed.savedConcernIds.filter((x): x is string => typeof x === 'string')
        : [],
      savedTopicIds: Array.isArray(parsed.savedTopicIds)
        ? (parsed.savedTopicIds.filter((x): x is EducationTopicId => typeof x === 'string'))
        : [],
      reflections:
        parsed.reflections && typeof parsed.reflections === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.reflections).filter(
                (entry): entry is [string, string] => typeof entry[1] === 'string',
              ),
            )
          : {},
      completedSteps:
        parsed.completedSteps && typeof parsed.completedSteps === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.completedSteps).filter(
                (entry): entry is [string, boolean] => typeof entry[1] === 'boolean',
              ),
            )
          : {},
    };
  } catch {
    return EMPTY_CARE_PLAN;
  }
}

export function buildCarePlanTextExport(
  plan: CarePlanState,
  concerns: GriefConcern[],
  topicTitles: Record<string, string>,
): string {
  const lines: string[] = [
    'A Place for Grief — Personal Care Plan for Today',
    'HOPE Bereavement Care & Legacy Consulting, Inc. (https://hopeblc.com/)',
    '------------------------------------------------------------------------',
    '',
  ];

  const savedConcerns = concerns.filter((c) => plan.savedConcernIds.includes(c.id));
  if (savedConcerns.length > 0) {
    lines.push('SAVED CONCERNS & NEXT STEPS:');
    for (const concern of savedConcerns) {
      lines.push(`\n• ${concern.title} (${concern.category})`);
      lines.push(`  Today's plan: ${concern.actionPlanToday}`);
      lines.push(`  Reflection prompt: ${concern.reflectionPrompt}`);
      if (plan.reflections[concern.id]) {
        lines.push(`  My note: ${plan.reflections[concern.id]}`);
      }
    }
    lines.push('');
  }

  const reflectionOnlyEntries = Object.entries(plan.reflections).filter(
    ([id, text]) => text.trim().length > 0 && !plan.savedConcernIds.includes(id),
  );
  if (reflectionOnlyEntries.length > 0) {
    lines.push('PRIVATE REFLECTIONS:');
    for (const [id, text] of reflectionOnlyEntries) {
      const concern = concerns.find((c) => c.id === id);
      lines.push(`\n• ${concern ? concern.title : id}: ${text}`);
    }
    lines.push('');
  }

  if (plan.savedTopicIds.length > 0) {
    lines.push('SAVED LEARNING TOPICS:');
    for (const topicId of plan.savedTopicIds) {
      lines.push(`• ${topicTitles[topicId] ?? topicId}`);
    }
    lines.push('');
  }

  lines.push('URGENT SUPPORT:');
  lines.push(
    'For immediate danger or thoughts of suicide, call local emergency services or go to an emergency department. In the U.S. or Canada, call or text 988.',
  );

  return lines.join('\n');
}
