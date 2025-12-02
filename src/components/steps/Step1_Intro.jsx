import React, { useState, useEffect } from 'react';
import { useFunnel } from '../../context/FunnelContext';

const Step1_Intro = () => {
    const { nextStep } = useFunnel();
    const [isUnmuted, setIsUnmuted] = useState(false);
    const [canContinue, setCanContinue] = useState(false);
    const [timeLeft, setTimeLeft] = useState(15);

    // Track VSL view
    useEffect(() => {
        if (window.fbq) {
            window.fbq('trackCustom', 'VSLView', {
                step: 1,
                location: 'intro'
            });
        }

        // Timer de 10 segundos
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    setCanContinue(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="min-h-[100dvh] bg-white pb-8 flex flex-col">
            {/* Header */}
            <div className="bg-neon-green text-black text-center py-3 px-4 font-bold text-sm shadow-sm">
                🎉 ¡Descubre cómo quemar grasa mientras duermes!
            </div>

            <div className="flex-1 flex flex-col max-w-md mx-auto px-4 py-6 w-full">
                <h1 className="text-2xl font-black text-center text-gray-900 mb-4 uppercase leading-tight">
                    Mira este video antes de continuar <span className="text-neon-green">👇</span>
                </h1>

                {/* VSL Section */}
                <div className="relative w-full aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-200 mb-6 flex-shrink-0">
                    <div className="w-full h-full scale-[1.35] origin-center">
                        <iframe
                            src={`https://www.youtube.com/embed/AbpNWKUyANo?autoplay=1&controls=0&modestbranding=1&rel=0&iv_load_policy=3&fs=0&disablekb=1&showinfo=0&playsinline=1${!isUnmuted ? '&mute=1' : ''}`}
                            className={`w-full h-full object-cover ${!isUnmuted ? 'pointer-events-none' : ''}`}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            title="VSL"
                        ></iframe>
                    </div>

                    {!isUnmuted && (
                        <div
                            className="absolute inset-0 flex items-center justify-center z-20 bg-black/20 cursor-pointer"
                            onClick={() => setIsUnmuted(true)}
                        >
                            <button
                                className="bg-neon-green text-black font-black py-4 px-8 rounded-full text-lg animate-pulse hover:scale-105 transition-transform shadow-[0_0_20px_rgba(57,255,20,0.5)] flex items-center gap-2 pointer-events-none"
                            >
                                <span>🔊</span> ACTIVAR SONIDO
                            </button>
                        </div>
                    )}
                </div>

                {/* CTA Primary */}
                <div className="mt-auto pt-4">
                    <button
                        onClick={nextStep}
                        disabled={!canContinue}
                        className={`w-full text-xl py-4 rounded-xl font-bold transition-all duration-300 shadow-lg ${canContinue
                            ? 'btn-primary animate-bounce'
                            : 'bg-gray-300 text-gray-700 cursor-not-allowed'
                            }`}
                    >
                        {canContinue ? 'CONTINUAR' : `ESPERA ${timeLeft}s...`}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Step1_Intro;
