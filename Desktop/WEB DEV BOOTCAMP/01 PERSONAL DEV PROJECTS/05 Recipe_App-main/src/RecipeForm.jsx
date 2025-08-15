import React, { useState } from 'react';

function RecipeForm({ onAddRecipe }) {
  const [name, setName] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [imageData, setImageData] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImageData(reader.result); // Save Base64 string
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Please enter a recipe name.');

    const newRecipe = {
      id: Date.now(),
      name,
      ingredients,
      instructions,
      imageUrl: imageData
    };

    onAddRecipe(newRecipe);

    // Reset form
    setName('');
    setIngredients('');
    setInstructions('');
    setImageData('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
      <h2 style={{ marginBottom: '10px', color: '#333' }}>Add a Recipe</h2>

      <input
        type="text"
        placeholder="Recipe name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
        required
      />

      <textarea
        placeholder="Ingredients (comma separated)"
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        style={styles.textarea}
        required
      />

      <textarea
        placeholder="Instructions"
        value={instructions}
        onChange={(e) => setInstructions(e.target.value)}
        style={styles.textarea}
        required
      />

      <label style={styles.uploadLabel}>
        Upload an image (optional):
      
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          style={{ margin: '6px 0' }}
        />
      </label>

      {imageData && (
        <img
          src={imageData}
          alt="Preview"
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            marginTop: '10px',
            borderRadius: '6px'
          }}
        />
      )}

      <button type="submit" style={styles.button}>Add Recipe</button>
    </form>
  );
}


const styles = {
  hiddenFileInput: {
    display: 'none'
  },

  
  input: {
    width: '100%',
    padding: '10px',
    margin: '6px 0',
    borderRadius: '4px',
    border: '1px solid #ccc'
  },
  textarea: {
    width: '100%',
    padding: '10px',
    margin: '6px 0',
    borderRadius: '4px',
    border: '1px solid #ccc',
    minHeight: '60px'
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};



export default RecipeForm;
