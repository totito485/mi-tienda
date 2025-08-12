// filepath: app.js
const express = require('express');
const mysql = require('mysql2');
const app = express();

// Para servir archivos estáticos como CSS, imágenes, etc.
app.use(express.static('public'));

// Configura EJS como motor de vistas
app.set('view engine', 'ejs');

// Cambia estos datos por los de tu base de datos real
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // o tu usuario de MySQL
  password: '',         // tu contraseña de MySQL, si tienes
  database: 'mi_tienda' // el nombre de tu base de datos
});

// Ruta principal: muestra productos
app.get('/', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) {
      return res.send('Error al conectar con la base de datos');
    }
    res.render('index', { products: results });
  });
});

// Inicia el servidor
app.listen(3000, () => console.log('Servidor corriendo en http://localhost:3000'));