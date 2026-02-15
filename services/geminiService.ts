
import { GoogleGenAI, Type } from "@google/genai";
import { Filters, Recipe } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchRecipes = async (filters: Filters): Promise<Recipe[]> => {
  const { macros, mealType, maxTime, isKeto, isVegetarian, isNoDairy, isNoGluten } = filters;
  
  const prompt = `
    Find 4 high-quality, reputable recipes for ${mealType} that STRICTLY match these macro targets (within a 10-15% tolerance):
    - Calories: ${macros.calories} kcal
    - Protein: ${macros.protein}g
    - Carbs: ${macros.carbs}g
    - Fat: ${macros.fat}g
    - Max Cooking Time: ${maxTime} minutes
    - Dietary Requirements: ${isKeto ? 'Strict Keto, ' : ''}${isVegetarian ? 'Vegetarian, ' : ''}${isNoDairy ? 'Dairy-free, ' : ''}${isNoGluten ? 'Gluten-free, ' : ''}
    
    CRITICAL: Only suggest recipes where the nutritional data is explicit and matches the requested numbers. 
    If you cannot find a 100% match, find the closest possible reputable recipes.
    
    For each recipe, provide:
    1. Title
    2. High-quality image URL
    3. Precise Macros (Calories, Protein, Carbs, Fat) per serving
    4. Cooking Time (minutes)
    5. Difficulty (Easy, Medium, Hard)
    6. Allergens list
    7. Confidence Score (0-100) based on source reputation
    8. Source Name and URL
    9. Metric Ingredients list (name, amount, unit)
    10. Step-by-step instructions
    11. Short 1-sentence description

    Return the results in a clear structured text format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.2, // Lower temperature for more factual macro matching
      },
    });

    const text = response.text || "";

    const extractionPrompt = `
      Convert the following grounded search results into a clean JSON array of recipes. 
      Ensure the numbers for macros are EXACTLY as found in the text.
      
      Text to convert:
      ${text}
    `;

    const extractionResponse = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: extractionPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              image: { type: Type.STRING },
              macros: {
                type: Type.OBJECT,
                properties: {
                  protein: { type: Type.NUMBER },
                  carbs: { type: Type.NUMBER },
                  fat: { type: Type.NUMBER },
                  calories: { type: Type.NUMBER },
                },
                required: ["protein", "carbs", "fat", "calories"],
              },
              time: { type: Type.NUMBER },
              difficulty: { type: Type.STRING },
              allergens: { type: Type.ARRAY, items: { type: Type.STRING } },
              confidence: { type: Type.NUMBER },
              sourceName: { type: Type.STRING },
              sourceUrl: { type: Type.STRING },
              ingredients: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    amount: { type: Type.STRING },
                    unit: { type: Type.STRING },
                  },
                  required: ["name", "amount", "unit"],
                },
              },
              instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
              description: { type: Type.STRING },
            },
            required: ["title", "macros", "time", "ingredients", "instructions"],
          },
        },
      }
    });

    const recipesJson = JSON.parse(extractionResponse.text?.trim() || "[]");
    
    return recipesJson.map((r: any, idx: number) => ({
      ...r,
      id: r.id || `recipe-${idx}-${Date.now()}`,
      image: r.image || `https://picsum.photos/seed/${idx}/800/600`,
      confidence: r.confidence || 85,
    }));

  } catch (error) {
    console.error("Error fetching recipes:", error);
    return [];
  }
};
