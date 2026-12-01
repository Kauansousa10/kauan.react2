import React from "react";

function Alert({ texto, tipo = "sucesso" }) {
  let cor = "bg-green-100 text-green-800";

  if (tipo === "erro") {
    cor = "bg-red-100 text-red-800";
  } else if (tipo === "aviso") {
    cor = "bg-yellow-100 text-yellow-800";
  }

  return <div className={`${cor} rounded-lg p-3`}>{texto}</div>;
}

export default Alert;