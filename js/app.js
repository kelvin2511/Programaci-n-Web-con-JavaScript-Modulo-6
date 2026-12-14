// Arreglo vacío que se llenará de forma asíncrona desde datos/actividades.json
let tareas = [];

// Referencias a los elementos del DOM
const lista = document.querySelector("#lista-tareas");
const formulario = document.querySelector("#form-tarea");
const campoTitulo = document.querySelector("#titulo");
const campoDescripcion = document.querySelector("#descripcion");
const campoPrioridad = document.querySelector("#prioridad");
const aviso = document.querySelector("#aviso");

// ¿Es válido el título? (entre 3 y 80 caracteres)
function esTituloValido(titulo) {
  const limpio = titulo.trim();
  return limpio.length >= 3 && limpio.length <= 80;
}

// Pintar las tareas del arreglo en la pantalla con botones de acción
function renderTareas() {
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas de PHP. Crea la primera.</li>";
    return;
  }

  for (let i = 0; i < tareas.length; i++) {
    const tarea = tareas[i];
    const li = document.createElement("li");
    li.classList.add("tarea");
    if (tarea.estado === "completada") {
      li.classList.add("hecha");
    }
    li.dataset.indice = i;

    const texto = document.createElement("span");
    texto.textContent = `${tarea.titulo} (${tarea.prioridad})`;

    const contenedorBotones = document.createElement("div");
    contenedorBotones.classList.add("acciones-tarea");

    const completar = document.createElement("button");
    completar.textContent = "Completar";
    completar.classList.add("completar");

    const borrar = document.createElement("button");
    borrar.textContent = "Borrar";
    borrar.classList.add("borrar");

    contenedorBotones.append(completar, borrar);
    li.append(texto, contenedorBotones);
    lista.append(li);
  }
}

// Cargar las tareas desde el archivo JSON externo al arrancar
async function cargarTareas() {
  try {
    const respuesta = await fetch("datos/actividades.json");
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el archivo de datos");
    }
    tareas = await respuesta.json();
    renderTareas();
  } catch (error) {
    aviso.textContent = "No se pudieron cargar las tareas. Intenta recargar.";
  }
}

// Evento submit del formulario: crear tarea con validación y aviso
formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  aviso.textContent = "";

  const titulo = campoTitulo.value.trim();
  if (!esTituloValido(titulo)) {
    aviso.textContent = "El título debe tener entre 3 y 80 caracteres.";
    return;
  }

  tareas.push({
    titulo: titulo,
    prioridad: campoPrioridad.value,
    estado: "pendiente",
  });

  renderTareas();
  campoTitulo.value = "";
  campoDescripcion.value = "";
});

// Delegación de eventos en la lista para Completar y Borrar
lista.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li || li.dataset.indice === undefined) return;
  const indice = Number(li.dataset.indice);

  if (e.target.classList.contains("completar")) {
    tareas[indice].estado = "completada";
    renderTareas();
  }

  if (e.target.classList.contains("borrar")) {
    tareas.splice(indice, 1);
    renderTareas();
  }
});

// Funciones auxiliares de consola (Módulo 3)
function crearTarea(titulo, prioridad) {
  if (!esTituloValido(titulo)) {
    console.log("Título no válido: debe tener entre 3 y 80 caracteres.");
    return false;
  }
  tareas.push({
    titulo: titulo.trim(),
    prioridad: prioridad,
    estado: "pendiente",
  });
  renderTareas();
  return true;
}

function contarPendientes() {
  return tareas.filter((t) => t.estado === "pendiente").length;
}

function listar() {
  for (const t of tareas) {
    console.log(`${t.titulo} (${t.prioridad}) - ${t.estado}`);
  }
}

// Arranque asíncrono de la aplicación
cargarTareas();