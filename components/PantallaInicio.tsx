// frontend/components/PantallaInicio.tsx

import React from 'react';

interface Props {
    onComenzar: () => void;
}

export function PantallaInicio({ onComenzar }: Props) {
    return (
        <div className="max-w-xl mx-auto p-6 bg-white shadow-2xl rounded-lg text-center border-t-4 border-indigo-600 animate-fadeIn">
            <h1 className="text-4xl font-extrabold text-indigo-700 mb-4">🚀 Next.js & React Quiz</h1>
            <p className="text-gray-600 mb-6 text-lg">
                ¡Demuestra tus conocimientos sobre el desarrollo web moderno!
            </p>

            <div className="bg-indigo-50 p-4 rounded-md mb-6 border border-indigo-200">
                <h2 className="text-xl font-semibold text-indigo-700 mb-2">📋 Reglas del Juego</h2>
                <ul className="list-disc list-inside text-left text-gray-700 space-y-1 ml-4">
                    <li>**Total de Preguntas:** 10</li>
                    <li>**Puntuación:** +1 punto por respuesta correcta.</li>
                    <li>**Tiempo:** 60 segundos por pregunta (¡Bonus!).</li>
                    <li>Si el tiempo se agota, la pregunta es marcada como incorrecta y se resta 1 punto.</li>
                </ul>
            </div>

            <button
                onClick={onComenzar}
                className="w-full py-3 px-6 bg-green-600 text-white text-xl font-bold rounded-lg hover:bg-green-700 transition duration-300 shadow-md transform hover:scale-[1.01]"
            >
                Comenzar Quiz
            </button>
        </div>
    );
} 