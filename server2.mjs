import express from 'express';

const app = express();
const PORT = 3000;


// Solicitud: http://localhost:3000/edadUsuario?edad=30
// de esta forma podemos pasar parámetros 

// la constante edad captura ese parámetro de la ruta especificada
app.get('/edadUsuario', (req, res) => {
    const edad = req.query.edad;
    console.log(`Edad recibida: ${edad}`);
    res.send(`Edad del perfil: ${edad}`);
});


app.listen(PORT, () => {
    console.log(`Servidor dos  corriendo en http://localhost:${PORT}`);
});