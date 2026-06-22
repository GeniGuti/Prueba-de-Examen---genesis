const btnAgregar = document.getElementById("agregarEncargado");
const contenedor = document.getElementById("encargados-container");

btnAgregar.addEventListener("click", () => {

    const nuevoEncargado = document.createElement("fieldset");

    nuevoEncargado.classList.add("encargado");

    nuevoEncargado.innerHTML = `
        <legend>Datos del Encargado Legal</legend>

        <label>Nombre Completo:</label>
        <input type="text">

        <label>Edad:</label>
        <input type="number">

        <label>Nacionalidad:</label>
        <select id="Nacionalidad">
            <option>Costarricense</option>
            <option>Nicaragüense</option>
            <option>Panameño</option>
            <option>Colombiano</option>
            <option>Argentino</option>
        </select>

        <label>Teléfono:</label>
        <input type="tel">

        <label>Grado de Escolaridad:</label>
        <select>
            <option>Colegio incompleto</option>
            <option>Bachillerato en Educación Media</option>
            <option>Técnico en Educación Media</option>
            <option>Bachillerato Universitario</option>
            <option>Licenciatura</option>
        </select>

        <label>Correo Electrónico:</label>
        <input type="email">
    `;

    contenedor.appendChild(nuevoEncargado);
});

document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Formulario enviado correctamente.");
});