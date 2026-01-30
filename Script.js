// Declarar un arreglo con 5 ciudades
const ciudades = [
    "Madrid",
    "Barcelona",
    "Valencia",
    "Sevilla",
    "Bilbao"
];

// Mostrar cada ciudad en consola usando forEach
console.log("Lista de ciudades (consola):");
ciudades.forEach((ciudad, index) => {
    console.log(`${index + 1}. ${ciudad}`);
});

// Obtener referencias a elementos del DOM
const showCitiesBtn = document.getElementById('showCitiesBtn');
const citiesContainer = document.getElementById('citiesContainer');
const citiesList = document.getElementById('citiesList');

// Función para mostrar las ciudades en la página
function mostrarCiudades() {
    // Limpiar la lista si ya tiene elementos
    citiesList.innerHTML = '';
    
    // Crear elementos de lista para cada ciudad
    ciudades.forEach(ciudad => {
        // Crear elemento li
        const listItem = document.createElement('li');
        
        // Crear icono
        const icon = document.createElement('i');
        icon.className = 'fas fa-map-marker-alt';
        
        // Crear texto
        const ciudadTexto = document.createTextNode(ciudad);
        
        // Agregar icono y texto al elemento li
        listItem.appendChild(icon);
        listItem.appendChild(ciudadTexto);
        
        // Agregar el li a la lista
        citiesList.appendChild(listItem);
    });
    
    // Mostrar el contenedor de ciudades
    citiesContainer.classList.remove('hidden');
    
    // Cambiar el texto del botón después de mostrar las ciudades
    showCitiesBtn.innerHTML = '<i class="fas fa-check"></i> Lista Mostrada';
    showCitiesBtn.disabled = true;
    showCitiesBtn.style.background = 'linear-gradient(to right, #27ae60, #229954)';
    showCitiesBtn.style.cursor = 'default';
    
    // Mostrar mensaje en consola
    console.log('Ciudades mostradas en el DOM correctamente.');
    
    // Ejemplo adicional de manipulación del DOM: agregar un mensaje
    const mensaje = document.createElement('p');
    mensaje.textContent = `Total: ${ciudades.length} ciudades mostradas`;
    mensaje.style.marginTop = '15px';
    mensaje.style.fontStyle = 'italic';
    mensaje.style.color = '#7f8c8d';
    citiesContainer.appendChild(mensaje);
}

// Ejemplo de uso del BOM: mostrar información del navegador en consola
console.log("Información del navegador (BOM):");
console.log(`Ancho de pantalla: ${window.screen.width}px`);
console.log(`Alto de pantalla: ${window.screen.height}px`);
console.log(`URL actual: ${window.location.href}`);
console.log(`Navegador: ${navigator.userAgent}`);

// Agregar evento al botón
showCitiesBtn.addEventListener('click', mostrarCiudades);

// Ejemplo adicional de manipulación del DOM al cargar la página
window.addEventListener('load', () => {
    // Agregar un mensaje de bienvenida
    const welcomeMsg = document.createElement('div');
    welcomeMsg.className = 'welcome-msg';
    welcomeMsg.innerHTML = `
        <h3><i class="fas fa-lightbulb"></i> ¡Bienvenido!</h3>
        <p>Esta página muestra ejemplos prácticos de DOM y BOM en JavaScript.</p>
    `;
    welcomeMsg.style.backgroundColor = '#e8f4fc';
    welcomeMsg.style.padding = '15px';
    welcomeMsg.style.borderRadius = '8px';
    welcomeMsg.style.marginTop = '20px';
    welcomeMsg.style.borderLeft = '4px solid #3498db';
    
    // Insertar después del encabezado
    const header = document.querySelector('header');
    header.parentNode.insertBefore(welcomeMsg, header.nextSibling);
    
    console.log('Página cargada correctamente.');
});