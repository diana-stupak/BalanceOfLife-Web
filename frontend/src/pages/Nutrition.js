import React, { useState, useEffect } from 'react';
import '../App.css';

const Nutrition = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const API_KEY = '011178b6778a456192ac5a4905c43134';

  const translateText = async (text) => {
    if (!text) return "";
    try {
      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=uk&dt=t&q=${encodeURI(text)}`
      );
      const data = await response.json();
      return data[0].map(item => item[0]).join('');
    } catch (error) {
      return text;
    }
  };

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/complexSearch?query=healthy&addRecipeNutrition=true&number=6&apiKey=${API_KEY}`
        );
        const data = await response.json();
        const translatedRecipes = await Promise.all(
          (data.results || []).map(async (r) => ({
            ...r,
            title: await translateText(r.title)
          }))
        );
        setRecipes(translatedRecipes);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  const handleViewRecipe = async (id) => {
    setModalLoading(true);
    setSelectedRecipe("loading"); 
    try {
      const response = await fetch(
        `https://api.spoonacular.com/recipes/${id}/analyzedInstructions?apiKey=${API_KEY}`
      );
      const data = await response.json();
      const steps = data[0]?.steps.map(s => s.step).join(' ') || "Інструкція відсутня.";
      const translatedInstructions = await translateText(steps);
      setSelectedRecipe(translatedInstructions);
    } catch (error) {
      setSelectedRecipe("Не вдалося завантажити інструкцію.");
    }
    setModalLoading(false);
  };

  if (loading) return <div className="loader">Завантаження...</div>;

  return (
    <div className="nutrition-container">
      <header className="nutrition-header">
        <h2>Рекомендації щодо харчування</h2>
        <p>Актуальні рецепти корисних страв...</p>
      </header>
      
      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <div className="recipe-image-wrapper">
              <img src={recipe.image} alt={recipe.title} />
              <div className="recipe-badge">Корисно</div>
            </div>
            
            <div className="recipe-info">
              <h3>{recipe.title}</h3>
              <div className="recipe-meta">
                <span>⏱ {recipe.readyInMinutes || 30} хв</span>
                <span>🔥 {Math.round(recipe.nutrition?.nutrients?.find(n => n.name === 'Calories')?.amount || 300)} ккал</span>
              </div>
              <button 
                className="view-recipe-btn" 
                onClick={() => handleViewRecipe(recipe.id)}
              >
                Дивитися рецепт
              </button>
            </div>
          </div>
        ))}
      </div>

      {}
      {selectedRecipe && (
        <div className="recipe-modal-overlay" onClick={() => setSelectedRecipe(null)}>
          <div className="recipe-modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedRecipe(null)}>×</button>
            {modalLoading || selectedRecipe === "loading" ? (
              <div className="modal-loader">
                <p>Готуємо інструкцію...</p>
              </div>
            ) : (
              <>
                <h3 style={{marginBottom: '20px', color: '#4CAF50'}}>Інструкція з приготування:</h3>
                <div className="instructions-text">{selectedRecipe}</div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Nutrition;