import { Document } from '@langchain/core/documents';
import { BaseChatModel } from '@langchain/core/language_models/chat_models';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { MemoryVectorStore } from '@langchain/community/vectorstores/memory';
import * as fs from 'fs';
import { RunnablePassthrough, RunnableSequence } from '@langchain/core/runnables';
import { RAG_PROMPT } from '../prompts/templates';
import { StringOutputParser } from '@langchain/core/output_parsers';

function formatDocs(docs: Document[]): string {
    return docs.map((doc) => doc.pageContent).join('/n/n');
}

export async function getDocChain(llm: BaseChatModel, filepath: string) {
    const content = fs.readFileSync(filepath, 'utf-8');
    const documents = [new Document({ pageContent: content, metadata: {source: filepath}})];

    const splitter = new RecursiveCharacterTextSplitter({
        chunkSize: 500,
        chunkOverlap: 50
    })

    const chunks = await splitter.splitDocuments(documents);

    const embeddings = new GoogleGenerativeAIEmbeddings({
        model: 'models/embedding-001',
    });
    const vectorStore = await MemoryVectorStore.fromDocuments(chunks, embeddings);

    const retriever = vectorStore.asRetriever({ k: 3 });

    const chain = RunnableSequence.from([
        {
            context: retriever.pipe(formatDocs),
            question: new RunnablePassthrough()
        },
        RAG_PROMPT,
        llm,
        new StringOutputParser()
    ])

    return chain;
}