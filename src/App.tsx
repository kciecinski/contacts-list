import Spinner from "./components/Spinner";
import ErrorMessage from "./components/ErrorMessage";
import LoadMoreButton from "./components/LoadMoreButton";
import ContactList from "./components/ContactList";
import { useContacts } from "./hooks/useContacts";
import { useSelectedContacts } from "./hooks/useSelectedContacts";

function App() {
  const {
    contacts,
    isLoading,
    isError,
    error,
    hasNextPage,
    isFetchingNextPage,
    hasData,
    loadMore,
    retry,
  } = useContacts();

  const { selectedCount, toggleSelect, isSelected, sortedContacts } =
    useSelectedContacts(contacts);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (isError && !hasData) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center p-5">
        <ErrorMessage
          message={error?.message || "Failed to load contacts"}
          onRetry={retry}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary p-5">
      <div className="flex flex-col md:flex-row justify-center items-start gap-5 max-w-6xl mx-auto">
        {/* Selected count header */}
        <div className="text-text-primary text-2xl font-bold shrink-0 md:mt-2.5">
          Selected contacts: {selectedCount}
        </div>

        {/* Contact list */}
        <div className="flex-1 w-full md:max-w-xl">
          <ContactList
            contacts={sortedContacts}
            isSelected={isSelected}
            onToggleSelect={toggleSelect}
          />

          {/* Error state for fetching next page */}
          {isError && hasData && (
            <ErrorMessage
              message="Failed to load more contacts"
              onRetry={loadMore}
            />
          )}

          {/* Load more button */}
          {!isError && !isFetchingNextPage && (
            <LoadMoreButton
              onClick={loadMore}
              isLoading={isFetchingNextPage}
              hasMore={hasNextPage}
            />
          )}

          {/* Loading spinner for next page */}
          {isFetchingNextPage && <Spinner />}
        </div>
      </div>
    </div>
  );
}

export default App;
