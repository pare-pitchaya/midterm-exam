import React from "react";
import { useNotes } from "../hooks/useNote";
import { Link } from "react-router";

export default function NoteItem({ id, title, content }) {
  return (
    <div>
      <article className="flex flex-col justify-between items-start border rounded-lg px-4 py-2.5">
        <span className="flex flex-row gap-80">
          <div>
            <h4>Note</h4>
          </div>
          <div>
            <Link>Edit</Link>
            <button>Delete</button>
          </div>
        </span>
        <h2>Title{title}</h2>
        <p>Content{content}</p>
        <p>Create Date</p>
      </article>
    </div>
  );
}
