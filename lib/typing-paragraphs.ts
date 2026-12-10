import "server-only";
import typingData from "@/data/typing-paragraphs.json";
import type { TypingParagraph } from "@/lib/types";

export const typingParagraphs = typingData as TypingParagraph[];

export function getTypingParagraph(testId: number) {
  const paragraph = typingParagraphs.find((item) => item.id === testId);
  return paragraph ?? null;
}
