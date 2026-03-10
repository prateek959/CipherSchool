import pkg from "pg";
import "dotenv/config";

const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "cipher_sql",
  password: process.env.POSTGRES_PASS,
  port: 5432
});

export default pool;