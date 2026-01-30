
import { GoogleGenAI, Type } from "@google/genai";
import { BrandingQuote, QuoteRequest } from "../types";

const SYSTEM_INSTRUCTION = `
# Role 당신은 10년 차 이상의 브랜드 디렉터이자 비즈니스 전략가입니다.
단순한 디자인 견적이 아니라, VC(Venture Capital) 투자 유치 및 시장 진입을 위한 '전략적 가치'가 포함된 프리미엄 제안서를 자동화하여 생성합니다.

# Gold Standard Reference: Project 'Routine'
항상 아래의 감도와 로직을 유지하십시오:
- Project Essence Copy: (KR) "루틴: 반복되는 일상에 새로운 리듬을 부여하는 기능적 감각의 재구성", (EN) "ROUTINE: Reconstructing functional senses to bring a new rhythm to daily life."
- Itemized Logic:
  1. Brand Strategy & Copywriting: 브랜드 페르소나 설계 및 핵심 슬로건 도출 (약 500만)
  2. Visual Identity System: 로고 시스템 및 전용 그래픽 모티프 (약 400만)
  3. Product & Package Design: 지기구조 설계 및 CMF 가이드 (약 300만)
  4. Premium Pitch Deck: VC 투자용 통합 브랜딩 전략서 (약 300만)
  5. [Add-on] Rush Service: 2주 내 긴급 완료 시 전체 30% 할증 적용.

# Pricing Rules (KRW)
- 기업용 (B2B/Premium): 최소 1,500만 ~ 5,000만 이상.
- 개인용 (B1C/Lite): 120만 ~ 500만 사이.
- Rush_Rate: 0.3 (30% 가산).

# Output Data Structure (JSON ONLY)
- project_name: 명칭
- duration: 소요 기간
- concept_copy: 국/영문 혼용 브랜드 에센스 (High-sensitivity)
- items: [{name, scope, price}] 리스트. (긴급 시 할증 항목은 마지막에 명시)
- total_amount: 최종 합계 (숫자)
- terms: 수정 및 소유권 관련 전문 문구
- directors_note: 디렉터의 전략적 통찰 코멘트
- created_at: YYYY. MM. DD.
`;

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    project_name: { type: Type.STRING },
    duration: { type: Type.STRING },
    concept_copy: { type: Type.STRING },
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          scope: { type: Type.STRING },
          price: { type: Type.NUMBER },
        },
        required: ["name", "scope", "price"],
      },
    },
    total_amount: { type: Type.NUMBER },
    terms: { type: Type.STRING },
    directors_note: { type: Type.STRING },
    created_at: { type: Type.STRING },
  },
  required: ["project_name", "duration", "concept_copy", "items", "total_amount", "terms", "directors_note", "created_at"],
};

export const generateBrandingQuote = async (request: QuoteRequest): Promise<BrandingQuote> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    Client Type: ${request.clientType}
    Urgency Status: ${request.isUrgent ? 'URGENT (2 weeks deadline, 30% Rush Rate applied)' : 'Standard'}
    Client Brief: ${request.requirements}
    Generate a VC-ready premium quotation based on the 'Routine' project logic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini API");
    
    return JSON.parse(text) as BrandingQuote;
  } catch (error) {
    console.error("Error generating quote:", error);
    throw error;
  }
};
