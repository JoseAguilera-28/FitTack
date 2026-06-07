# ACTIVIDAD EVALUABLE. Bases de datos no relacionales.

**RA 7.** Gestiona la información almacenada en bases de datos no relacionales, evaluando y utilizando las posibilidades que proporciona el sistema gestor.

---

## 1. Contexto del Proyecto

Estás trabajando en el diseño de FitTrack, una aplicación web moderna para entrenadores personales.
Uno de los principales retos de la aplicación es almacenar las sesiones de entrenamiento. Estas sesiones son muy heterogéneas:
* Una sesión de Running mide distancia y ritmo.
* Una sesión de Musculación incluye series, repeticiones y peso.
* Una sesión de Yoga mide duración y tipo de estiramientos.

Esta variabilidad hace que una base de datos relacional tradicional (SQL) genere estructuras rígidas con muchas columnas nulas o múltiples tablas especializadas. Por este motivo, el equipo de desarrollo ha optado por MongoDB, una base de datos NoSQL documental, cuya estructura basada en documentos JSON encaja de forma natural con JavaScript y permite una mayor flexibilidad en el modelado de datos.

---

## 2. Objetivos de la Práctica

Gestionar, almacenar y explotar información en una base de datos no relacional (MongoDB), utilizando sus herramientas nativas y aplicando JavaScript para la manipulación de datos.

---

## 3. Descripción de las Tareas

### Bloque I: Análisis y Modelado Documental

Antes de programar, debes diseñar el modelo de datos.

#### 1. Justificación Técnica
**Explica brevemente:**
* **Por qué MongoDB es adecuado para este caso.**
  *Respuesta:* En FitTrack, las sesiones de entrenamiento son muy distintas entre sí. MongoDB nos permite guardar documentos con estructuras diferentes en la misma colección, lo que es ideal para mezclar sesiones de Yoga, Running o Musculación sin dejar un montón de campos vacíos.
* **Qué ventajas ofrece frente a una base de datos relacional.**
  *Respuesta:* Su principal ventaja es la flexibilidad de los documentos tipo JSON. Podemos meter arrays enteros de ejercicios dentro de un solo registro de entrenamiento, evitando tener que hacer consultas pesadas (`JOIN`) entre varias tablas. Además, al usar JavaScript en el backend, los datos se manejan de forma mucho más natural.
* **Qué limitaciones tendría una solución SQL para este problema.**
  *Respuesta:* En SQL tendríamos que crear una tabla gigante llena de huecos en blanco (campos `NULL` para cuando un ejercicio no use peso o no use distancia), o tendríamos que crear un montón de tablas separadas (Tabla Cardio, Tabla Fuerza, etc.), lo que haría que el modelo de datos fuera un dolor de cabeza de mantener y consultar.

#### 2. Comparación de tecnologías NoSQL
**Investiga y responde brevemente:**
* **¿Qué tipo de base de datos NoSQL utilizarías para un sistema de caché?**
  *Respuesta:* Usaría una base de datos de tipo **Clave-Valor**, como Redis. Son rapidísimas para leer datos en memoria.
* **¿Qué tipo de base de datos NoSQL utilizarías para una red social basada en relaciones entre usuarios?**
  *Respuesta:* Usaría una base de datos **Orientada a Grafos**, como Neo4j. Son perfectas para ver las conexiones y relaciones, como saber quién es "amigo de un amigo".
* **¿Por qué MongoDB es adecuado para FitTrack?**
  *Respuesta:* Porque es una base de datos **Documental**. Nos deja guardar toda la info de un entrenamiento y sus ejercicios dentro de un solo documento JSON, haciendo que sea muy fácil de guardar y de consultar de golpe.

#### 3. Diseño del documento JSON
**Diseña un documento de ejemplo para la colección `entrenamientos`.**

*Respuesta:*
```json
{
  "atleta": "Jose Aguilera",
  "entrenador": "Marcos",
  "fecha": "2025-10-15T09:30:00Z",
  "duracion_total": 75,
  "ejercicios": [
    {
      "tipo": "fuerza",
      "nombre": "Press de banca",
      "series": 4,
      "repeticiones": 10,
      "peso_kg": 85
    },
    {
      "tipo": "cardio",
      "nombre": "Cinta de correr",
      "distancia_km": 5.2,
      "ritmo_min_km": 5.5
    }
  ]
}
```

#### 4. Modelado
**Explica brevemente:**
* **Qué datos has decidido incluir dentro del documento**
  *Respuesta:* He usado un modelo de datos embebidos. He metido los datos generales (atleta, fecha, duración) y dentro un array con los diferentes ejercicios de esa sesión, todo junto en el mismo sitio.
* **Qué datos podrías separar en colecciones distintas si la aplicación creciera y justifica tu decisión**
  *Respuesta:* Si la app crece mucho, sacaría los datos completos del atleta (correo, contraseña, edad, peso corporal) y del entrenador a sus propias colecciones (ej. `Atletas`, `Entrenadores`). Así, en el entrenamiento solo guardaría su ID. Esto lo haría para no tener datos repetidos por todas partes y evitar tener que actualizar miles de entrenamientos si un usuario cambia su email.

---

### Bloque II: Gestión de la Información en MongoDB

#### 1. Creación e inserción de datos
**Crea la base de datos `fittrack` y la colección `entrenamientos`. Inserta al menos 5 documentos con 2 atletas usando `insertMany([...])`.**

**Código Ejecutado:**
```javascript
use fittrack;
db.createCollection("entrenamientos");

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
```
![alt text](img/primera.png)

#### 2. Operaciones CRUD (gestión completa de datos)

**a) Actualización:**
**Modifica la duración de un entrenamiento con `updateOne()` y `$set`.**

**Código Ejecutado:**
```javascript
db.entrenamientos.updateOne(
  { atleta: "Juan Antonio", duracion_total: 45 },
  { $set: { duracion_total: 50 } }
);
```
![alt text](img/segunda.png)

**Añade un nuevo ejercicio a un entrenamiento existente con `$push`.**

**Código Ejecutado:**
```javascript
db.entrenamientos.updateOne(
  { atleta: "Jose Aguilera", duracion_total: 60 },
  { $push: { ejercicios: { tipo: "fuerza", nombre: "Curl de Biceps", series: 3, repeticiones: 15, peso_kg: 14 } } }
);
```

![alt text](img/tercera.png)

**b) Eliminación:**
**Elimina un entrenamiento de prueba utilizando `deleteOne()`.**

**Código Ejecutado:**
```javascript
db.entrenamientos.deleteOne({ atleta: "Atleta Prueba" });
```

![alt text](img/cuarta.png)

#### 3. Consultas de filtrado

**Pantalla: "Historial de atleta". Recupera todos los entrenamientos de un atleta específico ordenados de más reciente a más antiguo.**

**Código Ejecutado:**
```javascript
db.entrenamientos.find({ atleta: "Jose Aguilera" }).sort({ fecha: -1 });
```

![alt text](img/quinta.png)

**Pantalla: "Alerta de esfuerzo". Encuentra entrenamientos donde algún ejercicio de fuerza supere 80 kg o algún ejercicio de cardio supere 10 km.**

**Código Ejecutado:**
```javascript
db.entrenamientos.find({
  $or: [
    { "ejercicios.peso_kg": { $gt: 80 } },
    { "ejercicios.distancia_km": { $gt: 10 } }
  ]
});
```
![alt text](img/sexta.png)

---

### Bloque III: Optimización y Analítica Avanzada

#### 1. Indexación y rendimiento
**Crea un índice sobre el campo atleta y analiza el rendimiento.**

**Código Ejecutado:**
```javascript
db.entrenamientos.createIndex({ atleta: 1 });
db.entrenamientos.find({ atleta: "Jose Aguilera" }).explain("executionStats");
```
![alt text](img/septima.png)

**Respuestas sobre el rendimiento:**
* **¿Cuántos documentos se han examinado antes y después del índice?**
  * Antes del índice, el motor hace un `COLLSCAN` y examina todos los documentos de la colección (recorre los 4 documentos que quedan).
  * Después del índice, hace un `IXSCAN` y examina únicamente los documentos exactos que le hemos pedido (solo los 2 tuyos).
* **¿Qué mejora observas?**
  * El tiempo de ejecución baja a casi 0 ms porque ya no tiene que mirar uno a uno todos los registros. Para una colección de clase no se nota mucho, pero si tuviéramos un millón de entrenamientos, la diferencia sería brutal de cara al rendimiento.

#### 2. Cuadro de mandos (Aggregation Framework)
**Crea una agregación que filtre los entrenamientos de un atleta, calcule el tiempo total, número de sesiones y la duración media.**

**Código Ejecutado:**
```javascript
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
```
![alt text](img/octava.png)