const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'ticketdb',
    port: 3307
});

db.connect((err) => {
    if (err) throw err;
    console.log('Conectado a MySQL en puerto 3307');
});
