import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Sí, estoy feliz", emoji: "😊", value: "feliz" },
    { label: "Me gustaría cambiar algunas cosas", emoji: "😐", value: "mudar" },
    { label: "No, me siento muy mal", emoji: "😞", value: "mal" },
    { label: "Odio mi cuerpo", emoji: "😭", value: "odeio" }
];

const Step7_Happiness = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('happiness', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={35} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 leading-tight">
                    ¿Estás realmente feliz con <span className="text-neon-green">tu apariencia?</span>
                </h2>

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

export default Step7_Happiness;

