// Custom Hook (useCounter):
import useCounter from "../hooks/useCounter";

const Counter1 = () => {
  const { count, increment, decrement, reset } = useCounter(0);

  return (
    <>
      <div className="border-2 m-4 p-2 mr-165">
        <h1 className="text-2xl font-bold">Custom Hook: Counter</h1>
        <h2 className="text-2xl my-4 ml-30">{count}</h2>

        <button
          className="bg-indigo-500 text-white px-4 py-2 mr-2 rounded"
          onClick={increment}
        >
          Increment
        </button>

        <button
          className="bg-indigo-500 text-white px-4 py-2 mr-2 rounded"
          onClick={decrement}
        >
          Decrement
        </button>

        <button
          className="bg-indigo-500 text-white px-4 py-2 mr-2 rounded"
          onClick={reset}
        >
          Reset
        </button>
      </div>
    </>
  );
};

export default Counter1;
