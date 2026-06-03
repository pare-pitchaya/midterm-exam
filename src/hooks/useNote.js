import { useQuery } from "@tanstack/react-query";
import { getNotes } from "../apis/note";

export function useNotes() {
  return useQuery({
    queryKey: ["notes"],
    queryFn: getNotes,
    //staleTime: Infinity, //Use memory in browser if want to see data in other browser you must to refresh or set staleTime
    // staleTime: 100000,
  });
}
