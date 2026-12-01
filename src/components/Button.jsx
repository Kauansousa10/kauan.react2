import React from "react";

function Button({ texto, tipo = "azul" }) {
  let cor = "bg-blue-600 hover:bg-blue-700";

  if (tipo === "secundario") {
    cor = "bg-gray-500 hover:bg-gray-600";
  }

  return (
    <button className={`${cor} rounded-lg px-4 py-2 text-white`}>
      {texto}
    </button>
  );
}

export default Button;