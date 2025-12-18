import React from "react";

type ErrorMessageProps = {
  message: string;
  onRetry: () => void;
};

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-8 px-4 bg-bg-error rounded-default my-4">
      <div className="text-error-text text-lg font-medium mb-4">{message}</div>
      <button
        onClick={onRetry}
        className="px-6 py-2 bg-error text-white rounded-default hover:bg-error-hover transition-colors duration-default font-medium"
      >
        Try Again
      </button>
    </div>
  );
}

export default ErrorMessage;
