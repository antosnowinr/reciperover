import { useState } from 'react';
import { addRecipe } from '../services/api-service';
export default function AddRecipe() {
    const [name, setName] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [instructions, setInstructions] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    async function submit(e: any) {
        e.preventDefault();
        setMessage('');
        setError('');
        const recipe = {
            name: name.trim(),
            ingredients: ingredients.split('\n').map(x => x.trim()).filter(Boolean),
            instructions: instructions.split('\n').map(x => x.trim()).filter(Boolean)
        };
        if (!recipe.name || !recipe.ingredients.length || !recipe.instructions.length)
            return setError('Please complete all fields.'); 
            setBusy(true);
        try {
            await addRecipe(recipe);
            setName('');
            setIngredients('');
            setInstructions('');
            setMessage('Recipe added to your collection!')
        } catch (e: any) {
            setError(e.response?.data?.error || 'Could not save recipe.')
        } finally {
            setBusy(false)
        }
    } return <>
        <div className="page-heading">
            <div>
                <div className="eyebrow">ADMIN KITCHEN</div>
                <h1>Share a family favorite</h1>
                <p>Every great recipe deserves a place to live.</p>
            </div>
        </div>
        <form className="form-card" onSubmit={submit}>
            <label>Recipe name
                <input required value={name} onChange={e => setName(e.target.value)} placeholder="Grandma's lentil soup" />
            </label>
            <label>Ingredients
                <span className="muted">(one per line)</span>
                <textarea required rows={6} value={ingredients} onChange={e => setIngredients(e.target.value)} placeholder={'1 cup red lentils\n2 tbsp olive oil'} />
            </label>
            <label>Instructions
                <span className="muted">(one step per line)</span>
                <textarea required rows={7} value={instructions} onChange={e => setInstructions(e.target.value)} placeholder={'Rinse the lentils\nSimmer until tender'} />
            </label>{error && <p className="error">{error}</p>}{message && <p className="success">{message}</p>}
            <button className="btn primary" disabled={busy}>{busy ? 'Saving…' : 'Save recipe →'}</button>
        </form>
    </>
}
