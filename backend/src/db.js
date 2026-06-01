const {Pool} = require('pg');

const pool = new Pool({
 host: process.env.DB_HOST || 'postgres',
 port: Number(process.env.DB_PORT || 5432),
 user: process.env.DB_USER || 'cloudtask_user',
 password: process.env.DB_PASSWORD || 'cloudtask_password',
 database: process.env.DB_NAME || 'cloudtask_db',
});

async function initDB() {
 await pool.query(`
  CREATE TABLE IF NOT EXISTS tasks (
   id SERIAL PRIMARY KEY, 
   title VARCHAR(255) NOT NULL,
   done BOOLEAN NOT NULL DEFAULT FALSE,
   created_at TIMESTAMP NOT NULL DEFAULT NOW()
   );
 `);
}


module.exports = { pool, initDB };
