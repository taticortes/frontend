"use client";
import React from 'react';
import type { Pregunta, RespuestaRegistrada } from '../app/quiz/page'; 
import { Temporizador } from './Temporizador'; 

// Componente que representa la tarjeta de una pregunta individual.
interface Props {
    pregunta: Pregunta;
    numPregunta: number;
    totalPreguntas: number;
    respuestaUsuario: RespuestaRegistrada | null; 
    onSeleccionarOpcion: (indiceOpcion: number) => void;
    onSiguientePregunta: () => void;
    enTiempoAgotado: () => void; 
    preguntaActiva: boolean; 
}

export function TarjetaPregunta({
    pregunta,
    numPregunta,
    totalPreguntas,
    respuestaUsuario,
    onSeleccionarOpcion,
    onSiguientePregunta,
    enTiempoAgotado,
    preguntaActiva
}: Props) {
    const yaRespondio = respuestaUsuario !== null; 

    const obtenerClasesOpcion = (indiceOpcion: number): string => {
        let clases = "w-full text-left p-3 rounded-lg border-2 transition duration-200 shadow-sm ";

        if (!yaRespondio) {
            clases += "bg-white border-indigo-300 text-gray-800 hover:bg-indigo-100 cursor-pointer";
        } else {
            const esSeleccionada = respuestaUsuario.respuestaSeleccionada === indiceOpcion;
            const esCorrecta = pregunta.respuestaCorrecta === indiceOpcion;

            if (esCorrecta) {
                clases += "bg-green-500 border-green-700 text-white font-bold";
            } else if (esSeleccionada && !esCorrecta) {
                clases += "bg-red-500 border-red-700 text-white font-bold";
            } else {
                clases += "bg-gray-200 border-gray-300 text-gray-500 cursor-default opacity-70";
            }
            clases += " cursor-default"; 
        }
        return clases;
    };

    return (
        <div className="max-w-2xl w-full p-6 bg-white shadow-2xl rounded-xl border-t-8 border-indigo-600">
            <h3 className="text-sm font-semibold text-indigo-500 mb-2">
                Pregunta {numPregunta + 1} de {totalPreguntas}
            </h3>

            <Temporizador
                tiempoTotalSegundos={60} 
                enTiempoAgotado={enTiempoAgotado}
                preguntaActiva={preguntaActiva}
            />

            <h2 className="text-2xl font-bold text-gray-800 my-4 leading-relaxed">
                {pregunta.pregunta}
            </h2>

            <div className="space-y-3 mt-5">
                {pregunta.opciones.map((opcion, index) => (
                    <button
                        key={index}
                        onClick={() => onSeleccionarOpcion(index)}
                        disabled={yaRespondio} 
                        className={obtenerClasesOpcion(index)}
                    >
                        {opcion}
                    </button>
                ))}
            </div>

            {yaRespondio && (
                <div className="mt-6 p-4 rounded-lg shadow-inner bg-gray-50 border-l-4 border-gray-300">
                    <p className={`text-xl font-bold ${respuestaUsuario.esCorrecta ? 'text-green-600' : 'text-red-600'} mb-2`}>
                        {respuestaUsuario.esCorrecta ? '✅ ¡Correcto!' : '❌ Incorrecto'}
                    </p>
                    <p className="text-gray-700 italic mb-4 text-sm">
                        <strong>Explicación:</strong> {pregunta.explicacion}
                    </p>

                    <button
                        onClick={onSiguientePregunta}
                        className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md"
                    >
                        {numPregunta === totalPreguntas - 1 ? 'Ver Resultados' : 'Siguiente Pregunta ➡️'}
                    </button>
                </div>
            )}
        </div>
    );
} 