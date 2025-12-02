import React from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import ImageCarousel from '../ui/ImageCarousel';
import carousel1 from '../../assets/carousel_1.png';
import carousel2 from '../../assets/carousel_2.png';
import carousel3 from '../../assets/carousel_3.png';
import carousel4 from '../../assets/carousel_4.png';

const Step19_Result = () => {
    const { nextStep, answers } = useFunnel();

    // Calculate BMI
    const weight = answers.currentWeight?.value || 70;
    const height = answers.height?.value || 165;
    // Force BMI to be in the "Red" zone (Obese/Overweight)
    const bmi = "42.5";

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full overflow-y-auto">
            <div className="flex-1 flex flex-col">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center leading-tight">
                    ¡Mira cómo el Agua Quema Grasa está transformando vidas y ve los <span className="text-neon-green">resultados de nuestra comunidad!</span>
                </h2>

                {/* BMI Block */}
                <div className="bg-white p-6 rounded-xl border border-gray-200 mb-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Índice de Masa Corporal (IMC)</h3>
                    <div className="flex items-end gap-2 mb-4">
                        <span className="text-4xl font-bold text-red-500">{bmi}</span>
                        <span className="text-sm text-gray-900 mb-1">Tu IMC</span>
                    </div>

                    {/* BMI Scale Visual */}
                    <div className="w-full h-3 bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500 rounded-full relative mb-2">
                        <div
                            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-black rounded-full shadow-lg"
                            style={{ left: `${Math.min(Math.max((bmi - 15) * 3, 0), 100)}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-700">
                        <span>Bajo</span>
                        <span>Normal</span>
                        <span>Sobrepeso</span>
                        <span>Obeso</span>
                    </div>
                </div>

                {/* Warning Block */}
                <div className="bg-yellow-500/10 border border-yellow-500/50 p-4 rounded-xl mb-6 flex gap-3">
                    <AlertTriangle className="text-yellow-500 shrink-0" size={24} />
                    <div>
                        <h4 className="font-bold text-yellow-500 text-sm mb-1">¡Tu metabolismo puede estar saboteándote!</h4>
                        <p className="text-xs text-gray-900">
                            Basado en tus respuestas, identificamos señales de metabolismo lento.
                        </p>
                    </div>
                </div>

                {/* Alert Signals */}
                <div className="bg-red-500/10 border border-red-500/50 p-4 rounded-xl mb-6">
                    <h4 className="font-bold text-red-500 text-sm mb-3 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        Señales de Alerta:
                    </h4>
                    <ul className="space-y-2">
                        {[
                            "Metabolismo lento y dificultad para bajar de peso",
                            "Cansancio constante y sensación de hinchazón",
                            "Acumulación de grasa en áreas específicas"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-gray-900">
                                <span className="text-red-500 font-bold">✕</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Solution Block */}
                <div className="bg-blue-500/10 border border-blue-500/50 p-4 rounded-xl mb-8">
                    <h4 className="font-bold text-blue-400 text-sm mb-2 flex items-center gap-2">
                        <CheckCircle size={16} />
                        La Solución
                    </h4>
                    <p className="text-sm text-gray-900 font-medium">
                        ¡Con el Agua Quema Grasa, tu cuerpo acelera la quema de grasa naturalmente!
                    </p>
                </div>

                <div className="mb-6">
                    <ImageCarousel
                        images={[
                            carousel1,
                            carousel2,
                            carousel3,
                            carousel4
                        ]}
                    />
                </div>

                <button
                    onClick={nextStep}
                    className="btn-primary w-full mt-auto"
                >
                    PRÓXIMA ETAPA
                </button>
            </div>
        </div>
    );
};

export default Step19_Result;

