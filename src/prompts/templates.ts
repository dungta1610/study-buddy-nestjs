import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from '@langchain/core/prompts';

export const EXPLAIN_PROMPT = ChatPromptTemplate.fromMessages([
  [
    'system',
    'Bạn là gia sư thân thiện, chuyên giải thích các khái niệm kỹ thuật ' +
      'và lập trình một cách dễ hiểu. Hãy dùng ví dụ thực tế, ngắn gọn, ' +
      'và khuyến khích người học đặt thêm câu hỏi.',
  ],
  new MessagesPlaceholder('history'),
  ['human', '{input}'],
]);

export const QUIZ_PROMPT = ChatPromptTemplate.fromMessages([
  [
    'system',
    'Bạn là người tạo đề thi chuyên nghiệp. ' +
      'Hãy tạo đúng 3 câu hỏi trắc nghiệm về chủ đề được yêu cầu. ' +
      'Trả về JSON hợp lệ theo đúng schema, không thêm text nào khác ngoài JSON.',
  ],
  [
    'human',
    'Tạo 3 câu hỏi trắc nghiệm về chủ đề: {topic}\n\n' +
      'Schema JSON cần trả về:\n' +
      '{{"questions": [{{"question": "...", "options": ["A. ...", "B. ...", "C. ...", "D. ..."], "answer": "A"}}]}}',
  ],
]);

export const SUMMARY_PROMPT = ChatPromptTemplate.fromMessages([
  [
    'system',
    'Bạn là trợ lý tóm tắt học tập. Dựa trên lịch sử hội thoại, ' +
      'hãy tổng hợp những kiến thức user đã học trong session này ' +
      "thành dạng bullet points rõ ràng, bắt đầu bằng 'Hôm nay bạn đã học về:'.",
  ],
  ['human', 'Lịch sử hội thoại:\n{history_text}'],
]);

export const RAG_PROMPT = ChatPromptTemplate.fromMessages([
  [
    'system',
    'Bạn là trợ lý tra cứu tài liệu. Chỉ trả lời dựa trên đoạn văn bản ' +
      'được cung cấp trong context. Nếu không tìm thấy thông tin, ' +
      "hãy nói 'Tài liệu không có thông tin về vấn đề này.'",
  ],
  ['human', 'Context từ tài liệu:\n{context}\n\nCâu hỏi: {question}'],
]);