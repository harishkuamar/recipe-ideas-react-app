import React, { useEffect, useState } from "react";
import './style.css';

const FoodItem = ({ data }) => {
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${data.idMeal}`)
      .then(res => res.json())
      .then(result => {
        setDetails(result.meals[0]);
      });
  }, [data.idMeal]);

  if (!details) return null;

  return (
    <div className="card">
      <img src={details.strMealThumb} alt={details.strMeal} />
      <div className="info">
        <h2>{details.strMeal}</h2>
        <p>{details.strArea} food</p>
      </div>
      <div className="recipe">
        <h2>Recipe</h2>
        <p>{details.strInstructions}</p>
        {details.strYoutube && (
          <a href={details.strYoutube} target="_blank" rel="noreferrer">
            Watch video
          </a>
        )}
      </div>
    </div>
  );
};

export default FoodItem;
