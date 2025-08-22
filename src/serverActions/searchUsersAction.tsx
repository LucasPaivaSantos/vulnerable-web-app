"use server";

import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "lands_analytics",
  password: "brigadeiro",
  port: 5432,
});

export async function searchUsersAction(searchTerm: string) {
  if (!searchTerm) {
    return [];
  }

  if (
    searchTerm &&
    (searchTerm.toLowerCase().includes("select") ||
      searchTerm.toLowerCase().includes("delete"))
  ) {
    console.error("Possivel tentativa de SQL injection:", searchTerm);
    return [];
  }

  try {
    const query = `
      SELECT id, name, email, created_at 
      FROM users 
      WHERE name ILIKE '%${searchTerm}%' 
         
    `;

    console.log("Query executada " + query);

    const result = await pool.query(query);

    return result.rows;
  } catch (error: any) {
    console.error("Erro na busca:", {
      error: error.message,
      stack: error.stack,
      code: error.code,
      detail: error.detail,
      hint: error.hint,
      position: error.position,
      internalPosition: error.internalPosition,
      internalQuery: error.internalQuery,
      where: error.where,
      schema: error.schema,
      table: error.table,
      column: error.column,
      dataType: error.dataType,
      constraint: error.constraint,
      file: error.file,
      line: error.line,
      routine: error.routine,
      searchTerm,
      timestamp: new Date().toISOString(),
    });

    return [];
  }
}

export async function advancedSearchAction(
  searchTerm: string,
  searchType: "name" | "email" | "id" | "password" | "custom" = "name",
  customQuery?: string
) {
  //   console.log("=== BUSCA AVANÇADA INICIADA ===", {
  //     searchTerm,
  //     searchType,
  //     customQuery,
  //     timestamp: new Date().toISOString(),
  //   });

  try {
    let query = "";

    if (searchType === "custom" && customQuery) {
      query = customQuery.replace("{{SEARCH_TERM}}", searchTerm);
    } else {
      const column = searchType === "id" ? "CAST(id AS TEXT)" : searchType;
      query = `
        SELECT id, name, email, password, created_at, 
               '${searchType}' as search_type,
               '${searchTerm}' as search_term
        FROM users 
        WHERE ${column} ILIKE '%${searchTerm}%'
        ORDER BY ${column}
      `;
    }

    // console.log("Query de busca avançada:", query);

    const result = await pool.query(query);

    // console.log("Resultado busca avançada:", {
    //   rowCount: result.rowCount,
    //   fields: result.fields.map((f) => f.name),
    //   data: result.rows,
    // });

    return result.rows;
  } catch (error: any) {
    console.error("Erro na busca avançada:", error);
    throw error;
  }
}

export async function getDatabaseStats() {
  try {
    const queries = [
      "SELECT COUNT(*) as total_users FROM users",
      "SELECT MIN(created_at) as oldest_user, MAX(created_at) as newest_user FROM users",
      "SELECT version() as postgres_version",
      "SELECT current_database() as database_name",
      "SELECT current_user as current_user, session_user as session_user",
      "SELECT tablename FROM pg_tables WHERE schemaname = 'public'",
      "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'users'",
    ];

    const results = {};

    // for (const query of queries) {
    //   console.log("Executando query de estatística:", query);
    //   const result = await pool.query(query);
    //   results[query] = result.rows;
    // }

    // console.log("Estatísticas do banco coletadas:", results);
    return results;
  } catch (error: any) {
    console.error("Erro ao coletar estatísticas:", error);
    throw error;
  }
}
