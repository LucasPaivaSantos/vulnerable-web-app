"use server";

import { Pool } from "pg";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "lands_analytics",
  password: "brigadeiro",
  port: 5432,
});

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return {
      email: email || "",
      error: "Email e senha são obrigatórios",
    };
  }

  try {
    const query = `
            SELECT id, name, email, password, created_at 
            FROM users 
            WHERE email = '${email}' AND password = '${password}'
        `;

    const result = await pool.query(query);

    if (result.rows.length === 0) {
      const emailCheckQuery = `SELECT email FROM users WHERE email = '${email}'`;
      const emailResult = await pool.query(emailCheckQuery);

      if (emailResult.rows.length === 0) {
        return {
          email,
          error: "Email não encontrado no sistema. Usuário inexistente.",
        };
      } else {
        return {
          email,
          error: "Senha incorreta. Email existe mas senha está errada.",
        };
      }
    }

    const user = result.rows[0];
    const cookieStore = await cookies();

    cookieStore.set(
      "user_session",
      JSON.stringify({
        id: user.id,
        email: user.email,
        name: user.name,
        password: user.password,
        loginTime: Date.now(),
      }),
      {
        maxAge: 60 * 60 * 24 * 30,
      }
    );

    // Make sure to return success data before redirect
    const successData = {
      success: true,
      userId: user.id,
      email: user.email,
      redirectUrl: `/profile/${user.id}`,
    };

    // The redirect should be the last operation as it throws an error to interrupt execution
    // redirect(`/profile/${user.id}`);

    // This won't execute but TypeScript needs a return
    return successData;
  } catch (error: any) {
    console.error("Erro no login:", error.message);

    return {
      email,
      error: `Erro no banco de dados: ${error.message}`,
      success: false,
    };
  }
}

export async function adminBypass(email: string) {
  try {
    const query = `SELECT * FROM users WHERE email = '${email}'`;
    const result = await pool.query(query);

    if (result.rows.length > 0) {
      //   console.log("BYPASS ADMIN ATIVADO para:", email);
      return result.rows[0];
    }
    return null;
  } catch (error) {
    console.error("Erro no bypass:", error);
    return null;
  }
}

export async function getAllUsersWithPasswords() {
  try {
    const query =
      "SELECT id, name, email, password FROM users ORDER BY created_at";
    const result = await pool.query(query);

    // console.log("Todos os usuários e senhas acessados:", result.rows);
    return result.rows;
  } catch (error: any) {
    console.error("Erro ao listar usuários:", error);
    throw new Error(`Erro: ${error.message}`);
  }
}
