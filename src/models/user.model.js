import pool from "../config/postgres-config.js";

async function test() {
        const result = await pool.query('SELECT NOW()');
        return result.rows[0];
}

export { test }