import React from "react";

function Card(props) {
  return (
    <div className="w-[350px] bg-white border border-gray-200 rounded-lg shadow-md flex flex-col items-center overflow-hidden">
      <img
        src={
          "https://images.tv9hindi.com/wp-content/uploads/2023/08/bhole-1.webp"
        }
        alt="Example"
        style={{ width: "100%", height: "200px", border: "2px solid black"}}
        className="rounded-lg"
      />
      <h1 className="title font-bold text-m mt-2">{props.title}</h1>
      <p className="desc text-sm"> {props.desc} </p>
    </div>
  );
}

export default Card;
