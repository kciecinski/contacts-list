import React from "react";

type LoadMoreButtonProps = {
  onClick: () => void;
  isLoading: boolean;
  hasMore: boolean;
};

function LoadMoreButton({ onClick, isLoading, hasMore }: LoadMoreButtonProps) {
  if (!hasMore) {
    return (
      <div className="text-center py-6 text-text-muted">
        No more contacts to load
      </div>
    );
  }

  return (
    <div className="flex justify-center py-6">
      <button
        onClick={onClick}
        disabled={isLoading}
        className="px-8 py-3 bg-accent text-white rounded-default hover:bg-accent-hover 
                   transition-colors duration-default font-medium disabled:opacity-50 
                   disabled:cursor-not-allowed"
      >
        {isLoading ? "Loading..." : "Load More"}
      </button>
    </div>
  );
}

export default LoadMoreButton;
