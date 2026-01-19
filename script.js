const boton = document.getElementById('miBoton');
const imagen = document.getElementById('dog-image');

async function obtenerPerrito() {
    try {
        // 1. Pedimos la información a la Dog API
        const respuesta = await fetch('https://dog.ceo/api/breeds/image/random');
        const datos = await respuesta.json();

        // 2. Extraemos la URL de la imagen del JSON (datos.message)
        const urlImagen = datos.message;

        // 3. Mostramos la imagen en nuestro HTML
        imagen.src = urlImagen;
        imagen.style.display = 'block'; // La hacemos visible

    } catch (error) {
        console.error("Error al obtener el perrito:", error);
        alert("No pudimos conectar con la API de perritos :(");
    }
}

// Evento al hacer clic
boton.addEventListener('click', obtenerPerrito);

// Cargar uno automáticamente al abrir la página
obtenerPerrito();


// Escuchar el clic para activar la función
boton.addEventListener('click', obtenerUsuarios);

