import React from "react";

function Badge({ texto, tipo = "azul" }) {
  let cor = "bg-blue-100 text-blue-700";

  if (tipo === "verde") {
    cor = "bg-green-100 text-green-700";
  }

  return <span className={`${cor} rounded-full px-3 py-1 text-sm`}>{texto}</span>;
}

export default Badge;