import React, { useState, useEffect } from 'react';
import RecipeForm from './RecipeForm';
import RecipeList from './RecipeList';
import SearchBar from './SearchBar';
import NavBar from './NavBar';

// Local storage helper functions
const saveRecipe = (recipeObject) => {
  const recipes = JSON.parse(localStorage.getItem('recipes')) || [];
  recipes.push(recipeObject);
  localStorage.setItem('recipes', JSON.stringify(recipes));
};

const getAllRecipes = () => {
  return JSON.parse(localStorage.getItem('recipes')) || [];
};

const updateRecipe = (id, updatedObject) => {
  let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
  recipes = recipes.map((r) => (r.id === id ? updatedObject : r));
  localStorage.setItem('recipes', JSON.stringify(recipes));
};

const deleteRecipe = (id) => {
  let recipes = JSON.parse(localStorage.getItem('recipes')) || [];
  recipes = recipes.filter((r) => r.id !== id);
  localStorage.setItem('recipes', JSON.stringify(recipes));
};

function App() {
  const [recipes, setRecipes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setRecipes(getAllRecipes());
  }, []);

  const handleAddRecipe = (recipe) => {
    saveRecipe(recipe);
    setRecipes(getAllRecipes());
  };

  const handleUpdateRecipe = (id, updatedRecipe) => {
    updateRecipe(id, updatedRecipe);
    setRecipes(getAllRecipes());
  };

  const handleDeleteRecipe = (id) => {
    deleteRecipe(id);
    setRecipes(getAllRecipes());
  };

  const filteredRecipes = recipes.filter((r) =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
      <NavBar />
      <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <SearchBar setSearchQuery={setSearchQuery} />
        <RecipeForm onAddRecipe={handleAddRecipe} />
        <RecipeList
          recipes={filteredRecipes}
          onUpdateRecipe={handleUpdateRecipe}
          onDeleteRecipe={handleDeleteRecipe}
        />
      </div>
    </div>
  );
}

export default App;
