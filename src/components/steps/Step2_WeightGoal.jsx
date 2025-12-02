import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Perder 1-5 kg", emoji: "🏃‍♂️" },
    { label: "Perder 6-10 kg", emoji: "🔥" },
    { label: "Perder 11-20 kg", emoji: "💪" },
    { label: "Perder más de 20 kg", emoji: "🚀" }
];

const Step2_WeightGoal = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (option) => {
        setSelected(option.label);
        updateAnswer('weightGoal', option.label);

        // Delay for animation
        setTimeout(() => {
            nextStep();
        }, 500);
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={10} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    ¿Cuántos kilos deseas <span className="text-neon-green">perder?</span>
                </h2>

                <p className="text-gray-900 mb-8">
                    El protocolo Agua Quema Grasa ayuda a eliminar grasa de forma acelerada.
                </p>

                <div className="flex flex-col gap-4">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option)}
                            className={`w-full p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 text-left group
                ${selected === option.label
                                    ? 'bg-neon-green border-neon-green text-black scale-105 shadow-[0_0_15px_rgba(57,255,20,0.4)]'
                                    : 'bg-white border-gray-200 text-gray-900 hover:border-neon-green hover:shadow-[0_0_10px_rgba(57,255,20,0.1)]'
                                }
              `}
                        >
                            <span className="text-2xl">{option.emoji}</span>
                            <span className="font-semibold text-lg">{option.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step2_WeightGoal;

