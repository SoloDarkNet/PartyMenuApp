import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { recipes } from "./data/mockData";
import IngredientList from "./IngredientsList";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home dishList={recipes} />} />
        <Route path="/:${dish.id}" element={<IngredientList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
