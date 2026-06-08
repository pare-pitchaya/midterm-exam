import React from "react";
import { useCreateNote } from "../hooks/useNote";
import { Link, useNavigate } from "react-router";
import { useState } from "react";

export default function CreateNoteElement() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const create = useCreateNote();
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    create.mutate({ title, content });
    navigate("/");
  };

  return (
    <form
      action=""
      className="border rounded-lg p-4 flex flex-col gap-4"
      onSubmit={handleSubmit}
    >
      <label>Title</label>
      <input
        type="text"
        className="outline-none border rounded-lg px-3 py-1.5"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <label>Content</label>
      <input
        type="text"
        className="outline-none border rounded-lg px-3 py-5"
        onChange={(e) => setContent(e.target.value)}
        value={content}
      />

      <div className="flex gap-4">
        <button
          className="border py-2 rounded-lg bg-green-300 px-4 w-full disabled:opacity-50"
          disabled={title.trim() === ""}
        >
          SAVE
        </button>
        <Link
          to="/"
          className="border py-2 rounded-lg bg-gray-300 px-4 w-full text-center"
        >
          CANCEL
        </Link>
      </div>
    </form>
  );
}
