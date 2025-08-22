"use client";

import { useState, useEffect } from "react";
import { searchUsersAction } from "../../serverActions/searchUsersAction";
import { toast } from "react-toastify";
import Link from "next/link";

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  created_at: string;
}

interface DashboardProps {
  currentUser: {
    id: number;
    name: string;
    email: string;
  };
}

export function Dashboard({ currentUser }: DashboardProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  //   useEffect(() => {
  //     console.log("Dashboard carregado para usuário:", {
  //       ...currentUser,
  //       timestamp: new Date().toISOString(),
  //       sessionStorage: localStorage.getItem("user_data"),
  //     });
  //   }, [currentUser]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!searchTerm.trim()) {
      toast.error("Digite um termo de busca");
      return;
    }

    setIsSearching(true);

    // console.log("Busca realizada:", {
    //   searchTerm,
    //   userId: currentUser.id,
    //   timestamp: new Date().toISOString(),
    // });

    try {
      const results = await searchUsersAction(searchTerm);
      setSearchResults(results);

      const newHistory = [...searchHistory, searchTerm].slice(-10);
      setSearchHistory(newHistory);

      try {
        localStorage.setItem("search_history", JSON.stringify(newHistory));
        localStorage.setItem("last_search_results", JSON.stringify(results));
      } catch (e) {
        console.warn("Não foi possível salvar no localStorage");
      }

      if (results && results.length === 0) {
        toast.info("Nenhum usuário encontrado");
      } else {
        toast.success(`usuário(s) encontrado(s)`);
      }
    } catch (error: any) {
      console.error("Erro na busca:", error);
      toast.error(`Erro na busca: ${error.message}`);
    } finally {
      setIsSearching(false);
    }
  };

  const clearResults = () => {
    setSearchResults([]);
    setSearchTerm("");
  };

  const clearHistory = () => {
    setSearchHistory([]);
    try {
      localStorage.removeItem("search_history");
      localStorage.removeItem("last_search_results");
    } catch (e) {
      console.warn("Erro ao limpar localStorage");
    }
    toast.info("Histórico limpo");
  };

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
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              🔍 Buscar Amigos
            </h2>

            <form onSubmit={handleSearch} className="flex gap-4 mb-6">
              <div className="flex-1">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Digite o nome"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  disabled={isSearching}
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSearching ? "Buscando..." : "Buscar"}
              </button>
              {searchResults && (
                <button
                  type="button"
                  onClick={clearResults}
                  className="px-4 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
                >
                  Limpar
                </button>
              )}
            </form>
          </div>

          {searchResults && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Resultados da Busca ({searchResults.length} encontrado(s))
              </h3>

              <div className="space-y-4">
                {searchResults.map((user, index) => (
                  <div
                    key={index}
                    className="p-4 border rounded-md hover:bg-gray-50 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-gray-600 text-sm">{user.email}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm cursor-pointer"
                        onClick={() =>
                          console.log(`Ver perfil de ${user.name}`)
                        }
                      >
                        Ver perfil
                      </button>
                      <button
                        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 text-sm cursor-pointer"
                        onClick={() =>
                          console.log(`Enviar solicitação para ${user.name}`)
                        }
                      >
                        Enviar solicitação
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
