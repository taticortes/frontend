// frontend/components/Temporizador.tsx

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
            setTiempoRestante(prevTiempo => {
                if (prevTiempo <= 1) {
                    clearInterval(intervalo);
                    enTiempoAgotado(); 
                    return 0;
                }
                return prevTiempo - 1;
            });
        }, 1000);

        return () => clearInterval(intervalo);
    }, [tiempoTotalSegundos, enTiempoAgotado, preguntaActiva]);

    const porcentaje = (tiempoRestante / tiempoTotalSegundos) * 100;
    
    const minutos = Math.floor(tiempoRestante / 60).toString().padStart(2, '0');
    const segundos = (tiempoRestante % 60).toString().padStart(2, '0');

    return (
        <div className="w-full bg-gray-200 rounded-full h-4 shadow-inner my-4">
            <div
                className={`h-4 rounded-full transition-all duration-1000 ease-linear 
                            ${porcentaje > 50 ? 'bg-green-500' : porcentaje > 20 ? 'bg-yellow-400' : 'bg-red-500'}`}
                style={{ width: `${porcentaje}%` }}
            >
                <span className="text-xs font-medium text-white px-2 leading-none text-center block">
                    {minutos}:{segundos}
                </span>
            </div>
        </div>
    );
} 