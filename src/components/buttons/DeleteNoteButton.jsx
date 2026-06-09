import { Trash2 } from "lucide-react";
import React from "react";
import { useDeleteNote } from "../../hooks/useNote";

export default function DeleteNoteButton({ noteId }) {
  const { mutate, isPending } = useDeleteNote();
  function handleDeleteNote() {
    const isConfirm = confirm("Confirm Delete?");
    if (!isConfirm) return;
    mutate(noteId);
    console.log("isConfirm", isConfirm);
  }
  return (
    <div>
      <button
        disabled={isPending}
        onClick={handleDeleteNote}
        className={`border border-gray-300 rounded-lg p-2 text-red-500 ${
          isPending ? "text-gray-300" : "text-black"
        }`}
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
}
