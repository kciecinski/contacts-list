import React from "react";

function Spinner() {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="animate-spin rounded-full h-10 w-10 border-4 border-accent-light border-t-accent"></div>
    </div>
  );
}

export default Spinner;
