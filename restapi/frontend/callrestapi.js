// callrestapi.js


// app.js
const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

app.use(cors()); // Permite solicitudes desde cualquier origen
app.use(express.json());

// Base de datos simulada en memoria
let plantas = [];

// Servir el HTML y archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// API: Obtener plantas
app.get("/api/plantas", (req, res) => {
  res.json({ planta: plantas });
});

// API: Crear planta
app.post("/api/plantas", (req, res) => {
  const { nombre_comun, nombre_cientifico, descripcion } = req.body;
  if (!nombre_comun || !nombre_cientifico) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  const nuevaPlanta = { nombre_comun, nombre_cientifico, descripcion };
  plantas.push(nuevaPlanta);

  res.status(201).json(nuevaPlanta);
});

// Servir la página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Iniciar servidor
app.listen(3300, () => console.log("Servidor corriendo en http://localhost:3300"));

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