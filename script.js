
function agregarTarea() {
    let nuevoTareaTexto= document.getElementById("nuevaTarea").value;
    if (nuevoTareaTexto==="") {
        alert("por favor ingrese un texto")
        return;
        
    }
    let nuevaTarea = document.createElement("li") ;
    nuevaTarea.textContent = nuevoTareaTexto + " ";

    let botonEliminar = document.createElement("button")
    botonEliminar.textContent= "Eliminar"
    botonEliminar.onclick=function(){nuevaTarea.remove()}

    nuevaTarea.appendChild(botonEliminar)
    document.getElementById("listaTareas").appendChild(nuevaTarea)
    document.getElementById("nuevaTarea").value= "";
}







