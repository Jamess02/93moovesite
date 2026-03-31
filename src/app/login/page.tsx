"use client";

import { useState } from "react";

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-6">

            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

                {/* Title */}
                <h1 className="text-3xl font-bold text-center mb-6">
                    {isLogin ? "Connexion" : "Inscription"}
                </h1>

                {/* Form */}
                <form className="flex flex-col gap-4">

                    {!isLogin && (
                        <input
                            type="text"
                            placeholder="Nom complet"
                            className="p-3 border rounded-lg"
                        />
                    )}

                    <input
                        type="email"
                        placeholder="Email"
                        className="p-3 border rounded-lg"
                    />

                    <input
                        type="password"
                        placeholder="Mot de passe"
                        className="p-3 border rounded-lg"
                    />

                    <button
                        type="submit"
                        className="bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
                    >
                        {isLogin ? "Se connecter" : "S’inscrire"}
                    </button>
                </form>

                {/* Switch */}
                <p className="text-center mt-6 text-sm">
                    {isLogin ? "Pas de compte ?" : "Déjà un compte ?"}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="ml-2 text-yellow-500 font-semibold"
                    >
                        {isLogin ? "Créer un compte" : "Se connecter"}
                    </button>
                </p>
            </div>
        </div>
    );
}