import { BaseChatModel } from "@langchain/core/language_models/chat_models";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";
import { parseQuizOutput, QuizOutput } from "../parsers/quiz.parsers";
import { QUIZ_PROMPT } from "../prompts/templates";

export function getQuizChain(llm: BaseChatModel) {
    const chain = RunnableSequence.from([
        QUIZ_PROMPT,
        llm,
        new StringOutputParser(),
    ])

    return chain;
}

export async function runQuiz(
    chain: ReturnType<typeof getQuizChain>,
    topic: string,
): Promise <QuizOutput> {
    const raw = await chain.invoke({topic});
    return parseQuizOutput(raw);
}