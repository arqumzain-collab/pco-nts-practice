export type Question = {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctAnswer: 0 | 1 | 2 | 3;
  explanation: string;
  subject: string;
};

export type TestDefinition = {
  id: number;
  title: string;
  durationMinutes: number;
  typingDurationMinutes: number;
  questionCount: number;
  questionIds: number[];
};

export type PublicQuestion = {
  id: number;
  question: string;
  options: [string, string, string, string];
  subject: string;
  order: number;
};

export type TestResult = {
  id: string;
  test_id: number;
  mcq_score: number;
  typing_wpm: number;
  typing_score: number;
  total_score: number;
  correct_count: number;
  wrong_count: number;
  mcq_time_taken_seconds: number;
  typing_time_taken_seconds: number;
  time_taken_seconds: number;
  passed: boolean;
  created_at: string;
};

export type TypingParagraph = {
  id: number;
  title: string;
  body: string;
};

export type ReviewedQuestion = Question & {
  order: number;
  userAnswer: 0 | 1 | 2 | 3 | null;
  isCorrect: boolean;
};
