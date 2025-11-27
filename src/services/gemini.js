import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API
// In production, this should be proxied through a backend to hide the key
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("Gemini API Key is missing! Please check your .env file.");
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-pro" });

export const geminiService = {
    /**
     * Refine a transcript to correct names and punctuation
     * @param {string} text - The raw transcript text
     * @returns {Promise<string>} - The refined text
     */
    async refineTranscript(text) {
        try {
            const prompt = `
        You are an expert editor. Your task is to refine the following transcript.
        - Correct proper names, capitalization, and punctuation.
        - Do NOT paraphrase or change the meaning.
        - Keep the tone and style of the speaker.
        - Return ONLY the refined text.
        
        Transcript:
        ${text}
      `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error("Error refining transcript:", error);
            throw error;
        }
    },

    /**
     * Translate text to a target language
     * @param {string} text - The text to translate
     * @param {string} targetLang - The target language code (e.g., 'es', 'fr')
     * @returns {Promise<string>} - The translated text
     */
    async translateText(text, targetLang) {
        try {
            const prompt = `
        Translate the following text to ${targetLang}.
        - Maintain the original tone and context.
        - Return ONLY the translated text.
        
        Text:
        ${text}
      `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error("Error translating text:", error);
            throw error;
        }
    },

    /**
     * Suggest viral clips from a transcript
     * @param {string} transcript - The full transcript
     * @returns {Promise<Array>} - Array of clip suggestions
     */
    async suggestClips(transcript) {
        try {
            const prompt = `
        Analyze the following transcript and suggest 3-5 viral short clips (30-60 seconds).
        For each clip, provide:
        1. A catchy Headline.
        2. A brief summary of the content.
        3. A Call to Action (CTA).
        4. The approximate start and end text snippet (to locate it).
        
        Format the output as a JSON array of objects with keys: headline, summary, cta, startText, endText.
        Do not include markdown formatting like \`\`\`json.
        
        Transcript:
        ${transcript.substring(0, 10000)} // Limit context window if needed
      `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            // Basic cleanup to ensure JSON parsing
            const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
            return JSON.parse(jsonStr);
        } catch (error) {
            console.error("Error suggesting clips:", error);
            return []; // Return empty array on failure
        }
    },

    /**
     * Generate thumbnail copy and style
     * @param {string} title - The video title
     * @param {string} context - Brief context or transcript snippet
     * @returns {Promise<Object>} - Thumbnail suggestions
     */
    async generateThumbnailIdeas(title, context) {
        try {
            const prompt = `
        Create 3 YouTube thumbnail ideas for a video titled "${title}".
        Context: ${context.substring(0, 500)}
        
        For each idea provide:
        1. Main Text (max 6 words).
        2. Visual description.
        3. Color palette (hex codes).
        
        Format as JSON array.
      `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();
            const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
            return JSON.parse(jsonStr);
        } catch (error) {
            console.error("Error generating thumbnail ideas:", error);
            return [];
        }
    },

    /**
     * Chat with the AI Companion
     * @param {string} userMessage - The user's message
     * @param {Array} conversationHistory - Previous messages for context
     * @param {Object} userProfile - User profile for personalization
     * @returns {Promise<string>} - The AI's response
     */
    async chatWithCompanion(userMessage, conversationHistory = [], userProfile = {}) {
        try {
            // Build context from conversation history
            const historyContext = conversationHistory
                .slice(-10) // Last 10 messages for context
                .map(msg => `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`)
                .join('\n');

            const prompt = `
You are a creative AI companion helping content creators with their video production workflow.

User Profile:
- Name: ${userProfile.name || 'Creator'}
- Preferred Tone: ${userProfile.tone || 'Professional'}
- Goals: ${userProfile.goals?.join(', ') || 'Create engaging content'}

Previous Conversation:
${historyContext || 'This is the start of the conversation.'}

User: ${userMessage}

Respond in a helpful, ${userProfile.tone?.toLowerCase() || 'professional'} tone. Be concise but informative. If the user asks about features, explain what Ghost Creator can do (transcription, clip suggestions, thumbnail generation, translations).
      `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error("Error chatting with companion:", error);
            throw error;
        }
    }
};
