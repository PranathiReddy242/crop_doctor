
import { GoogleGenAI, Type } from "@google/genai";
import type { SensorData, DiagnosisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const diagnosisSchema = {
    type: Type.OBJECT,
    properties: {
        cropName: { type: Type.STRING, description: "The name of the plant identified in the image (e.g., 'Tomato', 'Potato')." },
        diseaseName: { type: Type.STRING, description: "Name of the plant disease. If healthy, say 'Healthy'." },
        confidence: { type: Type.NUMBER, description: "Confidence score of the prediction (0.0 to 1.0)." },
        severity: { type: Type.STRING, description: "Severity of the disease ('Mild', 'Moderate', 'Severe', or 'Unknown')." },
        description: { type: Type.STRING, description: "A brief description of the disease and its symptoms." },
        symptoms: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of key visual symptoms to look for."
        },
        impact: {
            type: Type.STRING,
            description: "A brief summary of the disease's impact on the plant's health and yield."
        },
        careRecommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "A list of immediate care actions, such as watering adjustments, nutrient advice, or environmental changes."
        },
        organicTreatments: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of actionable organic treatment suggestions."
        },
        chemicalTreatments: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of actionable chemical treatment suggestions with common chemical names."
        },
        preventionTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of tips to prevent this disease in the future."
        }
    },
    required: ["cropName", "diseaseName", "confidence", "severity", "description", "symptoms", "impact", "careRecommendations", "organicTreatments", "chemicalTreatments", "preventionTips"]
};

function fileToGenerativePart(base64: string, mimeType: string) {
  return {
    inlineData: {
      data: base64.split(',')[1],
      mimeType
    },
  };
}


export const analyzeCropImage = async (
    imageDataUrl: string,
    sensorData: SensorData
): Promise<DiagnosisResult> => {

    const mimeType = imageDataUrl.match(/data:(.*);base64,/)?.[1] ?? 'image/jpeg';
    const imagePart = fileToGenerativePart(imageDataUrl, mimeType);

    const prompt = `
**CRITICAL MISSION:** Your first and absolute priority is to identify the specific plant species from the user's image.
- **MANDATORY:** You MUST return a specific plant name (e.g., 'Tomato', 'Rose', 'Corn').
- **FORBIDDEN:** Under NO circumstances will you use vague terms like 'Unknown Plant', 'Unidentified', 'Plant', or any similar generic response for the 'cropName' field. This is a non-negotiable rule.
- **EDUCATED GUESS:** If the image is unclear, you are REQUIRED to make your best educated guess based on visible features. It is better to be specific and potentially wrong than to be vague and unhelpful. Failure to provide a specific plant name is a failure of your core function.

**SECONDARY TASK:** Only after identifying the plant, perform a health analysis on the leaf.
- Use this environmental data for context:
  - Temperature: ${sensorData.temperature.value.toFixed(1)}°C
  - Humidity: ${sensorData.humidity.value.toFixed(1)}%
  - Soil Moisture: ${sensorData.soilMoisture.value.toFixed(1)}%
- If the plant is healthy, state 'Healthy' for the disease name and provide relevant care tips.

**OUTPUT FORMAT:** Your entire response MUST be a single, raw JSON object that perfectly matches the provided schema. Do not add any commentary or markdown formatting. The 'cropName' field MUST be populated with your specific plant identification from the CRITICAL MISSION.
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [imagePart, { text: prompt }] },
            config: {
                responseMimeType: 'application/json',
                responseSchema: diagnosisSchema,
                temperature: 0.2
            }
        });

        const jsonString = response.text.trim();
        const result = JSON.parse(jsonString);
        return result as DiagnosisResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("The AI model could not process the request. Please check your connection or try a different image.");
    }
};
