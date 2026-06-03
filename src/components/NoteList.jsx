import React from "react";
import NoteItem from "./NoteItem";
import { useNotes } from "../hooks/useNote";
// import { data } from "react-router";

export default function NoteList() {
  const { data: notes, isLoading, isError } = useNotes();
  console.log(notes);

  if (isLoading)
    return <p className="text-center text-gray-600">Loading.....</p>;
  if (isError) return <p className="text-center text-red-600">Error!!</p>;
  if (notes.length === 0) return <p className="text-center">No todos found</p>;
  return (
    <div>
      <NoteItem />
    </div>
  );
}
