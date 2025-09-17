const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const port = 3000;

const config = {
  host: 'db',
  user: 'root',
  password: 'root',
  database: 'nodedb'
};

async function initDb() {
  const connection = await mysql.createConnection(config);
  await connection.query(`CREATE TABLE IF NOT EXISTS people (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255))`);
  connection.end();
}
initDb();

app.get('/', async (req, res) => {
  const connection = await mysql.createConnection(config);

  await connection.query(`INSERT INTO people(name) values('André Luiz Fragas!')`);

  const [rows] = await connection.query(`SELECT name FROM people`);
  connection.end();

  const namesList = rows.map(r => `<li>${r.name}</li>`).join('');
  res.send(`
    <h1>Full Cycle Rocks!</h1>
    <ul>${namesList}</ul>
  `);
});

app.listen(port, () => {
  console.log(`Rodando na porta ${port}`);
});
