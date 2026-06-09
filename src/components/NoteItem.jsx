import React from "react";
import { useNotes } from "../hooks/useNote";
import { Link } from "react-router";
import { formatDate } from "../utils/formatDate";
import { NotebookPen } from "lucide-react";
import { PenLine } from "lucide-react";
import DeleteNoteButton from "./buttons/DeleteNoteButton";

export default function NoteItem({ id, title, content, updatedAt }) {
  return (
    <div className="flex flex-col gap-3 border border-gray-400 p-4 border-l-4 border-l-green-700 rounded-lg">
      <article>
        <span className="flex-1">
          <div className="flex justify-between">
            <h4 className="flex items-center gap-2 text-sm text-green-800 font-extrabold">
              <NotebookPen size={20} />
              Note
            </h4>
            <div className="flex gap-4">
              <Link
                to={`/notes/${id}/edit`}
                className="border border-gray-300 rounded-lg p-2"
              >
                <PenLine size={20} />
              </Link>
              <DeleteNoteButton noteId={id} />
            </div>
          </div>
        </span>
        <h2 className="font-bold text-lg">{title}</h2>
        <p className="text-gray-600">{content}</p>
        <small>Updated {formatDate(updatedAt)}</small>
      </article>
    </div>
  );
}
