import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getNotes, createNote, editNote, deleteNote } from "../apis/note";

export function useNotes() {
  return useQuery({
    queryKey: ["notes", "list"],
    queryFn: getNotes,
    //staleTime: Infinity, //Use memory in browser if want to see data in other browser you must to refresh or set staleTime
    staleTime: 100000,
  });
}
export function useCreateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}
export function useEditNote(id) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editNote,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}
export function useDeleteNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ["notes", "list"] });
    },
  });
}
