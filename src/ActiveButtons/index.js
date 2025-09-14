import "./index.css";

const buttons = [
  {
    id: 1,
    name: "Starter",
  },
  {
    id: 2,
    name: "Main Course",
  },
  {
    id: 3,
    name: "Dessert",
  },
  {
    id: 4,
    name: "Sides",
  },
];

const ActiveButtons = () => {
  return (
    <div className="button-container">
      {buttons.map((button) => (
        <button key={button.id} className="active-button">
          {button.name} {0}
        </button>
      ))}
    </div>
  );
};
export default ActiveButtons;
