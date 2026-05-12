export type QuestionType = 'single' | 'multi';

export type QuizOption = {
  label: string;
  value: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  description?: string;
  type: QuestionType;
  options: QuizOption[];
  maxSelections?: number;
};

export type Answers = {
  trainingType: string;
  trainingContext: string;
  primaryGoal: string;
  fatLossGap?: string;
  performanceGap?: string;
  barriers: string[];
  supportNeeds: string[];
  skillPriorities: string[];
};

export type ResultType = 'fat_loss' | 'performance' | 'muscle';

export type LeadSubmission = {
  fullName: string;
  email: string;
  phone: string;
  answers: Answers;
  resultType: ResultType;
  createdAt: string;
};
