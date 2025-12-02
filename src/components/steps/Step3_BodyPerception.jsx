import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Regular", value: "regular" },
    { label: "Flácido", value: "flacidos" },
    { label: "Sobrepeso", value: "sobrepeso" }
];

const Step3_BodyPerception = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('bodyPerception', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-full px-6 py-8 max-w-md mx-auto w-full bg-white">
            <ProgressBar progress={15} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 leading-tight">
                    ¿Cómo clasificarías tu <span className="text-neon-green">cuerpo hoy?</span>
                </h2>

                <div className="flex flex-col gap-4">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-5 rounded-xl border transition-all duration-300 flex items-center justify-between group
                                ${selected === option.value
                                    ? 'bg-neon-green border-neon-green text-black scale-105 shadow-[0_0_15px_rgba(57,255,20,0.4)]'
                                    : 'bg-white border-gray-200 text-gray-900 hover:border-neon-green hover:shadow-[0_0_15px_rgba(57,255,20,0.2)]'
                                }
                            `}
                        >
                            <span className="text-xl font-medium">
                                {option.label}
                            </span>
                            <div className={`w-6 h-6 rounded-full border-2 transition-all
                                ${selected === option.value
                                    ? 'border-black bg-black'
                                    : 'border-gray-300 group-hover:border-neon-green group-hover:bg-neon-green'
                                }
                            `} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step3_BodyPerception;
