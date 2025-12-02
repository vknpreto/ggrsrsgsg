import React, { useEffect, useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { motion } from 'framer-motion';
import loading1 from '../../assets/loading_1.png';
import loading2 from '../../assets/loading_2.png';
import loading3 from '../../assets/loading_3.png';
import loading4 from '../../assets/loading_4.png';

const loadingImages = [loading1, loading2, loading3, loading4];

const Step18_Loading = () => {
    const { nextStep } = useFunnel();
    const [progress, setProgress] = useState(0);
    const hasFinished = React.useRef(false);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    if (!hasFinished.current) {
                        hasFinished.current = true;
                        setTimeout(nextStep, 500);
                    }
                    return 100;
                }
                return prev + 1;
            });
        }, 50); // 5 seconds total

        return () => clearInterval(timer);
    }, [nextStep]);

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full justify-center items-center">
            <div className="w-full text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Espera mientras preparamos el <span className="text-neon-green">Agua Quema Grasa...</span>
                </h2>
            </div>

            {/* Circular Progress */}
            <div className="relative w-48 h-48 mb-12">
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        className="text-gray-800"
                    />
                    <circle
                        cx="96"
                        cy="96"
                        r="88"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 88}
                        strokeDashoffset={2 * Math.PI * 88 * (1 - progress / 100)}
                        className="text-neon-green transition-all duration-100 ease-linear shadow-[0_0_20px_#39FF14]"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-gray-900">{progress}%</span>
                </div>
            </div>

            {/* Carousel Placeholder */}
            <div className="w-full bg-white p-4 rounded-xl border border-gray-200">
                <div className="aspect-video bg-gray-100 rounded-lg mb-2 flex items-center justify-center relative overflow-hidden">
                    {[1, 2, 3, 4].map((i) => (
                        <motion.img
                            key={i}
                            src={loadingImages[i - 1]}
                            alt={`Transformación ${i}`}
                            className="absolute inset-0 w-full h-full object-cover"
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: [0, 1, 1, 0],
                                scale: [1, 1.05, 1.05, 1.1]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                repeatDelay: 12, // 4 images * 4s = 16s cycle, delay for others
                                delay: (i - 1) * 4,
                                times: [0, 0.1, 0.9, 1]
                            }}
                        />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-0 right-0 text-center">
                        <span className="text-gray-900 text-xs font-bold drop-shadow-md">
                            Analizando perfil metabólico...
                        </span>
                    </div>
                </div>
                <p className="text-center text-xs text-gray-900">
                    ¡Transformaciones reales con Agua Quema Grasa, tú también puedes lograrlo!
                </p>
            </div>
        </div>
    );
};

export default Step18_Loading;

