import { api } from "./client";

// const user = {id: "9adc93d6-0f6f-40f1-8c23-ea31ef383926"}

// export const getNoteApi = () => {
//   return api.get(`/users/${user.id}/notes`);
// };

export async function getNotes() {
  //   throw new Error("Error Message"); //TEST ERROR
  //return new Promise((r) => setTimeout(() => r([]), 50000)); //TEST TODO NOT FOUND

  const { data } = await api.get("/notes");
  return data;
}
export async function createNote(newNote) {
  const { data } = await api.post("/notes", newNote);
  return data;
}
export async function editNote({ id, ...body }) {
  const { data } = await api.patch(`/notes/${id}`, body);
  return data;
}

export async function deleteNote(noteId) {
  const { data } = await api.delete(`/notes/${noteId}`);
  return data;
}
