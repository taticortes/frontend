export function PantallaInicio({ onComenzar }: { onComenzar: () => void }) {
  return (
    <div className="w-full max-w-sm p-8 bg-[#6366f1] rounded-[3rem] shadow-[0_20px_50px_rgba(99,102,241,0.5)] text-center animate-fadeIn border-b-8 border-[#4338ca]">
      <div className="bg-white/20 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">❓</div>
      <h1 className="text-4xl font-black text-white mb-2">Quiz App</h1>
      <p className="text-indigo-100 mb-8 font-medium">¿Estás listo para el desafío?</p>
      <button 
        onClick={onComenzar}
        className="w-full py-4 bg-[#4ade80] text-[#1e1b4b] text-xl font-black rounded-2xl shadow-lg hover:scale-105 transition-transform active:scale-95"
      >
        COMENZAR
      </button>
    </div>
  );
}