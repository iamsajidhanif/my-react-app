import useTheme from "../hooks/useTheme";
import useCounter from "../hooks/useCounter";
import useToggle from "../hooks/useToggle";

const Dashboard = () => {
  const { theme, toggleTheme } = useTheme();
  const { count, increment, decrement, reset } = useCounter();
  const { value, toggle } = useToggle();

  return (
    <>
      <div className="flex items-center justify-center grid gap-4 mt-2">
        <h2 className="text-2xl font-semibold text-center">Theme: {theme}</h2>
      </div>
      <div className="flex items-center justify-center grid gap-4 mt-2">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={toggleTheme}
        >
          Toggle Theme
        </button>
      </div>
      <br />

      <div className="flex items-center justify-center grid gap-4">
        <h2 className="text-2xl font-semibold text-center">Counter: {count}</h2>
      </div>
      <div className="flex items-center justify-center grid gap-4 mt-2">
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={increment}
        >
          +
        </button>{" "}
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={decrement}
        >
          -
        </button>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={reset}
        >
          Reset
        </button>
      </div>
      <br />

      <div className="flex items-center justify-center grid gap-4">
        <h2 className="text-2xl font-semibold text-center">
          {value ? "ON" : "OFF"}
        </h2>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={toggle}
        >
          Toggle
        </button>
      </div>
    </>
  );
};

export default Dashboard;
