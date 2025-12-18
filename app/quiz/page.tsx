"use client";

import React, { useState, useCallback } from 'react';

import preguntasData from '../../data/preguntas.json'; 
import { PantallaInicio } from '../../components/PantallaInicio';
import { TarjetaPregunta } from '../../components/TarjetaPregunta';
import { ResultadosFinales } from '../../components/ResultadosFinales';

export interface Pregunta {
    id: number;
    pregunta: string;
    opciones: string[];
    // índice de la opción correcta 
    respuestaCorrecta: number; 
    explicacion: string;
}

// Representa la respuesta del usuario 
export interface RespuestaRegistrada {
    preguntaId: number;
    // null 
    respuestaSeleccionada: number | null; 
    esCorrecta: boolean;
}

type EstadoQuiz = 'inicio' | 'enCurso' | 'finalizado';


export default function QuizPage() {
    const [estadoQuiz, setEstadoQuiz] = useState<EstadoQuiz>('inicio');
    const [preguntaActualIndex, setPreguntaActualIndex] = useState(0);
    const [puntuacion, setPuntuacion] = useState(0);
    //   respuestas registradas para el resumen final
    const [respuestasRegistradas, setRespuestasRegistradas] = useState<RespuestaRegistrada[]>([]);
    const [respuestaActual, setRespuestaActual] = useState<RespuestaRegistrada | null>(null);

    // Datos cargados desde data/preguntas.json
    const preguntas: Pregunta[] = preguntasData as Pregunta[];
    const totalPreguntas = preguntas.length;

    // Inicia el quiz cambiando el estado
    const iniciarQuiz = useCallback(() => {
        setEstadoQuiz('enCurso');
    }, []);

    // Reinicia todo el estado para volver a comenzar
    const reiniciarQuiz = useCallback(() => {
        setEstadoQuiz('inicio');
        setPreguntaActualIndex(0);
        setPuntuacion(0);
        setRespuestasRegistradas([]);
        setRespuestaActual(null);
    }, []);

    // Avanza a la siguiente pregunta o finaliza si se acabaron
    const avanzarSiguientePregunta = useCallback(() => {
        setRespuestaActual(null); 

        if (preguntaActualIndex < totalPreguntas - 1) {
            setPreguntaActualIndex(prevIndex => prevIndex + 1);
        } else {
            setEstadoQuiz('finalizado');
        }
    }, [preguntaActualIndex, totalPreguntas]);

    // Maneja la selección de una opción por parte del usuario
    const manejarSeleccionOpcion = useCallback((indiceOpcion: number) => {
        if (respuestaActual) return;

        const preguntaActual = preguntas[preguntaActualIndex];
        const esCorrecta = indiceOpcion === preguntaActual.respuestaCorrecta;
        
        const resultado: RespuestaRegistrada = {
            preguntaId: preguntaActual.id,
            respuestaSeleccionada: indiceOpcion,
            esCorrecta: esCorrecta,
        };
        setRespuestaActual(resultado);

        if (esCorrecta) {
            setPuntuacion(prevPuntuacion => prevPuntuacion + 1);
        } 

        // Guarda en el historial de respuestas
        setRespuestasRegistradas(prevRespuestas => [...prevRespuestas, resultado]);

    }, [preguntaActualIndex, preguntas, respuestaActual]);

    // Cuando el temporizador se agota: registra como no respondida, resta 1 punto y avanza
    const manejarTiempoAgotado = useCallback(() => {
        if (respuestaActual) return;

        const preguntaActual = preguntas[preguntaActualIndex];
        
        const resultado: RespuestaRegistrada = {
            preguntaId: preguntaActual.id,
            respuestaSeleccionada: null, 
            esCorrecta: false,
        };
        setRespuestaActual(resultado);

        setPuntuacion(prevPuntuacion => Math.max(0, prevPuntuacion - 1));

        setRespuestasRegistradas(prevRespuestas => [...prevRespuestas, resultado]);
        
        setTimeout(avanzarSiguientePregunta, 1500); 
        
    }, [preguntaActualIndex, preguntas, respuestaActual, avanzarSiguientePregunta]);


    const obtenerContenidoSegunEstado = () => {
        switch (estadoQuiz) {
            case 'inicio':
                return <PantallaInicio onComenzar={iniciarQuiz} />;

            case 'enCurso':
                // Pregunta actual y marcador de puntuación flotante
                const preguntaActual = preguntas[preguntaActualIndex];
                
                const marcadorPuntuacion = (
                    <div className="absolute top-4 right-4 bg-indigo-600 text-white font-bold py-2 px-4 rounded-full shadow-lg z-10">
                        Puntos: {puntuacion}
                    </div>
                );

                return (
                    <div className="relative w-full flex justify-center">
                        {marcadorPuntuacion}
                        <TarjetaPregunta
                            pregunta={preguntaActual}
                            numPregunta={preguntaActualIndex}
                            totalPreguntas={totalPreguntas}
                            respuestaUsuario={respuestaActual}
                            onSeleccionarOpcion={manejarSeleccionOpcion}
                            onSiguientePregunta={avanzarSiguientePregunta}
                            enTiempoAgotado={manejarTiempoAgotado}
                            preguntaActiva={!respuestaActual} 
                        />
                    </div>
                );

            case 'finalizado':
                // Prepara los resultados finales combinando respuestas con sus preguntas
                const resultadosFinalesCompletos = respuestasRegistradas.map(r => ({
                    ...r,
                    pregunta: preguntas.find(p => p.id === r.preguntaId) as Pregunta
                }));

                return (
                    <ResultadosFinales
                        puntuacion={puntuacion}
                        resultados={resultadosFinalesCompletos}
                        onReiniciar={reiniciarQuiz}
                    />
                );

            default:
                return null;
        }
    };

    return (
        <div className="w-full">
            {obtenerContenidoSegunEstado()}
        </div>
    );
} 