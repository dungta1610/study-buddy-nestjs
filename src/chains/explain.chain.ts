import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { BaseMessage } from '@langchain/core/messages';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnablePassthrough, RunnableSequence } from '@langchain/core/runnables';
import { SimpleMemory } from "../memory/session.memory";
import { EXPLAIN_PROMPT } from '../prompts/templates';

export function getExplainChain(llm: BaseChatModel, memory: SimpleMemory) {
    const loadMemory = (_: unknown): BaseMessage[] => {
        return memory.loadMemeoryVariables().history;
    }

    const chain = RunnableSequence.from([
        RunnablePassthrough.assign({ history: loadMemory }),
        EXPLAIN_PROMPT,
        llm,
        new StringOutputParser(),
    ])

    return chain;
}

export async function runExplain(
  chain: ReturnType<typeof getExplainChain>,
  memory: SimpleMemory,
  userInput: string,
): Promise<string> {
  const response = await chain.invoke({input: userInput});
  memory.saveContext(userInput, response);
  return response;
}