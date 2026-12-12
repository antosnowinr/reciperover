import mongoose from 'mongoose'

export async function connectDB(){
    await mongoose.connect(process.env.mongoURI)
    console.log('Database is connected')
}