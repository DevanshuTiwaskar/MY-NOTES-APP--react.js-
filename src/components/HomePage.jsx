import React, { useContext } from "react";
import { MyStore } from "../Context/Context";
import { RiDeleteBinLine, RiPencilLine, RiPencilRulerLine } from "@remixicon/react";

const HomePage = () => {
  const { setPage, formData, deleteNote,setEditingNote } = useContext(MyStore);

  return (
    <div className="bg-gray-50">
      <div className="main w-full min-h-screen">
        <div className="px-10 Notes w-[80%] mx-auto">
          <h3 className="capitalize text-2xl font-semibold mb-5 mt-10 tracking-tight text-gray-800">
            All Notes
          </h3>

          {formData?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-white rounded-lg border border-gray-200">
              <i className="ri-file-list-3-line text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-gray-700 text-xl font-medium">
                No Records Found
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Create your first Notes to get started
              </p>
              <a
                onClick={() => setPage("form")}
                className="mt-6 bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white font-semibold px-6 py-2 rounded-md"
              >
                Create New Note
              </a>
            </div>
          ) : (
            formData.map((val, index) => {
              {
                console.log("homepage data =>", val);
              }

              return (
                <div
                  key={index}
                  className="note-card w-full sm:w-fit items-center py-4 mb-4 px-6 gap-20 bg-white border border-blue-100 hover:border-blue-300 transition-all duration-300 flex justify-between rounded-lg shadow-sm hover:shadow-md"
                >
                  <div className="flex gap-4 text-gray-800 items-start flex-col w-full">
                    <h3 className="text-2xl font-medium text-gray-800">
                      {val.title}
                    </h3>
                    <p className="text-sm text-gray-600">{val.details}</p>
                  </div>

                  <div className="flex gap-4 items-center">
                    <button
                      onClick={() => {
                        setEditingNote(val); // set note to edit
                        setPage("form"); // go to form
                      }}
                      className="w-8 h-8 text-blue-500 flex items-center justify-center bg-red-50 hover:bg-blue-100 rounded-full ri-delete-bin-line"
                    >
                      <RiPencilLine />
                    </button>

                    <button
                      onClick={() => deleteNote(val.id)}
                      className="hover:scale-105 transition-transform"
                    >
                      <div className="w-8 h-8 text-red-500 flex items-center justify-center bg-red-50 hover:bg-red-100 rounded-full ri-delete-bin-line">
                        <RiDeleteBinLine />
                      </div>

                      <i></i>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
