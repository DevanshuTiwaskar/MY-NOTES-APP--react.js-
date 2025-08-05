import React, { useContext } from "react";
import { MyStore } from "../Context/Context";

const Nav = () => {
  const { setPage } = useContext(MyStore);

  return (
    <div className="w-full bg-gray-50 font-['Helvetica']">
      <nav className="w-[80%] mx-auto flex justify-between items-center bg-white shadow-sm py-4 px-6 rounded-b-lg">
        <h3 className="text-blue-600 text-3xl font-bold">MY NOTES</h3>
        <div className="navlinks flex gap-4">
          <button
            onClick={() => setPage("home")}
            className="bg-white hover:bg-blue-500 hover:text-white transition-all duration-300 font-semibold text-blue-500 px-4 py-2 rounded-md border border-blue-500 flex items-center gap-1"
          >
            <i className="ri-home-line"></i>
            Home
          </button>
          <button
            onClick={() => setPage("form")}
            className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 font-semibold text-white px-4 py-2 rounded-md flex items-center gap-1"
          >
            <i className="ri-add-line"></i>
            Create New Note
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
