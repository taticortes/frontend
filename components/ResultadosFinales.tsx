// frontend/components/ResultadosFinales.tsx

"use client";
import React from 'react';
// La ruta es relativa a la ubicación del archivo
import type { Pregunta, RespuestaRegistrada } from '../app/quiz/page'; 

interface ResultadoPregunta extends RespuestaRegistrada {
    pregunta: Pregunta;
}

interface Props {
    puntuacion: number;
    resultados: ResultadoPregunta[];
    onReiniciar: () => void;
}

export function ResultadosFinales({ puntuacion, resultados, onReiniciar }: Props) {
    const totalPreguntas = resultados.length;
    const aciertos = resultados.filter(r => r.esCorrecta).length;
    const porcentajeAciertos = totalPreguntas > 0 ? (aciertos / totalPreguntas) * 100 : 0;

    return (
        <div className="max-w-3xl w-full p-6 bg-white shadow-2xl rounded-xl border-t-8 border-indigo-600">
            <h1 className="text-4xl font-extrabold text-indigo-700 text-center mb-6">🏆 Resultados Finales</h1>

            <div className="grid grid-cols-2 gap-4 text-center mb-8">
                <div className="p-4 bg-indigo-50 rounded-lg shadow">
                    <p className="text-5xl font-extrabold text-green-600">{puntuacion}</p>
                    <p className="text-lg text-gray-600 font-semibold">Puntuación Total</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-lg shadow">
                    <p className="text-5xl font-extrabold text-indigo-600">{porcentajeAciertos.toFixed(0)}%</p>
                    <p className="text-lg text-gray-600 font-semibold">Aciertos</p>
                </div>
            </div>

            <button
                onClick={onReiniciar}
                className="w-full py-3 mb-6 bg-blue-600 text-white text-xl font-bold rounded-lg hover:bg-blue-700 transition duration-300 shadow-lg"
            >
                Reiniciar Quiz
            </button>

            <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4 border-b pb-2">Resumen de Preguntas</h2>
            <div className="space-y-6">
                {resultados.map((resultado, index) => (
                    <div key={index} className={`p-4 rounded-lg shadow-md border-l-8 ${resultado.esCorrecta ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                        <p className="font-semibold text-lg text-gray-800 mb-2">
                            {index + 1}. {resultado.pregunta.pregunta}
                        </p>
                        
                        <p className="text-sm">
                            <span className="font-bold">Tu Respuesta:</span>{' '}
                            {resultado.respuestaSeleccionada !== null
                                ? resultado.pregunta.opciones[resultado.respuestaSeleccionada]
                                : <span className="text-red-600 font-semibold">Tiempo Agotado</span>
                            }
                            {resultado.respuestaSeleccionada !== null && (
                                <span className={`ml-2 font-bold ${resultado.esCorrecta ? 'text-green-600' : 'text-red-600'}`}>
                                    ({resultado.esCorrecta ? 'Correcta' : 'Incorrecta'})
                                </span>
                            )}
                        </p>

                        {!resultado.esCorrecta && (
                             <p className="text-sm mt-1">
                                <span className="font-bold text-green-700">Respuesta Correcta:</span> {resultado.pregunta.opciones[resultado.pregunta.respuestaCorrecta]}
                            </p>
                        )}
                       
                    </div>
                ))}
            </div>
        </div>
    );
} 