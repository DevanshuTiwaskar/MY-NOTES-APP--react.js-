import { RiSaveLine } from "@remixicon/react";
import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Bounce, toast, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { MyStore } from "../Context/Context";
import { nanoid } from "nanoid";

const NoteForm = () => {
  const { setPage, formData, setFormData, editingNote, setEditingNote } =
    useContext(MyStore);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const registerUser = (data) => {
    if (editingNote) {
      const updatedNotes = formData.map((note) =>
        note.id === editingNote.id ? { ...note, ...data } : note
      );
      setFormData(updatedNotes);
      localStorage.setItem("formData", JSON.stringify(updatedNotes));
      setEditingNote(null);
    } else {
      const newNote = { ...data, id: nanoid() };
      const MyData = [...formData, newNote];
      setFormData(MyData);
      localStorage.setItem("formData", JSON.stringify(MyData));
    }

    reset();

    toast.success(
      editingNote
        ? "Note updated successfully!"
        : "Note created successfully!",
      {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      }
    );

    setTimeout(() => {
      setPage("home");
    }, 1500);
  };

  useEffect(() => {
    if (editingNote) {
      reset({
        title: editingNote.title,
        details: editingNote.details,
      });
    }
  }, [editingNote, reset]);

  const onError = (errors) => {
    if (errors.title) {
      toast.error("⚠️ Enter a title for your note", {
        position: "top-center",
        autoClose: 4000,
        theme: "light",
        transition: Zoom,
      });
    }
    if (errors.details) {
      toast.error("⚠️ Enter some details for your note", {
        position: "top-center",
        autoClose: 4000,
        theme: "light",
        transition: Zoom,
      });
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 font-['Helvetica'] px-4 py-10">
      <div className="max-w-screen-lg mx-auto p-6 sm:p-10 bg-white rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-xl sm:text-2xl font-semibold mb-8 tracking-tight text-gray-800">
          {editingNote ? "Update Note" : "Create New Note"}
        </h3>

        <form
          onSubmit={handleSubmit(registerUser, onError)}
          className="flex flex-col gap-4"
        >
          <div>
            <input
              {...register("title", { required: true })}
              className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-gray-100 focus:outline-none transition-colors"
              type="text"
              placeholder="Enter title (e.g. Title of your notes...)"
              autoFocus
            />
            {errors.title && (
              <p className="text-red-500 mt-1 text-sm">⚠️ Title is required</p>
            )}
          </div>

          <div>
            <textarea
              {...register("details", { required: true })}
              className="w-full min-h-[300px] px-4 py-3 resize-none bg-gray-50 border border-gray-200 rounded-lg focus:bg-gray-100 focus:outline-none transition-colors"
              placeholder="Write the description of your note..."
            ></textarea>
            {errors.details && (
              <p className="text-red-500 mt-1 text-sm">
                ⚠️ Details are required
              </p>
            )}
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 mt-4 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium w-full sm:w-fit"
          >
            <RiSaveLine />
            {editingNote ? "Update Note" : "Create Note"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NoteForm;
