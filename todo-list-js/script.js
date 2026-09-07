   // ============================================================
    //  TP CLASE 13 — LISTA DE TAREAS
    //  Completá los TODO. Probá en el navegador y mirá la consola (F12).
    // ============================================================

    let input    = document.querySelector("#nuevaTarea");
    let boton     = document.querySelector("#agregar");
    let lista     = document.querySelector("#lista");
    let contador  = document.querySelector("#contador");

    function actualizarContador() {
      const pendientes =  Array.from(lista.children).filter(function(li){
        return !li.classList.contains("hecha")
      })
      contador.textContent = "Tareas pendientes: " + pendientes.length;
    }
      


    boton.addEventListener("click", function () {
      let texto = input.value;   // lo que escribió el usuario
      if (texto==="") return;

      let li = document.createElement("li");
      li.textContent= texto;
      lista.appendChild(li);

      let eliminar = document.createElement("button")
      eliminar.textContent= "❌"
      eliminar.classList.add("eliminar")
      li.appendChild(eliminar);

      li.addEventListener("click", function(){
        li.classList.toggle("hecha");
        actualizarContador(); 
      });

      eliminar.addEventListener("click", function(e){
        e.stopPropagation();
        li.remove();
        actualizarContador(); 
      })

      input.value = "";          // limpiar el input
      actualizarContador();      // refrescar el contador
    });
    

    input.addEventListener("keydown", function(e){
      if(e.key === "Enter") boton.click();
    });

