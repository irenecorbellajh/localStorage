localStorage.setItem("nombre", "Juan Pérez"); 
localStorage.setItem("edad", "30");
localStorage.setItem("ciudad", "Madrid");

const nombre = localStorage.getItem("nombre");
const edad = localStorage.getItem("edad");
const ciudad = localStorage.getItem("ciudad");
console.log(`Nombre: ${nombre}, Edad: ${edad}, Ciudad: ${ciudad}`);
localStorage.removeItem("edad");
const edadEliminada = localStorage.getItem("edad");
console.log(`Edad después de eliminar: ${edadEliminada}`);
localStorage.clear();
const nombreDespuésDeLimpiar = localStorage.getItem("nombre");
console.log(`Nombre después de limpiar: ${nombreDespuésDeLimpiar}`);

const inputText = document.getElementById("inputText");
const buttonText = document.getElementById("buttonText");

buttonText.addEventListener("click", () => {
    const valor = inputText.value;
    if (valor.trim() !== "") {
        localStorage.setItem("dato", valor);
        alert("Dato guardado correctamente.");
        inputText.value = "";
    } else {
        alert("Por favor, ingresa un valor válido");
    }
});