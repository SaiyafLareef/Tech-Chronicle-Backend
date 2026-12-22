import { Pool } from "pg";

const pool = new Pool({
    user: process.env.POSTGRESDB_USER,
    password: process.env.POSTGRESDB_ROOT_PASSWORD,
    host: 'postgresdb',
    port: 5432,
    database: process.env.POSTGRESDB_DATABASE
})

pool.connect()
    .then(client => {
        console.log("PostgreSQL connected successfully!");
        client.release();
    })
    .catch(error => {
        console.error("PostgreSQL connection failed:", error.message);
    });

export default pool