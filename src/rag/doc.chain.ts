import { MemoryVectorStore } from '@langchain/classic/vectorstores/memory';
import { Document } from '@langchain/core/documents';
import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { StringOutputParser } from '@langchain/core/output_parsers';
import { RunnableLambda, RunnablePassthrough, RunnableSequence } from '@langchain/core/runnables';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import * as fs from 'fs';
import { RAG_PROMPT } from '../prompts/templates';

function formatDocs(docs: Document[]): string {
  return docs.map((doc) => doc.pageContent).join('\n\n'); 
}

export async function getDocChain(llm: BaseChatModel, filepath: string) {
  const content = fs.readFileSync(filepath, 'utf-8');
  const documents = [
    new Document({ pageContent: content, metadata: { source: filepath } }),
  ];

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 50,
  });

  const chunks = await splitter.splitDocuments(documents);

  const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GOOGLE_API_KEY,
    model: 'gemini-embedding-001',
  });

  const vectorStore = await MemoryVectorStore.fromDocuments(chunks, embeddings);
  const retriever = vectorStore.asRetriever({k: 3});

  const chain = RunnableSequence.from([
    {
      context: retriever.pipe(new RunnableLambda({func: formatDocs})), 
      question: new RunnablePassthrough(),
    },
    RAG_PROMPT,
    llm,
    new StringOutputParser(),
  ]);

  return chain;
}