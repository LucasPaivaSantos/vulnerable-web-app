"use client";

import { toast } from "react-toastify";
import { useActionState, useEffect, useState } from "react";
import { signUpAction } from "../../serverActions/signUpActipn";

export function SignUpForm() {
  const initialState = {
    name: "",
    email: "",
    error: "",
  };
  const [state, action, isPending] = useActionState(signUpAction, initialState);

  useEffect(() => {
    if (state.error) {
      toast.dismiss();
      toast.error(state.error);
    }
  }, [state]);

  return (
    <form action={action} className="flex flex-col gap-6">
      <div className="space-y-2">
        <label
          htmlFor="name"
          className="block text-sm font-semibold text-gray-700"
        >
          Nome
        </label>
        <input
          type="text"
          name="name"
          id="name"
          disabled={isPending}
          required
          defaultValue={state.name}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200"
          placeholder="Digite seu nome completo"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="email"
          className="block text-sm font-semibold text-gray-700"
        >
          Email
        </label>
        <input
          type="email"
          name="email"
          id="email"
          disabled={isPending}
          required
          defaultValue={state.email}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200"
          placeholder="Digite seu email"
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="password"
          className="block text-sm font-semibold text-gray-700"
        >
          Senha
        </label>
        <div className="relative">
          <input
            type="text"
            name="password"
            id="password"
            disabled={isPending}
            required
            minLength={8}
            className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200"
            placeholder="Mínimo 8 caracteres"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="confirmPassword"
          className="block text-sm font-semibold text-gray-700"
        >
          Confirmação de Senha
        </label>
        <div className="relative">
          <input
            type="text"
            name="confirmPassword"
            id="confirmPassword"
            disabled={isPending}
            required
            minLength={8}
            className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-500 transition-all duration-200"
            placeholder="Digite a senha novamente"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={isPending}
      >
        {isPending ? "Criando conta..." : "Criar Conta"}
      </button>
    </form>
  );
}
