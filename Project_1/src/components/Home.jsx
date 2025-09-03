import React from "react";

function Home() {
  return (
    <div className="flex flex-wrap justify-between items-center w-[1050px] mx-auto mt-15 px-12 rounded-sm">
      <div className="content w-[40%] flex flex-col item-start gap-4">
        <h1 className="text-6xl font-bold uppercase">
          Your feet deserve the best
        </h1>
        <p className="text-gray-800">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit
          assumenda maxime temporibus labore nemo ab aut enim.
        </p>
        <div className="btns flex gap-4">
          <button className="bg-red-600 py-1.5 px-4 rounded-sm font-medium text-white cursor-pointer hover:bg-red-700 transition duration-400">
            Shop Now
          </button>
          <button className="py-1 px-4 rounded-sm font-medium text-gray-800 border-1 cursor-pointer hover:bg-gray-200 transition duration-400">
            Category
          </button>
        </div>
        <div className="availabel">
          <p>Also Available On</p>
          <div className="icons flex">
            <img
              style={{ width: "40px", height: "40px" }}
              src="https://i.pinimg.com/originals/aa/70/8d/aa708d1f97a04f6f5a208213f89e1e67.png"
              alt="flipkart"
            />
            <img
              style={{ width: "40px", height: "40px" }}
              src="https://static.vecteezy.com/system/resources/previews/050/816/809/non_2x/amazon-transparent-icon-free-png.png"
              alt="amazon"
            />
          </div>
        </div>
      </div>
      <div className="image ">
        <img
          className="drop-shadow-lg"
          style={{ width: "400px", height: "400px" }}
          src="https://static.vecteezy.com/system/resources/previews/021/275/832/non_2x/running-shoes-illustration-with-fire-shape-yellow-and-red-isolated-on-transparan-background-free-png.png"
          alt=""
        />
      </div>
    </div>
  );
}

export default Home;
