import { useState } from 'react'
import { getSuggestedRecipes } from '../services/api-service'
import Recipe from './Recipe'
export default function SuggestedRecipes() {
    const [ingredient, setIngredient] = useState("")
    const [ingredients, setIngredients] = useState<string[]>([])
    const [preference, setPreference] = useState("")
    const [suggestions, setSuggestions] = useState([])
    const [selected, setSelected] = useState<number | null>(null);
    const [busy, setBusy] = useState(false);
    
    function addIngredient(event: any) {
        event.preventDefault()
        setIngredients([...ingredients, ingredient])
        setIngredient('')
    }

    async function getSuggestions(event: any) {
        event.preventDefault()
        setBusy(true);
        setSelected(null);
        try {
            const response = await getSuggestedRecipes(ingredients, preference)
            const recipes = response.dishes
            setSuggestions(recipes)
        } catch(err){
            console.error(err)
        } finally{
            setBusy(false)
        }
        
    }

    return (
        <div>
            <div className="page-heading">
                <div>
                    <div className="eyebrow">YOUR PERSONAL SOUS CHEF</div>
                    <h1>What's cooking today?</h1>
                    <p>Tell us what's in your pantry. We'll dream up something delicious.</p>
                </div>
                <div className="heading-emoji">🍅</div>
            </div>
            <div className="form-card">
                <form onSubmit={addIngredient}>
                    <label>What's in your kitchen?</label>
                    <div className="inline-input">
                        <input value={ingredient} onChange={e => setIngredient(e.target.value)} placeholder="e.g. chicken, rice, tomatoes" />
                        <button className="btn secondary">+ Add</button>
                    </div>
                </form>
                <div className="chips">{ingredients.map(x => <button className="chip" key={x} onClick={() => setIngredients(ingredients.filter(y => y !== x))}>{x} ×</button>
                )}
                </div>
                <form onSubmit={getSuggestions}>
                    <label>Any preferences?
                        <input value={preference} onChange={e => setPreference(e.target.value)} placeholder="Quick dinner, vegetarian, cozy comfort food…" />
                    </label>

                    <button className="btn primary" disabled={busy}>{busy ? 'Cooking up ideas…' : 'Find me something delicious ✨'}</button>
                </form>
            </div>
            {suggestions.length > 0 && <div>
                <h2 className="section-title">A few ideas for you</h2>
                <div className="recipe-grid">{suggestions.map((recipe, i) => <article className="recipe-card" key={i}>
                    <div className="card-illustration">{['🥘', '🍜', '🥗'][i % 3]}</div>
                    <div className="card-content">
                        <h3>{recipe.name}</h3>
                        <p className="muted">{recipe.description}</p>
                        {!!recipe.missingIngredients?.length &&
                            <p className="missing">You'll also need: {recipe.missingIngredients.join(', ')}</p>
                        }
                        <button className="btn outline" onClick={() => setSelected(selected === i ? null : i)}>{selected === i ? 'Hide details' : 'See how to make it'} →</button>
                        {selected === i && <Recipe recipe={recipe} />}
                    </div>
                </article>
                )}
                </div>
            </div>
            }
        </div>

    )
}