import React from "react";

const Button = ({ text, isOutline, type, onClick }) => {
  return (
    <div>
      <button
        className={
          isOutline
            ? "mx-w-220px w-[230px] cursor-pointer bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-all duration-300"
            : "mx-w-220px w-[230px] cursor-pointer bg-transparent hover:bg-blue-300 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded transition-all duration-300"
        }
        type={type}
        onClick={onClick}
      >
        {text}
      </button>
    </div>
  );
};

export default Button;
