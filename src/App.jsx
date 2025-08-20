import React, { useState } from 'react';
import './app.css';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import MainContent from './components/MainContent/MainContent';
import AddIngredients from './components/AddIngredients/AddIngredients';

function App() {

  const [ingredientsList, setIngredientsList] = useState("");
  const [addIngredients, setAddIngredients] = useState("");

  return (
    <div className="app">
      <Header />
      <div className="content-area">
        <Sidebar
         ingredientsList={ingredientsList} setIngredientsList={setIngredientsList}
         addIngredients={addIngredients} setAddIngredients={setAddIngredients}
         />
        {ingredientsList && <MainContent />}
        {addIngredients && <AddIngredients />}
      </div>
    </div>
  );
}

export default App;