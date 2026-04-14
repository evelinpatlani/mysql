// crearPlanta.js

 const API_URL = "http://localhost:3300/api/plantas";

    // Obtener plantas
    async function obtenerPlantas() {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();

        const lista = document.getElementById("lista-plantas");
        lista.innerHTML = "";

        data.planta.forEach(planta => {
          const li = document.createElement("li");
          li.textContent = `${planta.nombre_comun} (${planta.nombre_cientifico})`;
          lista.appendChild(li);
        });
      } catch (error) {
        console.error("Error:", error);
      }
    }

    // Crear planta
    async function crearPlanta(event) {
      event.preventDefault();

      const nombre_comun = document.getElementById("nombre_comun").value;
      const nombre_cientifico = document.getElementById("nombre_cientifico").value;
      const descripcion = document.getElementById("descripcion").value;

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ nombre_comun, nombre_cientifico, descripcion })
        });

        const data = await response.json();
        console.log("Creado:", data);
        alert("Planta creada correctamente");

        document.getElementById("formPlanta").reset();
        obtenerPlantas();
      } catch (error) {
        console.error("Error:", error);
      }
    }

    document.getElementById("formPlanta").addEventListener("submit", crearPlanta);

    // Cargar plantas al iniciar
    obtenerPlantas();