import React from 'react';

function RecipeList({ recipes, onUpdateRecipe, onDeleteRecipe }) {
  if (recipes.length === 0) {
    return <p style={{ color: '#777' }}>No recipes found. Try adding some!</p>;
  }

  return (
    <div>
      <h2 style={{ marginBottom: '15px', color: '#333' }}>Recipes</h2>
      {recipes.map((recipe) => (
        <div key={recipe.id} style={styles.card}>
          <h3 style={{ margin: '5px 0' }}>{recipe.name}</h3>
          {recipe.imageUrl && (
            <img src={recipe.imageUrl} alt={recipe.name} style={styles.image} />
          )}
          <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
          <p><strong>Instructions:</strong> {recipe.instructions}</p>
          <button onClick={() => onDeleteRecipe(recipe.id)} style={styles.deleteButton}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    background: '#fafafa',
    padding: '15px',
    borderRadius: '6px',
    boxShadow: '0 1px 5px rgba(0,0,0,0.1)',
    marginBottom: '15px'
  },
  image: {
    maxWidth: '200px',
    borderRadius: '4px',
    marginBottom: '10px'
  },
  deleteButton: {
    padding: '6px 12px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default RecipeList;
