import React, { useContext } from "react";
import { MyStore } from "../Context/Context";
import { RiDeleteBinLine, RiPencilLine } from "@remixicon/react";

const HomePage = () => {
  const { setPage, formData, deleteNote, setEditingNote } = useContext(MyStore);

  return (
    <div className="bg-gray-50 min-h-screen px-4 sm:px-6 lg:px-10 py-8">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-800">
          All Notes
        </h3>

        {formData?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 bg-white rounded-lg border border-gray-200 text-center px-4">
            <i className="ri-file-list-3-line text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-gray-700 text-lg sm:text-xl font-medium">
              No Records Found
            </h3>
            <p className="text-gray-500 text-sm mt-2">
              Create your first Notes to get started
            </p>
            <button
              onClick={() => setPage("form")}
              className="mt-6 bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white font-semibold px-6 py-2 rounded-md"
            >
              Create New Note
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {formData.map((val, index) => (
              <div
                key={index}
                className="note-card bg-white border border-blue-100 hover:border-blue-300 transition-all duration-300 rounded-lg shadow-sm hover:shadow-md p-6 flex flex-col justify-between"
              >
                <div className="mb-4">
                  <h3 className="text-lg sm:text-xl font-medium text-gray-800 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-gray-600">{val.details}</p>
                </div>

                <div className="flex gap-4 items-center justify-end">
                  <button
                    onClick={() => {
                      setEditingNote(val);
                      setPage("form");
                    }}
                    className="w-8 h-8 text-blue-500 flex items-center justify-center bg-blue-50 hover:bg-blue-100 rounded-full"
                  >
                    <RiPencilLine />
                  </button>

                  <button
                    onClick={() => deleteNote(val.id)}
                    className="w-8 h-8 text-red-500 flex items-center justify-center bg-red-50 hover:bg-red-100 rounded-full hover:scale-105 transition-transform"
                  >
                    <RiDeleteBinLine />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
