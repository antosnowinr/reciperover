import mongoose from 'mongoose'

const chunkSchema = new mongoose.Schema({
    recipeId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'Recipe',
        required: true,
        index: true
    },
    text: String, 
    embedding: [Number]
})

export default mongoose.model('RecipeChunk', chunkSchema)