import { BaseChatModel } from "@langchain/core/language_models/chat_models";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableSequence } from "@langchain/core/runnables";
import { SUMMARY_PROMPT } from "../prompts/templates";

export function getSummaryChain(llm: BaseChatModel) {
    const chain = RunnableSequence.from([
        SUMMARY_PROMPT,
        llm,
        new StringOutputParser()
    ])

    return chain;
}

export async function runSummary(
    chain: ReturnType<typeof getSummaryChain>,
    historyText: string
): Promise<string>{
    return chain.invoke({history_text: historyText})
}