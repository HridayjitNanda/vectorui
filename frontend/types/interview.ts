export type QuestionType =
  | 'choice'
  | 'multi'
  | 'text'
  | 'budget'
  | 'date'
  | 'location'
  | 'dropdown'
  | 'tags'
  | 'toggle'
  | 'yesno';

export type InterviewPhase = 'details' | 'operations' | 'marketing' | 'goals';

export type BusinessCategory =
  | 'fashion'
  | 'food'
  | 'fitness'
  | 'tech'
  | 'beauty'
  | 'education'
  | 'retail'
  | 'service'
  | 'realestate'
  | 'generic';

export interface QuestionOption {
  value: string;
  label: string;
  emoji?: string;
  description?: string;
}

export interface SliderMark {
  value: number;
  label: string;
}

export interface SliderConfig {
  min: number;
  max: number;
  step: number;
  unit: string;
  marks: SliderMark[];
  format: (value: number) => string;
}

export type AnswerValue = string | string[] | number | boolean | null;
export type AnswerMap = Record<string, AnswerValue>;

export interface Question {
  id: string;
  phase: InterviewPhase;
  text: string;
  subtext?: string;
  type: QuestionType;
  options?: QuestionOption[];
  sliderConfig?: SliderConfig;
  condition?: (answers: AnswerMap) => boolean;
  required?: boolean;
  placeholder?: string;
  maxSelections?: number;
}

export type InterviewFlowPhase =
  | 'search'
  | 'loading'
  | 'interview'
  | 'analyzing'
  | 'complete';

export interface InterviewState {
  businessType: string;
  businessCategory: BusinessCategory | null;
  currentQuestionIndex: number;
  answers: AnswerMap;
  flowPhase: InterviewFlowPhase;
  questions: Question[];
  direction: 'forward' | 'backward';
}
