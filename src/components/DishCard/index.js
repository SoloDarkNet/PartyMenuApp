import { useState } from "react";
import { recipes } from "../../data/mockData";
import Ingredientbag from "../../assests/9463119_35997.jpg";
import "./index.css";
import { Link } from "react-router-dom";

const DishCard = ({ dishes, addItems }) => {
  const [dishList, setDishList] = useState(recipes);
  const [expanded, setExpanded] = useState(false);
  const [buttonText, setButtonText] = useState("Add +");

  const handleClick = () => {
    setButtonText(buttonText === "Add +" ? "Remove" : "Add +");
  };

  const instructions = {
    WebkitLineClamp: 2,
    webkitBoxOrient: "vertical",
    overflow: "hidden",
    display: "-webkit-box",
  };
  return (
    <div>
      {dishes.map((dish) => (
        <div className="card-container" key={dish.id}>
          <div className="details-">
            <div className="d-flex split">
              <h4 className="fs-5 fw-bold">{dish.name}</h4>
              {dish.dishType === 1 ? (
                <div className="veg-box ">
                  <div className="veg-circle"></div>
                </div>
              ) : (
                <div class="non-veg-box">
                  <div class="non-veg-circle"></div>
                </div>
              )}
            </div>
            <div>
              <p style={expanded ? null : instructions}>{dish.instructions}</p>
              <button
                className="readBtn"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? "Read Less" : "Read More..."}
              </button>
            </div>
            <Link className="decorator" to="/:${dish.id}">
              <h3 className="my-3 fw-bold" style={{ color: "#e26e14ff" }}>
                <img
                  className="ingredient-img"
                  src={Ingredientbag}
                  alt="Ingredient"
                />
                Ingredient
              </h3>
            </Link>
          </div>
          <div className="image-container ms-5">
            <img src={dish.image} alt={dish.name} />
            <button
              className={buttonText === "Add +" ? "add-btn" : "red-btn"}
              onClick={() => {
                addItems(dish);
                handleClick();
              }}
            >
              {buttonText}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
export default DishCard;
