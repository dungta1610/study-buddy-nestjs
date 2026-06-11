import { Body, Controller, Post } from '@nestjs/common';
import { ChatService } from './chat.service';

class ExplainDto {
    input!: string;
}

class QuizDto {
    topic!: string;
}

class LoadDocumentDto {
    filepath!: string;
}

class AskDocumentDto {
    question!: string;
}

@Controller('chat')
export class ChatController {
    constructor(private readonly chatService: ChatService) {}

    @Post('explain')
    async explain(@Body() body: ExplainDto) {
        const result = await this.chatService.explain(body.input);
        return {response: result}
    }

    @Post('quiz')
    async quiz(@Body() body: QuizDto) {
        const result = await this.chatService.quiz(body.topic);
        return {response: result}
    }

    @Post('summary') 
    async summary() {
        const result = await this.chatService.summary();
        return { response: result };
    }

    @Post('document/load')
    async loadDocument(@Body() body: LoadDocumentDto) {
        await this.chatService.loadDocument(body.filepath);
        return { message: `File '${body.filepath}' đã được load thành công.` };
    }

    @Post('document/ask')
    async askDocument(@Body() body: AskDocumentDto) {
        const result = await this.chatService.askDocument(body.question);
        return { response: result };
    }

    @Post('clear')
    clearMemory() {
        this.chatService.clearMemory();
        return { message: 'Memory đã được xóa.' };
    }
}
