import { useCallback, useMemo } from "react";
import { useContactsQuery } from "../queries/useContactsQuery";

export function useContacts() {
  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useContactsQuery();

  // Flatten all pages into a single array of contacts
  const contacts = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.flatMap((page) => page.contacts);
  }, [data?.pages]);

  const handleLoadMore = useCallback(() => {
    fetchNextPage();
  }, [fetchNextPage]);

  const handleRetry = useCallback(() => {
    refetch();
  }, [refetch]);

  return {
    contacts,
    isLoading,
    isError,
    error,
    hasNextPage: hasNextPage ?? false,
    isFetchingNextPage,
    hasData: !!data,
    loadMore: handleLoadMore,
    retry: handleRetry,
  };
}
