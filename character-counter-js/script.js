const texto = document.querySelector("#texto");
const caracteres = document.querySelector("#caracteres");
const palabras = document.querySelector("#palabras");
const sinEspacio = document.querySelector("#sinEspacios");
const restante= document.querySelector("#restantes");
const boton = document.querySelector("#eliminar");
const progreso = document.querySelector("#barraProgreso")



const limite = 200;

function actualizar() {
    console.log (texto.value);

    caracteres.textContent = texto.value.length;
    const t = texto.value.trim(); 

    sinEspacio.textContent = texto.value.replaceAll(" ", "").length;

    restante.textContent = limite - texto.value.length;
    
    progreso.style.width = Math.min(texto.value.length / limite * 100 , 100) + "%";

    if (t==="") {
        palabras.textContent = 0;
    } else {
        palabras.textContent = t.split(/\s+/).length
    };


    if (texto.value.length>limite) {
        restante.classList.add("excedido");
        restante.parentElement.classList.add("excedido");
        progreso.classList.add("barra-excedida");
    } else {
        restante.classList.remove("excedido");
        restante.parentElement.classList.remove("excedido");
        progreso.classList.remove("barra-excedida");
    };

    
    
};


texto.addEventListener("input", actualizar);

boton.addEventListener("click" , function(){
    texto.value= "";
    actualizar ();
});