const express = require('express');
const mysql = require('mysql2');
const cors = require('cors'); 

const app = express();
app.use(cors());
app.use(express.json());


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'sofi123',
  database: 'ticket_db',
  port: 3307
});

connection.connect(err => {
  if (err) throw err;
  console.log('Conectado a mi MySQL');
});


app.post('/tickets', (req, res) => {
  const { nombre_apellido, provincia, domicilio, detalle_falla } = req.body;
  
  const sql = 'INSERT INTO tickets (nombre_apellido, domicilio, numero, detalle) VALUES (?, ?, ?, ?)';
  connection.query(sql, [nombre_apellido, provincia, domicilio, detalle_falla], (err, result) => {
    if (err) throw err;
    res.send({ message: 'Ticket', id: result.insertId });
  });
});

app.listen(3000, () => {
  console.log('Servidor escuchando en el puerto 3000');
});
