import React, { useState, useEffect } from 'react';
import { useFunnel } from '../../context/FunnelContext';

const Step21_SalesPage = () => {
    const { answers, nextStep } = useFunnel();
    const [isUnmuted, setIsUnmuted] = useState(false);
    const name = answers.name || "Tú";

    // Track VSL view
    useEffect(() => {
        if (window.fbq) {
            window.fbq('trackCustom', 'VSLView', {
                step: 21,
                user_name: name
            });
        }

        // Preload YouTube iframe resources
        const preloadLink = document.createElement('link');
        preloadLink.rel = 'preload';
        preloadLink.as = 'iframe';
        preloadLink.href = 'https://www.youtube.com/embed/AbpNWKUyANo';
        document.head.appendChild(preloadLink);

        return () => {
            document.head.removeChild(preloadLink);
        };
    }, [name]);

    return (
        <div className="min-h-screen bg-white pb-20">
            {/* Header */}
            <div className="bg-neon-green text-black text-center py-2 px-4 font-bold text-sm">
                🎉 {name}, ¡tu protocolo fue generado con éxito!
            </div>

            <div className="max-w-md mx-auto px-4 py-6">
                <h1 className="text-2xl font-black text-center text-gray-900 mb-2 uppercase leading-tight">
                    Por favor mira el video abajo para liberar <span className="text-neon-green">👇</span>
                </h1>

                {/* VSL Section */}
                <div className="relative w-full aspect-[9/16] bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-200 mb-8">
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
                <button
                    onClick={nextStep}
                    className="btn-primary w-full text-xl mb-12 animate-bounce"
                >
                    QUIERO LA RECETA
                </button>
            </div>
        </div>
    );
};

export default Step21_SalesPage;
