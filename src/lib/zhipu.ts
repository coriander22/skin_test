
import { SignJWT } from 'jose';

const API_KEY = import.meta.env.VITE_ZHIPU_API_KEY;

export interface SkinAnalysisResult {
  isSkin: boolean;
  reason?: string;
  skinType?: string;
  summary?: string;
  metrics?: {
    dryness: number;
    redness: number;
    sensitivity: number;
    hydration: number;
  };
  suggestions?: string[];
  warnings?: string[];
}

const generateToken = async (apiKey: string): Promise<string> => {
  const [id, secret] = apiKey.split('.');
  if (!id || !secret) {
    throw new Error('Invalid API Key format');
  }

  const secretKey = new TextEncoder().encode(secret);

  return await new SignJWT({
    api_key: id,
    timestamp: Date.now(),
  })
    .setProtectedHeader({ alg: 'HS256', sign_type: 'SIGN' })
    .setExpirationTime('1h')
    .sign(secretKey);
};

export const analyzeSkinImage = async (base64Image: string): Promise<SkinAnalysisResult> => {
  if (!API_KEY) {
    throw new Error("API Key is missing");
  }

  // Generate JWT Token
  const token = await generateToken(API_KEY);

  const prompt = `
  你是一位拥有20年临床经验的资深皮肤科专家。请仔细检查这张皮肤特写照片，并提供一份专业、温和且易于理解的诊断报告。

  第一步：图像质量与内容检测
  请首先确认这是否是一张清晰、对焦准确且光线充足的人类面部或局部皮肤特写照片。
  - 如果照片模糊、光线过暗、非人类皮肤（如物体、风景）、或者并非特写（如全身照），请返回 JSON: {"isSkin": false, "reason": "照片不够清晰或不是皮肤特写，请在光线充足处重新拍摄面部特写。"}

  第二步：深度皮肤分析（仅当确认为有效皮肤照片时）
  请基于图像细节，分析以下维度，并以严格的 JSON 格式返回：

  1. skinType (皮肤类型): 从"干性皮肤"、"油性皮肤"、"混合性皮肤"、"中性皮肤"中选择最符合的一项。
  2. summary (整体评价): 请用专业但亲切的口吻撰写一段约200字的分析摘要。
     - 描述皮肤的整体质感（如细腻、粗糙、暗沉）。
     - 指出明显的特征（如T区油光、两颊泛红、毛孔状态、细纹等）。
     - 避免使用过于惊悚或焦虑的词汇，保持客观建议的语气。
  3. metrics (关键指标评分): 请根据观察到的状况打分（0-100分）：
     - dryness (干燥度): 分数越高表示越干燥（参考：脱皮、紧绷感）。
     - redness (泛红/敏感度): 分数越高表示泛红或炎症越明显。
     - sensitivity (敏感风险): 分数越高表示皮肤屏障越脆弱。
     - hydration (水润度): 分数越高表示皮肤含水量越好。
  4. suggestions (护肤建议): 提供3-4条具体的护肤建议。
     - 涵盖清洁、保湿、防晒或特定功能性护肤品的使用建议。
     - 针对发现的问题（如黑头、痘痘）给出针对性对策。
  5. warnings (风险提示): 列出1-2条需要注意的生活习惯或潜在风险。
     - 例如：作息、饮食、避免过度清洁等。

  输出格式要求：
  - 必须是严格的 JSON 格式。
  - 不要包含 markdown 标记（如 \`\`\`json）。
  - JSON 结构示例：
  {
    "isSkin": true,
    "skinType": "混合性皮肤",
    "summary": "您的皮肤整体状态良好，T区有轻微出油...",
    "metrics": {
      "dryness": 30,
      "redness": 15,
      "sensitivity": 20,
      "hydration": 65
    },
    "suggestions": ["建议使用氨基酸洁面...", "早晚注意分区护理..."],
    "warnings": ["避免频繁使用去角质产品...", "注意防晒，减少紫外线损伤"]
  }
  `;

  try {
    const response = await fetch("/api/zhipu/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        model: "glm-4v", // Switch to stable version
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt
              },
              {
                type: "image_url",
                image_url: {
                  url: base64Image
                }
              }
            ]
          }
        ],
        temperature: 0.1,
        top_p: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("API Error:", response.status, errorData);
      throw new Error(`API request failed: ${response.status} ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log("Raw AI Response:", data); // Debug log

    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error("Invalid API response structure");
    }

    const content = data.choices[0].message.content;
    console.log("AI Content:", content);

    // Clean up markdown code blocks if present
    // Enhanced regex to handle various markdown code block formats
    let jsonStr = content
      .replace(/^```json\s*/, "") // Remove starting ```json
      .replace(/^```\s*/, "")     // Remove starting ```
      .replace(/\s*```$/, "")     // Remove ending ```
      .trim();
    
    // Find the first '{' and last '}'
    const firstBrace = jsonStr.indexOf('{');
    const lastBrace = jsonStr.lastIndexOf('}');
    
    if (firstBrace !== -1 && lastBrace !== -1) {
      jsonStr = jsonStr.substring(firstBrace, lastBrace + 1);
    } else {
        console.error("No JSON object found in response");
        throw new Error("AI response does not contain valid JSON");
    }

    try {
      return JSON.parse(jsonStr);
    } catch (e) {
      console.error("JSON Parse Error:", e, content);
      throw new Error("Failed to parse AI response JSON");
    }
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};
