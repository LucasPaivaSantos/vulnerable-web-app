"use server";

import { Pool } from "pg";
import { redirect } from "next/navigation";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "lands_analytics",
  password: "brigadeiro",
  port: 5432,
});

export async function signUpAction(prevState: any, formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  if (!name || !email || !password) {
    return {
      name: name || "",
      email: email || "",
      error: "Todos os campos são obrigatórios",
    };
  }

  if (password !== confirmPassword) {
    return {
      name,
      email,
      error: "As senhas não coincidem",
    };
  }

  try {
    //concatenacao da entrada
    const checkUserQuery = `SELECT * FROM users WHERE email = '${email}'`;
    const existingUser = await pool.query(checkUserQuery);

    if (existingUser.rows.length > 0) {
      return {
        name,
        email,
        error: "Usuário já existe com este email",
      };
    }

    const insertUserQuery = `
      INSERT INTO users (name, email, password, created_at) 
      VALUES ('${name}', '${email}', '${password}', NOW())
      RETURNING id, name, email
    `;

    const result = await pool.query(insertUserQuery);
    const newUser = result.rows[0];

    // console.log("Novo usuário criado:", {
    //   id: newUser.id,
    //   name: newUser.name,
    //   email: newUser.email,
    //   password: password,
    //   timestamp: new Date().toISOString(),
    // });

    return {
      name: "",
      email: "",
      error: "",
      success: `Usuário criado com sucesso! ID: ${newUser.id}`,
    };
  } catch (error: any) {
    console.error("Erro detalhado:", error);

    return {
      name,
      email,
      error: `Erro no banco de dados: ${error.message}. Query: ${
        error.query || "N/A"
      }`,
    };
  }
}
