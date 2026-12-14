// Molde para crear aplicaciones
class Aplicacion {
    constructor(nombre, desarrollador, tamano) {
        this.nombre = nombre;
        this.desarrollador = desarrollador;
        this.tamano = tamano;
        this.estado = "No instalada";
    }
}

// Lista donde guardamos las aplicaciones
let aplicaciones = [];

const formulario = document.getElementById("formulario");
const lista = document.getElementById("lista");

// Agregar una aplicación
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let desarrollador = document.getElementById("desarrollador").value;
    let tamano = document.getElementById("tamano").value;

    let nueva = new Aplicacion(nombre, desarrollador, tamano);
    aplicaciones.push(nueva);

    mostrarAplicaciones();
    formulario.reset();
});

// Mostrar las aplicaciones
function mostrarAplicaciones() {
    lista.innerHTML = "";

    aplicaciones.forEach(function(app, indice) {
        let tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        tarjeta.innerHTML = `
            <h3>${app.nombre}</h3>
            <p>Desarrollador: ${app.desarrollador}</p>
            <p>Tamaño: ${app.tamano} MB</p>
            <p>Estado: ${app.estado}</p>
            <button onclick="cambiarEstado(${indice})">Cambiar estado</button>
            <button onclick="eliminarAplicacion(${indice})">Eliminar</button>
        `;

        lista.appendChild(tarjeta);
    });
}

// Contar las aplicaciones instaladas
document.getElementById("contar").addEventListener("click", function() {
    let cantidad = aplicaciones.filter(function(app) {
        return app.estado === "Instalada";
    }).length;

    document.getElementById("resultado").textContent =
        "Aplicaciones instaladas: " + cantidad;
});

// Cambiar entre instalada y no instalada
function cambiarEstado(indice) {
    if (aplicaciones[indice].estado === "Instalada") {
        aplicaciones[indice].estado = "No instalada";
    } else {
        aplicaciones[indice].estado = "Instalada";
    }

    mostrarAplicaciones();
}

// Eliminar una aplicación
function eliminarAplicacion(indice) {
    aplicaciones.splice(indice, 1);
    mostrarAplicaciones();
}
