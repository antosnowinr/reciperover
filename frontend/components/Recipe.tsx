export default function Recipe(r) {
    return (
        <div className="recipe-details">
            <p>List of Ingrediants: </p>
            <ul>{r.recipe.ingredients.map((i, index) => (
                <li key={index}>{i}</li>
            ))}
            </ul>
            <p>List of Instructions: </p>
            <ol>{r.recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
            ))}
            </ol>
        </div>
    )
}