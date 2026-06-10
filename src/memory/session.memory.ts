import {HumanMessage, AIMessage, BaseMessage} from '@langchain/core/messages'

export class SimpleMemory {
    private messages: BaseMessage[] = [];
    private readonly k: number;

    constructor(k: number = 10) {
        this.k = k;
    }

    loadMemeoryVariables(): {history: BaseMessage[]} {
        return {history: this.messages.slice(-(this.k * 2))};
    }

    saveContext(input: string, output: string): void {
        this.messages.push(new HumanMessage(input));
        this.messages.push(new HumanMessage(output));
    }

    getMessage(): BaseMessage[] {
        return this.messages;
    }

    getHistoryAsText(): string {
        if (this.messages.length === 0) return 'Chưa có hội thoại nào.';

        return this.messages
        .map((msg) => {
            const role = msg instanceof HumanMessage ? 'User' : 'Assistant';
            return `${role}: ${msg.content}`;
        })
        .join('\n');
    }

    clear(): void {
        this.messages = [];
    }
}