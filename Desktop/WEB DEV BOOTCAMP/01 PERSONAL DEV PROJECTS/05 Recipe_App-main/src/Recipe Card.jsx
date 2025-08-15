function RecipeCard({ recipe, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <h3 className="text-xl font-semibold mb-2">{recipe.name}</h3>
      {recipe.imageUrl && (
        <img
          src={recipe.imageUrl}
          alt={recipe.name}
          className="w-full h-40 object-cover rounded-md mb-3"
        />
      )}
      <p className="text-gray-700"><strong>Ingredients:</strong> {recipe.ingredients}</p>
      <p className="text-gray-700"><strong>Instructions:</strong> {recipe.instructions}</p>
      <button
        onClick={() => onDelete(recipe.id)}
        className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
      >
        Delete
      </button>
    </div>
  );
}

export default RecipeCard;
