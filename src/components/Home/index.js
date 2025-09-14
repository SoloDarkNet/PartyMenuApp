import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import DishCard from "../DishCard";

import "./index.css";
import ActiveButtons from "../../ActiveButtons";
import ToggleButton from "../../ToggleButton";

const Home = ({ dishList }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [addItems, setAddItems] = useState([]);

  const handleAddItem = (dish) => {
    setAddItems((prev) => [...prev, dish]);
  };

  const searchDishes = (searchQuery) => {
    return dishList.filter((dish) =>
      dish.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const filteredDishes = searchDishes(searchQuery);

  function countItems() {
    const count = addItems.length;
    return count;
  }

  return (
    <div className="home-container">
      <div className="search-container">
        <input
          type="text"
          placeholder="Search dish for your party....."
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <FiSearch className="search-icon" />
      </div>

      {/* Active Buttons Component */}
      <div>
        <ActiveButtons addItems={addItems} />
      </div>

      {/* Main Course Selected */}
      <div className="d-flex mt-4 toggle-container">
        <h3 className="fs-6 mt-3 fw-bold ">
          Main Course Selected ({addItems.length})
        </h3>
        <ToggleButton />
      </div>

      {/* Dish Card Component */}
      <DishCard dishes={filteredDishes} addItems={handleAddItem} />
      <div className="total-dish">
        <h4 className="total-font">Total Dish Selected {addItems.length}</h4>
      </div>
    </div>
  );
};
export default Home;
