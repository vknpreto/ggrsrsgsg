import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Evito tomar fotos porque me da vergüenza", emoji: "📸", value: "fotos" },
    { label: "Mi pareja ya no me mira con deseo como antes", emoji: "💔", value: "parceiro" },
    { label: "Evito encuentros sociales porque no me siento bien conmigo misma", emoji: "😔", value: "social" },
    { label: "Ninguna de las opciones", emoji: "👋🏻", value: "nenhuma" }
];

const Step6_EmotionalImpact = () => {
    const { nextStep, updateAnswer, answers } = useFunnel();
    const [selected, setSelected] = useState(null);
    const name = answers.name || "amiga";

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('emotionalImpact', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-full px-6 py-8 max-w-md mx-auto w-full bg-white">
            <ProgressBar progress={30} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    {name}, ¿cómo impacta tu peso en <span className="text-neon-green">tu vida?</span>
                </h2>
                <p className="text-gray-700 mb-8">Sé sincera, esto queda entre nosotras 🔒</p>

                <div className="flex flex-col gap-4">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 text-left group
                                ${selected === option.value
                                    ? 'bg-neon-green border-neon-green text-black scale-105 shadow-[0_0_15px_rgba(57,255,20,0.4)]'
                                    : 'bg-white border-gray-200 text-gray-900 hover:border-neon-green hover:shadow-[0_0_10px_rgba(57,255,20,0.1)]'
                                }
                            `}
                        >
                            <span className="text-2xl">{option.emoji}</span>
                            <span className="font-medium text-lg">{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step6_EmotionalImpact;
