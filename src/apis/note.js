import { api } from "./client";

export async function getNotes() {
  //   throw new Error("Error Message"); //TEST ERROR
  //return new Promise((r) => setTimeout(() => r([]), 50000)); //TEST TODO NOT FOUND

  const { data } = await api.get("/notes");
  return data;
}
