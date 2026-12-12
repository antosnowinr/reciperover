import {ollama} from './llm.js';
import Recipe from './models/Recipe.js';
import RecipeChunk from './models/RecipeChunk.js';

function chunk(text){
    const pieces = []
    for(let start = 0; start < text.length; start +=400){
        pieces.push(text.slice(start, start + 500))
        if(start + 500 >=text.length) break
    }
    return pieces
}

async function embed(texts){
    const results = await ollama('/api/embed', {model: process.env.embedModel, input: texts})
    return results.embeddings
}


function cosine(a,b){
    const dot = a.reduce((sum, value, i)=> sum + value * b[i], 0)
    const length = Math.hypot(...a) * Math.hypot(...b)
    return length ? dot / length : 0
}

export async function searchRecipes(query, userId) {
    const [queryVector] = await embed([query])
    const records = await Recipe.find({createdBy: userId})
    const recipeIds = records.map(recipe=> recipe._id)
    const chunks = await RecipeChunk.find({
        recipeId: {$in: recipeIds}
    }).populate('recipeId')

    const matches = chunks.filter(item=> item.recipeId)
    .map(item => ({
        recipeId: item.recipeId, 
        score: cosine(queryVector, item.embedding)
    })).filter(item => item.score >=0.35 && item.recipeId).sort((a,b)=> b.score -a.score)

    const unique = new Map()
    for(const item of matches){
        const recipe = item.recipeId
        const id = String(recipe._id)
        if(!unique.has(id)){
            unique.set(id, recipe)
        }
        if(unique.size === 3) break
    }

    return [...unique.values()]
    
}

export async function addRecipeToRAG(recipe) {

    const text =
        `Ingredients:\n${recipe.ingredients.join('\n')}` +
        `\nInstructions:\n${recipe.instructions.join('\n')}`;

    const pieces = chunk(text).map(
        piece => `Recipe:${recipe.name}\n${piece}`
    );

    const vectors = await embed(pieces);

    await RecipeChunk.insertMany(pieces.map((text,i)=>({
     recipeId: recipe._id, text, embedding: vectors[i]
    })))

    return recipe;
}