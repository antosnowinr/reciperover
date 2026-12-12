import { getRecipes } from "../services/api-service"
import { useEffect, useState } from 'react'
import Recipe from './Recipe'
export default function Recipes() {
    const [recipes, setRecipes] = useState([])
    const [selectedRecipe, setSelectedRecipe] = useState(null)
    async function loadRecipes() {
        const response = await getRecipes()
        setRecipes(response)
    }
    useEffect(() => {
        loadRecipes()
    }, [])

    return (
        <div>
            <div className="page-heading">
                <div>
                    <div className="eyebrow">YOUR RECIPE BOX</div>
                    <h1>Made with love <span>♡</span></h1>
                    <p>All your tried-and-true favorites in one place.</p>
                </div>
            </div>
            <div className="recipe-grid">
                {
                    recipes.map(recipe => (
                        <div>
                            <p key={recipe.id}>{recipe.name}</p>
                            <button onClick={() => setSelectedRecipe(recipe.id)}>Details</button>
                            {
                                selectedRecipe === recipe.id && <Recipe recipe={recipe} />
                            }
                        </div>
                    ))
                }
            </div>
            {!recipes.length  &&
                <p className="muted">No recipes yet. You should be an admin to add recipes!</p>
            }
        </div>
    )
}