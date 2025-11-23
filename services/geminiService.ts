import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import { ItineraryRequest } from '../types';

// Initialize the API client
// CRITICAL: process.env.API_KEY is handled externally.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME_CHAT = 'gemini-2.5-flash';
const MODEL_NAME_ITINERARY = 'gemini-2.5-flash';

/**
 * Creates a new chat session with system instructions and tools (Search & Maps).
 */
export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: MODEL_NAME_CHAT,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      // Enable both Search and Maps grounding
      tools: [{ googleSearch: {} }, { googleMaps: {} }],
      temperature: 0.7,
    },
  });
};

/**
 * Generates a structured itinerary based on user preferences.
 * Uses JSON mode for structured output parsing if strictly needed, 
 * but here we will ask for Markdown to render it beautifully in the UI.
 */
export const generateItineraryPlan = async (request: ItineraryRequest): Promise<string> => {
  const prompt = `
    請為我規劃一個熊本自由行行程。
    天數：${request.days} 天
    人數/類型：${request.travelers}
    興趣偏好：${request.interests.join(', ')}

    請提供詳細的每日行程，包括：
    1. 早上、下午、晚上的景點安排。
    2. 推薦的午餐和晚餐（具體餐廳類型或名稱）。
    3. 交通建議（如何移動）。

    請使用 Markdown 格式輸出，使用標題、列表和粗體字讓閱讀更容易。
    請不要只列出清單，要像一個專業導遊一樣解說為什麼這樣安排。
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME_ITINERARY,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // We can use search here too to ensure restaurant info is real
        tools: [{ googleSearch: {} }],
      }
    });
    
    return response.text || "抱歉，無法生成行程，請稍後再試。";
  } catch (error) {
    console.error("Error generating itinerary:", error);
    return "生成行程時發生錯誤，請檢查網路連線或稍後再試。";
  }
};
