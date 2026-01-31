const assetLibrary = require('../data/assetLibrary.json');
const { extractIntent } = require('./llmService');

/**
 * matches keywords in speech to assets in the library
 * @param {string} speechText 
 * @returns {Promise<object>} command data for frontend
 */
async function analyze(speechText) {
    // 1. Try to get intent/keywords from LLM or basic fallback
    const intent = await extractIntent(speechText);

    // 2. Find matching assets
    // We look for assets where the ID, name, or keywords match the detected keyword/concept
    const matchedAssets = [];

    if (intent && intent.concepts) {
        // Look through library
        assetLibrary.forEach(asset => {
            const isMatch = intent.concepts.some(concept =>
                asset.id.includes(concept) ||
                asset.name.toLowerCase().includes(concept) ||
                asset.keywords.some(k => k.includes(concept) || concept.includes(k))
            );

            if (isMatch) {
                // Determine position randomly for now, or based on 'intensity'
                matchedAssets.push({
                    ...asset,
                    type: asset.geometry, // Frontend expects 'type', library has 'geometry'
                    position: [0, 0, 0], // Center the first match
                    scale: [2, 2, 2], // Make it BIG
                    intensity: intent.intensity || 5
                });

                // Add a few surrounding particles/shapes if intensity is high
                if (intent.intensity > 5) {
                    matchedAssets.push({
                        ...asset,
                        id: asset.id + '_satellite',
                        type: asset.geometry,
                        position: [3, 2, -2],
                        scale: [1, 1, 1],
                        intensity: intent.intensity
                    });
                }
            }
        });
    }

    // Fallback if no specific match but we have text: spawn a random 'abstract' or 'creative' item
    if (matchedAssets.length === 0 && speechText.length > 0) { // Always fallback if we have text
        console.log('DEBUG: No direct match. Using fallback asset.');
        const defaultAsset = assetLibrary.find(a => a.vibe === 'abstract') || assetLibrary[0];
        matchedAssets.push({
            ...defaultAsset,
            type: defaultAsset.geometry,
            position: [0, 0, 0],
            scale: [2, 2, 2],
            intensity: 5
        });
    }

    const result = {
        action: 'SPAWN',
        data: {
            assets: matchedAssets,
            environment: {
                vibe: intent ? intent.vibe : 'default',
                intensity: intent ? intent.intensity : 5
            }
        }
    };
    return result;
}

module.exports = {
    analyze
};
