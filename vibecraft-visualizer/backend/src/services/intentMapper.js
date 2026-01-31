function mapIntentToVisualCommand(intent, assetMatches) {
    // intent: { keyword, vibe, intensity, concepts }
    // assetMatches: array of asset objects

    // If no specific assets matched, maybe pick a default based on vibe
    let assetsToSpawn = assetMatches;

    if (assetsToSpawn.length === 0) {
        // Fallback logic
        if (intent.vibe === 'tech') {
            assetsToSpawn.push({ id: 'abstract_shape', geometry: 'icosahedron', color: '#00d9ff' });
        } else if (intent.vibe === 'nature') {
            assetsToSpawn.push({ id: 'tree_organic', geometry: 'cone', color: '#00ff88' });
        } else {
            assetsToSpawn.push({ id: 'abstract_shape', geometry: 'torus', color: '#ffaa00' });
        }
    }

    // Construct visual command
    return {
        action: 'SPAWN',
        timestamp: Date.now(),
        data: {
            assets: assetsToSpawn.map((asset, index) => ({
                id: asset.id + '_' + Date.now() + '_' + index,
                type: asset.geometry, // mapping geometry to type for frontend
                position: [
                    (Math.random() * 4) - 2,
                    (Math.random() * 2) - 1,
                    (Math.random() * -3) - 2
                ], // Random position in view
                rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0],
                scale: [1, 1, 1],
                color: asset.color,
                vibe: intent.vibe,
                intensity: intent.intensity
            })),
            environment: {
                vibe: intent.vibe,
                intensity: intent.intensity,
                keyword: intent.keyword
            }
        }
    };
}

module.exports = {
    mapIntentToVisualCommand
};
