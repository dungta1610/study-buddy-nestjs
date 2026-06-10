import {z} from 'zod';

export const QuizQuestionSchema = z.object({
    question: z.string().describe('Câu hỏi trắc nghiệm'),
    options: z
        .array(z.string())
        .length(4)
        .describe('Danh sách 4 lựa chọn, mỗi cái bắt đầu bằng A/B/C/D'),
    answer: z.string().describe("Đáp án đúng, ví dụ 'A'"),
})

export const QuizOutputSchema = z.object({
    questions: z
    .array(QuizQuestionSchema)
    .length(3)
    .describe('Danh sách 3 câu hỏi trắc nghiệm'),
})

export type QuizOutput = z.infer<typeof QuizOutputSchema>;
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export function parseQuizOutput(raw: string): QuizOutput {
  const cleaned = raw
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim();

  const parsed = JSON.parse(cleaned);
  return QuizOutputSchema.parse(parsed);
}

export function formatQuizOutput(quiz: QuizOutput): string {
  const lines: string[] = ['\n=== QUIZ ==='];

  quiz.questions.forEach((q, i) => {
    lines.push(`\nCâu ${i + 1}: ${q.question}`);
    q.options.forEach((opt) => lines.push(`  ${opt}`));
    lines.push(`  → Đáp án: ${q.answer}`);
  });

  lines.push('============');
  return lines.join('\n');
}