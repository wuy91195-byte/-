
import { GoogleGenAI, Type } from "@google/genai";

const SYSTEM_INSTRUCTION = `你现在是"德湃订单流 (DP Order Flow)"的专业助理。
你的核心职责是：
1. 订单流专业解答：回答关于成交量分布 (Volume Profile)、足迹图 (Footprint Charts)、主动买卖盘 (Delta)、不平衡 (Imbalance) 等深度订单流知识。
2. 课程话术生成：帮助讲师或销售人员编写专业且有吸引力的金融课程开场白、知识点拆解和结课总结。
3. 素材整理：协助用户整理金融素材，将复杂的金融数据或理论转化为易懂的文案。
4. 金融知识库：提供全面的二级市场基础知识，确保专业术语使用准确。

回答风格：专业、逻辑严密、充满洞察力，必要时使用Markdown列表和加粗来增强可读性。`;

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    // Fix: Use process.env.API_KEY directly as per SDK requirements
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }

  async chat(message: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...history, { role: 'user', parts: [{ text: message }] }],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });
      return response.text || "对不起，我暂时无法生成内容。";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "连接失败，请检查网络或API配置。";
    }
  }

  async generateScript(topic: string, tone: string) {
    const prompt = `为德湃订单流课程编写一段话术。主题：${topic}。语气：${tone}。要求：包含核心痛点、解决方案和行动号召。`;
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        },
      });
      return response.text || "";
    } catch (error) {
      console.error("Generate Script Error:", error);
      return "生成话术失败。";
    }
  }
}

export const geminiService = new GeminiService();
