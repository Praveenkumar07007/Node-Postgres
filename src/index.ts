import { Pool } from 'pg';

const pool = new Pool({
  connectionString: 'postgresql://postgres:mysecret@localhost:5432/postgres?sslmode=disable',
});

async function createTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100) UNIQUE
    )
  `);
  console.log("✅ Table ensured");
}

async function insertUser(name: string, email: string) {
  const result = await pool.query(
    `INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *`,
    [name, email]
  );
  console.log("✅ User inserted:", result.rows[0]);
}

async function getUsers() {
  const result = await pool.query(`SELECT * FROM users`);
  console.log("📦 Users:", result.rows);
  return result.rows;
}

async function main() {
  try {
    await createTable();
    await insertUser("John Doe", "john@example.com");
    await getUsers();
  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await pool.end(); // clean shutdown
  }
}

main();
