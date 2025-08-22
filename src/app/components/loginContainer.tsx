"use client";

import { useState } from "react";
import { SignUpForm } from "./signUpForm";
import { LoginForm } from "./loginForm";

const LoginContainer = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  const handleToggleForm = () => {
    setIsSignUp(!isSignUp);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-100 rounded-lg shadow-md mt-16">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 transition-all duration-300">
          {isSignUp ? "Criar Conta" : "Entrar"}
        </h2>
      </div>

      <div className="overflow-hidden">
        <div
          className={`transition-all duration-500 ease-in-out transform ${
            isSignUp
              ? "-translate-x-full opacity-0"
              : "translate-x-0 opacity-100"
          } ${!isSignUp ? "block" : "hidden"}`}
        >
          <LoginForm />
        </div>

        <div
          className={`transition-all duration-500 ease-in-out transform ${
            isSignUp
              ? "translate-x-0 opacity-100"
              : "translate-x-full opacity-0"
          } ${isSignUp ? "block" : "hidden"}`}
        >
          <SignUpForm />
        </div>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={handleToggleForm}
          className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors duration-200 bg-transparent border-none p-0 hover:bg-transparent"
        >
          {isSignUp
            ? "Já tem uma conta? Faça login"
            : "Ainda não tem uma conta? Cadastre-se"}
        </button>
      </div>
    </div>
  );
};

export default LoginContainer;
