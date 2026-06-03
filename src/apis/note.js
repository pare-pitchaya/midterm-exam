import { api } from "./client";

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
// export async function updateTodo({ id, ...body }) {
//   const { data } = await api.patch(`/todos/${id}`, body);
//   return data;
// }

// export async function deleteTodo(id) {
//   const { data } = await api.delete(`/todos/${id}`);
//   return data;
// }
