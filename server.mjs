import express from 'express';

// Crear una instancia de la aplicación 
const app = express();

const PORT = 3000;// configuración de puerto




// Ruteo dinámico
app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`¡Hola, usuario ${userId}!`);
});


// Iniciando el servidor 
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});