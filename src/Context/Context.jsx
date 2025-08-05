import React, { createContext, useState } from "react";

export const MyStore = createContext();

const Context = ({ children }) => {

const [editingNote, setEditingNote] = useState(null);
const startEditing = (note) => {
  setEditingNote(note); 
  setPage("form");
};


  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("formData");
    return saved ? JSON.parse(saved) : [];
  });

  const [page, setPage] = useState("home");



  const deleteNote = (id) => {
  const updatedNotes = formData.filter(note => note.id !== id);
  setFormData(updatedNotes);
  localStorage.setItem("formData", JSON.stringify(updatedNotes));
};


  return (
    <MyStore.Provider value={{ page, setPage, formData, setFormData , deleteNote, editingNote, setEditingNote,startEditing  }}>
      {children}
    </MyStore.Provider>
  );
};

export default Context;
