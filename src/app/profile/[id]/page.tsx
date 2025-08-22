import { Pool } from "pg";
import { cookies } from "next/headers";
import Link from "next/link";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "lands_analytics",
  password: "brigadeiro",
  port: 5432,
});

async function getUserById(id: string) {
  try {
    const query = `SELECT id, name, email, password, created_at FROM users WHERE id = ${id}`;
    const result = await pool.query(query);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows[0];
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return null;
  }
}

async function getAllUsers() {
  try {
    const query = "SELECT id, name, email FROM users ORDER BY created_at";
    const result = await pool.query(query);
    return result.rows;
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    return [];
  }
}

export default async function ProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const user = await getUserById(id);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Usuário não encontrado
          </h1>
          <p className="text-gray-600 mb-4">
            O usuário com ID {id} não existe.
          </p>
          <Link href="/login" className="text-blue-600 hover:underline">
            Voltar ao login
          </Link>
        </div>
      </div>
    );
  }

  const allUsers = await getAllUsers();

  const cookieStore = cookies();
  let currentUser = null;

  try {
    const sessionCookie = (await cookieStore).get("user_session");
    if (sessionCookie?.value) {
      currentUser = JSON.parse(sessionCookie.value);
    }
  } catch (error) {
    console.error("Erro ao ler cookie:", error);
  }

  return (
    <>
      <nav className="bg-blue-300 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex space-x-4 w-full justify-center">
              <Link
                href="#"
                className="text-gray-800 hover:text-blue-600 px-3 py-2 text-center"
              >
                Feed
              </Link>
              <Link
                href="#"
                className="text-gray-800 hover:text-blue-600 px-3 py-2 text-center"
              >
                Grupos
              </Link>
              <Link
                href="#"
                className="text-gray-800 hover:text-blue-600 px-3 py-2 text-center"
              >
                Amigos
              </Link>
              <Link
                href="#"
                className="text-gray-800 hover:text-blue-600 px-3 py-2 text-center"
              >
                Ofertas
              </Link>
              <Link
                href="/explore"
                className="text-gray-800 hover:text-blue-600 px-3 py-2 text-center"
              >
                Explorar
              </Link>
              <Link
                href="#"
                className="text-gray-800 hover:text-blue-600 px-3 py-2 text-center"
              >
                Suporte
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-800">
                Boas Vindas {currentUser.name}
              </h1>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">Perfil</h2>
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 mt-4 md:mt-0">
                <img
                  src="https://cinepremiere.com.mx/assets/images/noticias/2015/08-agosto/Scooby-Doo.jpg"
                  alt="Profile picture"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Nome:
                </label>
                <p className="text-lg text-gray-900">{user.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Membro desde:
                </label>
                <p className="text-lg text-gray-900">
                  {new Date(user.created_at).toLocaleString("pt-BR")}
                </p>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700">
                  Email:
                </label>
                <p className="text-lg text-gray-900">{user.email}</p>
              </div>
              <div className="md:col-span-2">
                <button className="cursor-pointer bg-blue-500 text-white px-4 py-2 rounded">
                  Trocar Senha
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
