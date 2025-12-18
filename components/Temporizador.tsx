"use client";
import React, { useEffect, useState } from 'react';

interface Props {
    tiempoTotalSegundos: number;
    enTiempoAgotado: () => void;
    preguntaActiva: boolean;
}

export function Temporizador({ tiempoTotalSegundos, enTiempoAgotado, preguntaActiva }: Props) {
    const [tiempoRestante, setTiempoRestante] = useState(tiempoTotalSegundos);

    useEffect(() => {
        setTiempoRestante(tiempoTotalSegundos);
        if (!preguntaActiva) return;

        const intervalo = setInterval(() => {
            setTiempoRestante(prev => {
                if (prev <= 1) {
                    clearInterval(intervalo);
                    setTimeout(() => {
                        enTiempoAgotado();
                    }, 0);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(intervalo);
    }, [tiempoTotalSegundos, enTiempoAgotado, preguntaActiva]);

    const porcentaje = (tiempoRestante / tiempoTotalSegundos) * 100;

    return (
        <div className="w-full bg-indigo-900/30 rounded-full h-4 shadow-inner my-4 overflow-hidden border border-indigo-400/20">
            <div
                className={`h-full transition-all duration-1000 ease-linear ${
                    porcentaje > 50 ? 'bg-green-400' : porcentaje > 20 ? 'bg-yellow-400' : 'bg-red-500'
                }`}
                style={{ width: `${porcentaje}%` }}
            />
        </div>
    );
}  
