import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { getExplainChain, runExplain } from '../../chains/explain.chain';
import { getQuizChain, runQuiz } from '../../chains/quiz.chain';
import { getSummaryChain, runSummary } from '../../chains/summary.chain';
import { SimpleMemory } from '../../memory/session.memory';
import { formatQuizOutput } from '../../parsers/quiz.parsers';
import { getDocChain } from '../../rag/doc.chain';

@Injectable()
export class ChatService {
  private llm: ChatGoogleGenerativeAI;
  private memory: SimpleMemory;
  private docChain: Awaited<ReturnType<typeof getDocChain>> | null = null;

  constructor(private configService: ConfigService) {
    this.llm = new ChatGoogleGenerativeAI({
      model: 'gemini-2.5-flash',
      temperature: 0,
      apiKey: this.configService.get<string>('GOOGLE_API_KEY'),
    });
    this.memory = new SimpleMemory(10);
  }

  async explain(input: string): Promise<string> {
    const chain = getExplainChain(this.llm, this.memory);
    return runExplain(chain, this.memory, input);
  }

  async quiz(topic: string): Promise<string> {
    const chain = getQuizChain(this.llm);
    const result = await runQuiz(chain, topic);
    return formatQuizOutput(result);
  }

  async summary(): Promise<string> {
    const chain = getSummaryChain(this.llm);
    const historyText = this.memory.getHistoryAsText();
    return runSummary(chain, historyText);
  }

  async loadDocument(filepath: string): Promise<void> {
    this.docChain = await getDocChain(this.llm, filepath);
  }

  async askDocument(question: string): Promise<string> {
    if (!this.docChain) {
      return 'Chưa có tài liệu nào được load. Hãy gọi /document/load trước.';
    }
    return this.docChain.invoke(question);
  }

  clearMemory(): void {
    this.memory.clear();
  }
}