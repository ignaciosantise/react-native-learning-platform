export interface Resource {
  id: string;
  title: string;
  url: string;
  type: 'docs' | 'article' | 'video' | 'repo' | 'book' | 'tool';
}

export interface StudyQuestion {
  id: string;
  question: string;
  hint?: string;
}

export interface Subsection {
  id: string;
  title: string;
  description: string;
  resources: Resource[];
  studyQuestions: StudyQuestion[];
  outcomes: string[];
}

export interface Section {
  id: string;
  number: number;
  title: string;
  icon: string;
  description: string;
  category: SectionCategory;
  subsections: Subsection[];
}

export type SectionCategory =
  | 'native-development'
  | 'react-native-core'
  | 'advanced-modules'
  | 'learning-strategy'
  | 'weekly-plan'
  | 'project'
  | 'meta';

export interface DailyObjective {
  id: string;
  description: string;
  estimatedMinutes: number;
  relatedSectionId?: string;
}

export interface Day {
  id: string;
  dayNumber: number;
  label: string;
  objectives: DailyObjective[];
}

export interface Week {
  id: string;
  weekNumber: number;
  title: string;
  theme: string;
  days: Day[];
}

export interface Deliverable {
  id: string;
  title: string;
  description: string;
  type: 'code' | 'document' | 'demo' | 'review';
}

export interface TwoWeekBlock {
  id: string;
  blockNumber: number;
  title: string;
  weeks: [Week, Week];
  deliverables: Deliverable[];
}

export interface ProgressState {
  completedItems: string[];
  lastVisitedSectionId: string | null;
  lastUpdated: string;
}

export const categoryMeta: Record<SectionCategory, { label: string; color: string }> = {
  'native-development': { label: 'Native Dev', color: 'purple' },
  'react-native-core': { label: 'RN Core', color: 'blue' },
  'advanced-modules': { label: 'Advanced', color: 'cyan' },
  'learning-strategy': { label: 'Strategy', color: 'amber' },
  'weekly-plan': { label: 'Plan', color: 'green' },
  project: { label: 'Project', color: 'rose' },
  meta: { label: 'Meta', color: 'slate' },
};
