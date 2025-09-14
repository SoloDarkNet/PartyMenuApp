import { useState } from "react";
import "./index.css";

const ToggleButton = () => {
  const [togglebtn, setTogglebtn] = useState(false);
  return (
    <div className="button-container">
      <div>
        <button
          onClick={() => setTogglebtn(!togglebtn)}
          className={`toggle-btn ${togglebtn ? "toggled" : ""}`}
        >
          <div className="thumb">
            <div className="circle"></div>
            <div className="border"></div>
          </div>
        </button>
      </div>
      <div>
        <button
          onClick={() => setTogglebtn(!togglebtn)}
          className={`toggle-btn ${togglebtn ? "toggled-red" : ""}`}
        >
          <div className="thumb-red">
            <div className="circle-red"></div>
            <div className="border"></div>
          </div>
        </button>
      </div>
    </div>
  );
};
export default ToggleButton;
