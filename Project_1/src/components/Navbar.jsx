function Navbar() {
  return (
    <div className="w-[1280px] max-width-[1280px] mx-auto h-[60px] px-2 bg-gray-400 flex justify-center items-center rounded-b-sm">
      <nav className="flex justify-between items-center p-1 w-full m-0">
        <div className="logo">
          <img
            style={{ width: "90px", height: "90px" }}
            src="https://pngfre.com/wp-content/uploads/nike-logo-18-1024x1024.png"
            alt="Logo"
          />
        </div>

        <ul className="flex gap-4 text-lg font-sm list-none cursor-pointer font-poppins font-medium">
          <li className="hover:text-red-700 transition duration-400">Menu</li>
          <li className="hover:text-red-700 transition duration-400">Location</li>
          <li className="hover:text-red-700 transition duration-400">About</li>
          <li className="hover:text-red-700 transition duration-400">Contact</li>
        </ul>

        <button className="py-1.5 px-4 bg-red-500 text-white rounded-sm font-medium cursor-pointer hover:bg-red-600 transition duration-400">
          Login
        </button>
      </nav>
    </div>
  );
}

export default Navbar;
