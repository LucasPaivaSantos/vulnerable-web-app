import { Pool } from "pg";

export const dbConfig = {
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "lands_analytics",
  password: process.env.DB_PASSWORD || "brigadeiro",
  port: parseInt(process.env.DB_PORT || "5432"),

  ssl: false,
  connectionTimeoutMillis: 60000,
  idleTimeoutMillis: 60000,
  max: 20,
};

export const pool = new Pool(dbConfig);
console.log("Configuração do banco:", dbConfig);
export async function testConnection() {
  try {
    const client = await pool.connect();
    console.log("Conectado ao PostgreSQL com sucesso!");

    const result = await client.query(`
      SELECT table_name, column_name, data_type 
      FROM information_schema.columns 
      WHERE table_schema = 'public'
      ORDER BY table_name, ordinal_position
    `);

    console.log("Estrutura das tabelas:", result.rows);
    client.release();
    return true;
  } catch (err: any) {
    console.error("Erro de conexão:", err.message);
    return false;
  }
}
export async function executeRawQuery(query: string) {
  try {
    const result = await pool.query(query);
    return result.rows;
  } catch (error: any) {
    console.error("Erro na query:", error.message);
    throw error;
  }
}
