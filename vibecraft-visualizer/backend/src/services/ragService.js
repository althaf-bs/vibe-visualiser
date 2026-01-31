const fs = require('fs');
const path = require('path');

let assetLibrary = [];

try {
    const dataPath = path.join(__dirname, '../data/assetLibrary.json');
    const data = fs.readFileSync(dataPath, 'utf8');
    assetLibrary = JSON.parse(data);
} catch (err) {
    console.error('Error loading asset library:', err);
}

// Simple keyword matching for now
// Can be enhanced with cosine similarity if we had embeddings
function findMatchingAssets(keywords) {
    if (!keywords || keywords.length === 0) return [];

    // Score each asset based on keyword overlap
    const scoredAssets = assetLibrary.map(asset => {
        let score = 0;
        const assetKeywords = asset.keywords || [];

        keywords.forEach(kw => {
            if (assetKeywords.some(ak => ak.toLowerCase().includes(kw.toLowerCase()))) {
                score += 1;
            }
            // Also boost if asset name matches
            if (asset.name.toLowerCase().includes(kw.toLowerCase())) {
                score += 2;
            }
        });

        return { asset, score };
    });

    // Filter out zero scores and sort by score descending
    return scoredAssets
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(item => item.asset)
        .slice(0, 3); // Return top 3
}

module.exports = {
    findMatchingAssets
};
