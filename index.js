const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let tareas = [
    { id: 1, titulo: "Estudiar NodeJS", completada: false },
    { id: 2, titulo: "Hacer ejercicio", completada: true }
];

app.get('/tareas', (req, res) => {
    res.json(tareas);
});

app.get('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const tarea = tareas.find(t => t.id === id);
    if (!tarea) return res.status(404).json({ mensaje: "Tarea no encontrada" });
    res.json(tarea);
});

app.post('/tareas', (req, res) => {
    const { titulo, completada } = req.body;
    if (!titulo) return res.status(400).json({ mensaje: "El título es obligatorio" });
    const nuevaTarea = {
        id: tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1,
        titulo,
        completada: completada || false
    };
    tareas.push(nuevaTarea);
    res.status(201).json(tareas);
});

app.put('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { titulo, completada } = req.body;
    const tarea = tareas.find(t => t.id === id);
    if (!tarea) return res.status(404).json({ mensaje: "Tarea no encontrada" });
    if (titulo !== undefined) tarea.titulo = titulo;
    if (completada !== undefined) tarea.completada = completada;
    res.json(tarea);
});

app.delete('/tareas/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const indice = tareas.findIndex(t => t.id === id);
    if (indice === -1) return res.status(404).json({ mensaje: "Tarea no encontrada" });
    tareas.splice(indice, 1);
    res.json({ mensaje: "Tarea eliminada correctamente" });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
