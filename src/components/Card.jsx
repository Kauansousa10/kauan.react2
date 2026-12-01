import React from "react";

function Card({ titulo, children }) {
  return (
    <div className="mb-5 rounded-xl bg-white p-5 shadow">
      <h2 className="mb-4 text-xl font-bold">{titulo}</h2>
      {children}
    </div>
  );
}

export default Card;