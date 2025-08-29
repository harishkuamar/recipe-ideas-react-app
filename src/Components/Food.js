import React, { useState } from "react";
import FoodItem from "./FoodItem";
import './style.css';

const Food = () => {
  const [search, setSearch] = useState("");
  const [foods, setFoods] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchFood = async (evt) => {
    if (evt.key === "Enter") {
      if (!search.trim()) return;
      setLoading(true);
      const input = search.trim().toLowerCase();
      const ingredients = input.split(",").map(i => i.trim());

      try {
        let meals = [];

        // If user enters multiple ingredients
        if (ingredients.length > 1) {
          let mealsByIngredient = [];

          for (let ing of ingredients) {
            const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`);
            const data = await res.json();
            if (!data.meals) continue; // skip ingredient if no meals
            mealsByIngredient.push(data.meals);
          }

          if (mealsByIngredient.length) {
            // Intersect meals to get only those that appear in all ingredient results
            meals = mealsByIngredient.reduce((a, b) =>
              a.filter(mealA => b.some(mealB => mealB.idMeal === mealA.idMeal))
            );
          }
        }

        // If single ingredient or no meals found, try search by name
        if (!meals.length) {
          const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`);
          const data = await res.json();
          if (data.meals) meals = data.meals;
        }

        setFoods(meals.length ? meals : null);
        setSearch("");
      } catch (error) {
        console.error("Error fetching meals:", error);
        setFoods(null);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="main">
      <div className="heading">
        <h1>Search Recipes by Ingredients or Name</h1>
        <h4>Welcome back, Taylor! Let’s find a recipe that matches your mood, time, or ingredients tonight.</h4>
      </div>
      <div className="searchBox">
        <input
          type="search"
          className="search-bar"
          placeholder="Enter Ingredients Or Name"
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          onKeyDown={searchFood}
        />
      </div>
      <div className="container">
        {loading ? (
          <p className="notSearch">Loading...</p>
        ) : foods === null ? (
          <p className="notSearch">Not found</p>
        ) : (
          foods.map((res) => <FoodItem key={res.idMeal} data={res} />)
        )}
      </div>
    </div>
  );
};

export default Food;
