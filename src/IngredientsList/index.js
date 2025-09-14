import { Link } from "react-router-dom";
import { recipes } from "../data/mockData";
import Ingredientbag from "../assests/9463119_35997.jpg";
import "./index.css";

const IngredientList = () => {
  return (
    <Link>
      <div>
        <h3>Ingredient list</h3>
        <div className="card1">
          <div className="des ">
            {recipes.map((item) => (
              <div className="d-flex">
                <div>
                  <h1>{item.name}</h1>
                  <p>{item.ingredients}</p>
                </div>
                <img className="img-1" src={Ingredientbag} />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3>Ingredients</h3>
          <p>For 2 peopl</p>
          <hr />
        </div>
      </div>
    </Link>
  );
};
export default IngredientList;
