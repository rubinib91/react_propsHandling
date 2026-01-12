const Counter = ({ count, increment, decrement }) => {
  return (
    <div className="p-5 border rounded-xl bg-white ">
      <p className="text-lg mt-4 ">
        <span className="font-semibold">Number</span> {count}
      </p>

      <div className="flex gap-4 mt-4">
        <button onClick={decrement} className="h-10 w-40 bg-red-500 text-white rounded">
          Subtract
        </button>

        <button onClick={increment} className="h-10 w-40 bg-green-500 text-white rounded"> Add
        </button>
      </div>
    </div>
  );
};

export default Counter;
