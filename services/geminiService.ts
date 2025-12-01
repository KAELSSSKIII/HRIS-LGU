import { GoogleGenAI } from "@google/genai";

export const GeminiService = {
  /**
   * Generates a job description based on a title and some keywords.
   */
  generateJobDescription: async (position: string, department: string, requirements: string): Promise<string> => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

      const prompt = `
        Create a professional Job Description for a Local Government Unit (LGU) position.
        Position: ${position}
        Department: ${department}
        Key Requirements/Notes: ${requirements}
        
        Format the output with sections: Job Summary, Key Responsibilities, and Qualifications.
        Keep it formal and compliant with Philippine Civil Service standards if applicable.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "No content generated.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Error generating content. Please try again later.";
    }
  },

  /**
   * Analyzes an employee's performance data and suggests a summary.
   */
  analyzePerformance: async (employeeName: string, metrics: string): Promise<string> => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `
        Act as an HR Performance Analyst. Summarize the performance of ${employeeName} based on these raw notes:
        "${metrics}"
        
        Provide a balanced review highlighting strengths and areas for improvement in a professional tone.
      `;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      return response.text || "No analysis generated.";
    } catch (error) {
      console.error(error);
      return "Error analyzing performance.";
    }
  }
};