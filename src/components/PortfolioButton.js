import React from "react";

const PortfolioButton = () => {
  return (
    <div className="text-center mt-8">
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-lg font-medium transition duration-200"
        onClick={() => (window.location.href = "#")}
      >
        View My Portfolio
      </button>
    </div>
  );
};

export default PortfolioButton;
