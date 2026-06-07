// ========================================================
// BLOQUE II: Gestión de la Información en MongoDB
// ========================================================

// 1. Creación de la base de datos y la colección
// use fittrack; comentado porque se usa en mongodb
db.createCollection("entrenamientos");

// Inserción de 5 documentos
db.entrenamientos.insertMany([
  {
    atleta: "Jose Aguilera",
    entrenador: "Marcos",
    fecha: new Date("2025-10-10T17:00:00Z"),
    duracion_total: 90,
    ejercicios: [
      { tipo: "fuerza", nombre: "Sentadilla", series: 4, repeticiones: 8, peso_kg: 100 },
      { tipo: "fuerza", nombre: "Prensa", series: 3, repeticiones: 12, peso_kg: 150 }
    ]
  },
  {
    atleta: "Jose Aguilera",
    entrenador: "Marcos",
    fecha: new Date("2025-10-12T18:00:00Z"),
    duracion_total: 60,
    ejercicios: [
      { tipo: "cardio", nombre: "Remo", distancia_km: 3, ritmo_min_km: 4.5 },
      { tipo: "fuerza", nombre: "Dominadas", series: 4, repeticiones: 10, peso_kg: 0 }
    ]
  },
  {
    atleta: "Juan Antonio",
    entrenador: "Laura",
    fecha: new Date("2025-10-11T09:00:00Z"),
    duracion_total: 45,
    ejercicios: [
      { tipo: "cardio", nombre: "Cinta de correr", distancia_km: 12, ritmo_min_km: 4.3 }
    ]
  },
  {
    atleta: "Juan Antonio",
    entrenador: "Laura",
    fecha: new Date("2025-10-13T10:00:00Z"),
    duracion_total: 75,
    ejercicios: [
      { tipo: "fuerza", nombre: "Press Militar", series: 3, repeticiones: 10, peso_kg: 40 },
      { tipo: "cardio", nombre: "Bicicleta", distancia_km: 8, ritmo_min_km: 2.5 }
    ]
  },
  {
    atleta: "Atleta Prueba",
    entrenador: "Ninguno",
    fecha: new Date("2025-10-15T12:00:00Z"),
    duracion_total: 30,
    ejercicios: [
      { tipo: "yoga", nombre: "Estiramientos dinámicos", duracion_min: 30 }
    ]
  }
]);

// 2. Operaciones CRUD
// Actualización: Modificar la duración con $set
db.entrenamientos.updateOne(
  { atleta: "Juan Antonio", duracion_total: 45 },
  { $set: { duracion_total: 50 } }
);

// Actualización: Añadir nuevo ejercicio con $push
db.entrenamientos.updateOne(
  { atleta: "Jose Aguilera", duracion_total: 60 },
  { $push: { ejercicios: { tipo: "fuerza", nombre: "Curl de Biceps", series: 3, repeticiones: 15, peso_kg: 14 } } }
);

// Eliminación: Eliminar el entrenamiento de prueba
db.entrenamientos.deleteOne({ atleta: "Atleta Prueba" });

// 3. Consultas de filtrado
// Historial de atleta (ordenado por fecha)
db.entrenamientos.find({ atleta: "Jose Aguilera" }).sort({ fecha: -1 });

// Alerta de esfuerzo (Fuerza > 80kg O Cardio > 10km)
db.entrenamientos.find({
  $or: [
    { "ejercicios.peso_kg": { $gt: 80 } },
    { "ejercicios.distancia_km": { $gt: 10 } }
  ]
});

// ========================================================
// BLOQUE III: Optimización y Analítica Avanzada
// ========================================================

// 1. Indexación y rendimiento
db.entrenamientos.createIndex({ atleta: 1 });
db.entrenamientos.find({ atleta: "Jose Aguilera" }).explain("executionStats");

// 2. Cuadro de mandos (Aggregation Framework)
db.entrenamientos.aggregate([
  { $match: { atleta: "Jose Aguilera" } },
  { 
    $group: {
      _id: "$atleta",
      tiempo_total_entrenado: { $sum: "$duracion_total" },
      numero_sesiones: { $sum: 1 },
      duracion_media_sesiones: { $avg: "$duracion_total" }
    }
  }
]);
