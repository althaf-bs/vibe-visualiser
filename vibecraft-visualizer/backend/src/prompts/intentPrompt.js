const INTENT_PROMPT = `
Analyze this speech fragment and identify the primary concept and emotional tone.

Return ONLY a valid JSON object with this exact structure:
{
  "keyword": "primary technical or conceptual keyword",
  "vibe": "tech|nature|abstract|business|creative|data",
  "intensity": 1-10,
  "concepts": ["related", "concepts"]
}

Rules:
- "vibe" must be one of the specified options.
- "intensity" depends on the emotional weight or urgency (1 = calm, 10 = energetic).
- "keyword" should be a specific noun or phrase from the speech suitable for visual search.
- "concepts" should include synonyms or related terms.
- Do not include markdown code blocks. Just the JSON string.
`;

module.exports = { INTENT_PROMPT };
