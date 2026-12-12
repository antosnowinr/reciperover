import express from 'express';
import cors from 'cors'


import { connectDB } from './db.js';
import { login, register } from './controller/authController.js';
import { details, suggest, helper, recipes, addRecipe } from './controller/controller.js';
import { requireAuth, requireAdmin } from './controller/authMiddleware.js';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/register', register)
app.post('/login', login)
app.use(requireAuth)
app.post('/suggest', suggest)
app.post('/details', details)
app.get('/recipes', requireAdmin, recipes)
app.post('/recipes', requireAdmin, addRecipe)
app.post('/help', helper)

app.use((error, req, res, next) => {
  console.error(error.message);
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Send valid JSON.' });
  }
  res.status(500).json({ error: 'Request failed. Check that Ollama is running and the model is downloaded.' });
});

app.listen(3000,()=>{
    console.log('Server is runnning on port 3000, you can access here http://localhost:3000');
})

try{
    
    await connectDB();
   
} catch(err){
    console.error('An error occured:', err.message)
}