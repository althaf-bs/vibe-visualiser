const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

async function analyzeContext(sentence) {
    if (!sentence || sentence.trim().length === 0) return null;

    console.log(`[ContextAnalyzer] Analyzing: "${sentence.substring(0, 50)}..."`);

    try {
        const prompt = `Analyze this sentence and identify the core topic/context.

Sentence: "${sentence}"

Return ONLY valid JSON with this structure:
{
  "context": "1-2 word topic (e.g. 'blockchain technology', 'healthcare AI', 'climate change')",
  "keywords": ["key", "words"],
  "vibe": "professional|technical|creative|inspirational",
  "visualDescription": "detailed image description for generation"
}

Examples:
Input: "Blockchain enables decentralized finance through trustless transactions"
Output: {"context": "blockchain technology", "keywords": ["blockchain", "finance"], "vibe": "technical", "visualDescription": "futuristic blockchain network with glowing interconnected nodes and flowing data streams"}

Input: "Healthcare AI is transforming patient diagnosis"
Output: {"context": "healthcare AI", "keywords": ["healthcare", "AI"], "vibe": "professional", "visualDescription": "modern medical technology with AI neural networks and holographic patient data displays"}

Now analyze and return ONLY the JSON:`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('No JSON in response');

        const data = JSON.parse(jsonMatch[0]);

        console.log(`[ContextAnalyzer] Detected: ${data.context}`);
        return {
            context: data.context || 'General',
            keywords: data.keywords || [],
            vibe: data.vibe || 'professional',
            visualDescription: data.visualDescription || sentence
        };

    } catch (error) {
        console.error('[ContextAnalyzer] Error:', error.message);

        // Fallback: simple keyword extraction
        const words = sentence.toLowerCase().split(' ').filter(w => w.length > 4);
        return {
            context: words.slice(0, 2).join(' ') || 'Conversation',
            keywords: words.slice(0, 3),
            vibe: 'professional',
            visualDescription: `abstract visualization of ${words.slice(0, 2).join(' ')}`
        };
    }
}

module.exports = { analyzeContext };
