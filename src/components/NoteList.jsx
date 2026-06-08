import React from "react";
import NoteItem from "./NoteItem";
import { useNotes } from "../hooks/useNote";
import { data } from "react-router";
// import { data } from "react-router";

export default function NoteList() {
  const { data: notes, isLoading, isError } = useNotes();
  const noteArr = notes?.data?.items;
  console.log(noteArr);

  if (isLoading)
    return <p className="text-center text-gray-600">Loading.....</p>;
  if (isError) return <p className="text-center text-red-600">Error!!</p>;
  if (noteArr.length === 0)
    return <p className="text-center">No todos found</p>;
  return (
    <main className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {noteArr.map((note) => (
        <NoteItem key={note.id} {...note} />
      ))}
    </main>
  );
}
