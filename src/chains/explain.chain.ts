import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { BaseMessage } from '@langchain/core/messages';
import { RunnablePassthrough, RunnableSequence } from '@langchain/core/runnables';
import { EXPLAIN_PROMPT } from '../prompts/templates';
import { SimpleMemory } from "../memory/session.memory";
import { StringOutputParser } from '@langchain/core/output_parsers';

export function getExplainChain(llm: BaseChatModel, memory: SimpleMemory) {
    const loadMemory = (_: unknown): { history: BaseMessage[] } => {
        return memory.loadMemeoryVariables();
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