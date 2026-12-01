import React from "react";

function Input({ label, placeholder }) {
  return (
    <div className="mb-4">
      <label className="mb-2 block font-medium">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 p-3"
      />
    </div>
  );
}

export default Input;