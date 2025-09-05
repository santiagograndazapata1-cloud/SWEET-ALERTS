// Modo estricto
"use strict";

// 🔗 Referencia a elementos del DOM
const getEl = (id) => document.getElementById(id);
const btnMsgExito = getEl("btnMsgExito");
const btnMsgError = getEl("btnMsgError");
const btnMsgConfirmacion = getEl("btnMsgConfirmacion");

// SweetAlert - Éxito
const sweetAlertExito = (message, fontSize) => {
  Swal.fire({
    position: "center",
    width: "200px",
    heightAuto: false,
    showConfirmButton: false,
    background: "#abebc6",
    icon: "success",
    iconColor: "green",
    color: "green",
    timer: 1300,
    html: `<div style="font-size: ${fontSize}; text-align: center;">${message}</div>`
  });
};

// SweetAlert - Error
const sweetAlertError = (message, fontSize) => {
  Swal.fire({
    position: "center",
    width: "200px",
    heightAuto: false,
    showConfirmButton: false,
    background: "#e6b0aa",
    icon: "error",
    iconColor: "red",
    color: "red",
    timer: 1300,
    html: `<div style="font-size: ${fontSize}; text-align: center;">${message}</div>`
  });
};

// SweetAlert - Confirmación
const sweetAlertConfirmacion = (mensaje, tamanoTitulo, callback) => {
  Swal.fire({
    title: mensaje,
    position: "center",
    width: "300px",
    heightAuto: false,
    background: "#f9e79f",
    icon: "warning",
    iconColor: "#f39c12",
    color: "orange",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Aceptar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      callback(true);
    } else {
      callback(false);
    }
  });
};

// 🧪 Alerta general para pruebas
const alerta = () => {
  alert("En construcción");
};

// Programa principal

btnMsgExito.addEventListener("click", () => {
  sweetAlertExito("Operación exitosa", "1.1em");
});

btnMsgError.addEventListener("click", () => {
  sweetAlertError("Faltan datos", "1.1em");
});

btnMsgConfirmacion.addEventListener("click", () => {
  sweetAlertConfirmacion("¿Estás seguro de continuar?", "1.2em", (confirmado) => {
    if (confirmado) {
      alert("Acción confirmada");
    } else {
      alert("Acción cancelada");
    }
  });
});
