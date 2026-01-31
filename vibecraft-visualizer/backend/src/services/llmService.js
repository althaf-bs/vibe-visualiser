const { GoogleGenerativeAI } = require('@google/generative-ai');
const { INTENT_PROMPT } = require('../prompts/intentPrompt');
require('dotenv').config();

const apiKey = process.env.GEMINI_API_KEY;

console.log('--- LLM SERVICE CONFIG ---');
console.log('Current working directory:', process.cwd());
console.log('API Key present:', !!apiKey);
if (apiKey) {
    console.log('API Key length:', apiKey.length);
    console.log('API Key start:', apiKey.substring(0, 4) + '...');
} else {
    console.error('API Key is MISSING or UNDEFINED');
}

// Check if API key is set
if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    console.warn('WARNING: GEMINI_API_KEY is not set or is default. LLM service will fail.');
}

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

async function extractIntent(speechText) {
    if (!speechText || speechText.trim().length === 0) return null;

    console.log(`Checking LLM for: "${speechText}"`);
    try {
        if (!apiKey || apiKey.includes('your_gemini')) {
            throw new Error('Invalid API Key');
        }

        const prompt = `${INTENT_PROMPT}

Speech: "${speechText}"

Response:`;

        console.log('Sending request to Gemini...');
        const result = await model.generateContent(prompt);
        console.log('Got response from Gemini');
        const response = await result.response;
        const text = response.text();
        console.log('Raw LLM response:', text);

        // Clean up potential markdown formatting
        const jsonString = text.replace(/```json/g, '').replace(/```/g, '').trim();

        try {
            return JSON.parse(jsonString);
        } catch (parseError) {
            console.error('Failed to parse LLM response:', text);
            return null;
        }
    } catch (error) {
        console.error('LLM Service Error/Fallback Triggered:', error.message);

        // FALLBACK: Simple keyword matcher so the user sees SOMETHING
        const lower = speechText.toLowerCase();
        let vibe = 'abstract';
        let keyword = 'concept';

        if (lower.includes('rocket') || lower.includes('space') || lower.includes('mars') || lower.includes('star') || lower.includes('planet')) {
            vibe = 'tech';
            keyword = 'rocket';
        } else if (lower.includes('finance') || lower.includes('money') || lower.includes('stock') || lower.includes('chart') || lower.includes('business')) {
            vibe = 'business';
            keyword = 'finance';
        } else if (lower.includes('music') || lower.includes('art') || lower.includes('creative') || lower.includes('paint') || lower.includes('design')) {
            vibe = 'creative';
            keyword = 'creative';
        } else if (lower.includes('tech') || lower.includes('data') || lower.includes('code') || lower.includes('future') || lower.includes('ai')) {
            vibe = 'tech';
            keyword = 'technology';
        } else if (lower.includes('nature') || lower.includes('tree') || lower.includes('green') || lower.includes('growth') || lower.includes('forest')) {
            vibe = 'nature';
            keyword = 'nature';
        }

        console.log('Using Fallback Intent:', { vibe, keyword });
        return {
            keyword: keyword,
            vibe: vibe,
            intensity: 7,
            concepts: [keyword, 'fallback']
        };
    }
}

module.exports = {
    extractIntent
};
