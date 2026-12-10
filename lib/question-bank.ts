import "server-only";
import { questions } from "@/lib/questions";
import { testsById } from "@/lib/test-definitions";

export const questionsById = new Map(
  questions.map((question) => [question.id, question]),
);

export function getStaticQuestion(testId: number, order: number) {
  const test = testsById.get(testId);
  const questionId = test?.questionIds[order - 1];
  const question = questionId ? questionsById.get(questionId) : undefined;
  return test && question
    ? { test, question, order }
    : null;
}
