import { RiSaveLine } from "@remixicon/react";
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { Bounce, toast, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { MyStore } from "../Context/Context";
import { nanoid } from "nanoid";
import { useEffect } from "react";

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
      // Edit existing note
      const updatedNotes = formData.map((note) =>
        note.id === editingNote.id
          ? { ...note, ...data, id: editingNote.id }
          : note
      );
      setFormData(updatedNotes);
      localStorage.setItem("formData", JSON.stringify(updatedNotes));
      setEditingNote(null); // Clear editing state
    } else {
      // Create new note
      const newNote = { ...data, id: nanoid() };
      const MyData = [...formData, newNote];
      setFormData(MyData);
      localStorage.setItem("formData", JSON.stringify(MyData));
    }

    reset();

    toast.success(
      editingNote
        ? " Note updated successfully!"
        : " Note created successfully!",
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
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition: Zoom,
      });
    }
    if (errors.details) {
      toast.error("⚠️ Enter some details for your note", {
        position: "top-center",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition: Zoom,
      });
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 font-['Helvetica']">
      {/* Form */}
      <div className="w-[80%] mx-auto mt-10 p-8 bg-white rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-2xl font-semibold mb-8 tracking-tight text-gray-800">
          Create New Note
        </h3>
        <form onSubmit={handleSubmit(registerUser, onError)}>
          {/* Title Input */}
          <input
            {...register("title", { required: true })}
            className="w-full md:w-1/2 px-4 py-3 mb-5 rounded-lg bg-gray-50 border border-gray-200 focus:bg-gray-100 focus:outline-none transition-colors"
            type="text"
            placeholder="Enter title (e.g. Title of your notes...)"
            autoFocus
          />
          {/* Optional inline error */}
          {errors.title && (
            <p className="text-red-500 mb-4">⚠️ Title is required</p>
          )}

          {/* Details Input */}
          <textarea
            {...register("details", { required: true })}
            className="block w-full md:w-1/2 px-4 py-3 resize-none bg-gray-50 border border-gray-200 rounded-lg min-h-96 focus:bg-gray-100 focus:outline-none transition-colors"
            placeholder="Write the description of your note..."
          ></textarea>
          {errors.details && (
            <p className="text-red-500 mt-2">⚠️ Details are required</p>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 mt-5 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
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
