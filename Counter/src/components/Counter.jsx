import React, { useState } from "react";
import { MdRefresh } from "react-icons/md";
import Ripple from "material-ripple-effects";

const Counter = () => {
  const [count, setCount] = useState(0);
  const ripple = new Ripple();

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="w-[300px] h-[420px] flex flex-col justify-center items-center gap-2 shadow-lg shadow-gray-500/50 rounded-md">
      <button
        onMouseDown={(e) => ripple.create(e, "light")}
        onClick={handleReset}
        className="text-3xl text-white self-end mr-8 cursor-pointer hover:rotate-180 duration-500"
      >
        <MdRefresh />
      </button>
      <div className="text-5xl font-medium w-[240px] h-[300px] flex justify-center items-center bg-gradient-to-r from-yellow-100 to-green-200 rounded-lg ">
        {count}
      </div>
      <div className="flex w-full items-center justify-center gap-2 mt-1">
        <button
          onMouseDown={(e) => ripple.create(e, "light")}
          onClick={handleIncrement}
          className="w-[45%] cursor-pointer py-1 text-white font-bold rounded-md text-3xl flex items-center justify-center bg-gray-400"
        >
          +
        </button>
        <button
          onMouseDown={(e) => ripple.create(e, "light")}
          onClick={handleDecrement}
          className="w-[45%] cursor-pointer py-1 text-white font-bold rounded-md text-3xl flex items-center justify-center bg-gray-400"
        >
          -
        </button>
      </div>
    </div>
  );
};

export default Counter;
