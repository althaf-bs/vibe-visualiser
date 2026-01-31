
async function generateImage(contextData) {
    try {
        console.log(`[ImageGenerator] Generating image for context: "${contextData.context}"`);

        // Enhance prompt with style keywords
        const enhancedPrompt = `${contextData.visualDescription}, professional presentation backdrop, cinematic lighting, high quality, digital art, vibrant colors, modern aesthetic, ${contextData.vibe} mood, 16:9 aspect ratio`;

        // Use Pollinations.ai (FREE, no API key needed)
        // Adding nologo and enhance flags
        const imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedPrompt)}?width=1920&height=1080&seed=${Date.now()}&nologo=true&enhance=true`;

        console.log('[ImageGenerator] Image URL generated');
        return imageUrl;

    } catch (error) {
        console.error('[ImageGenerator] Error:', error);

        // Fallback is just returning a safe placeholder or gradient logic in frontend
        // But let's return a reliable placeholder service
        return `https://via.placeholder.com/1920x1080.png?text=${encodeURIComponent(contextData.context)}`;
    }
}

module.exports = { generateImage };
