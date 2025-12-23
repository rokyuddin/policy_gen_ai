
import { GoogleGenAI } from "@google/genai";
import { PolicyData } from "../types";

export class GeminiService {
  // Logic updated to instantiate GoogleGenAI right before the API call for compliance with key selection guidelines.
  async generatePrivacyPolicy(data: PolicyData): Promise<string> {
    const prompt = `
      You are a world-class legal technology assistant specializing in international privacy laws.
      Generate a comprehensive, professional, and legally structured Privacy Policy for the following business:

      Business Name: ${data.businessName}
      Website/App: ${data.websiteUrl}
      Business Type: ${data.businessType}
      Primary Jurisdiction: ${data.country}
      Target Regions: ${data.targetRegions.join(', ')}
      
      Collected Data: ${data.dataCollected.join(', ')}
      Third-Party Services Used: ${data.thirdPartyServices.join(', ')}
      Data Retention: ${data.dataRetentionPeriod}
      Contact Email: ${data.contactEmail}
      Includes Cookies: ${data.hasCookies ? 'Yes' : 'No'}
      Includes Payments: ${data.hasPayments ? 'Yes' : 'No'}

      REQUIREMENTS:
      1. Structure the document with clear headings (e.g., 1. Introduction, 2. Information We Collect, 3. How We Use Your Information, etc.).
      2. Include specific sections for relevant regulations like ${data.targetRegions.includes('EU') ? 'GDPR' : 'Privacy Rights'}.
      3. Use professional legal tone but maintain clarity.
      4. Ensure sections for Data Security, User Rights, and Contact Information are present.
      5. Do NOT include any placeholders like [INSERT DATE]; use today's date or leave a logical gap for the user to fill.
      6. Return the output in well-formatted Markdown.
      7. Add a prominent legal disclaimer at the beginning stating that this is an AI-generated document and should be reviewed by legal counsel.
    `;

    try {
      // Create a new instance right before the call to ensure it uses the up-to-date API key from process.env.API_KEY
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          temperature: 0.7,
        }
      });

      // Accessing .text as a property as per latest SDK guidelines
      return response.text || "Failed to generate policy content.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw new Error("Failed to generate policy. Please try again later.");
    }
  }
}
