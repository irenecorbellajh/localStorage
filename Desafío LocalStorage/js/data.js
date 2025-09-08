const dataSpan = document.getElementById("data");
const dato = localStorage.getItem("dato");

if (dato) {
    dataSpan.textContent = dato;
} else {
    dataSpan.textContent = "No hay dato guardado";
}