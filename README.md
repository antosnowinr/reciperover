# RecipeRover — Your AI Kitchen Sidekick

Recipe discovery with a little pantry magic: suggest dishes from available ingredients, answer cooking questions, and search a user's saved recipes with embedding-based retrieval.

## What it demonstrates

- React + TypeScript user interface
- Express API with registration, login and role-protected recipe routes
- MongoDB/Mongoose persistence for users, recipes and recipe chunks
- Ollama-backed structured generation and embeddings
- Per-user vector search over saved recipes using cosine similarity

## Local setup

The backend expects MongoDB and Ollama to be available. Create `backend/.env` locally with `mongoURI`, `ollamaUrl`, `chatModel` and `embedModel`; never commit that file.

```bash
cd backend
npm install
npm start
```

In another terminal:

```bash
cd frontend
npm install
npm run dev
```
