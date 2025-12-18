import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchContacts } from "../api";

export function useContactsQuery() {
  return useInfiniteQuery({
    queryKey: ["contacts"],
    queryFn: ({ pageParam = 0 }) => fetchContacts(pageParam),
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    initialPageParam: 0,
  });
}
