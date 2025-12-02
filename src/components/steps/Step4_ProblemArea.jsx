import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';

const options = [
    { label: "Región de las Caderas/Chaparreras", value: "culotes" },
    { label: "Región de los Muslos", value: "coxas" },
    { label: "Región del Abdomen (barriga)", value: "abdomen" },
    { label: "Región de los Glúteos", value: "gluteos" },
    { label: "Región de los Brazos", value: "bracos" }
];

const Step4_ProblemArea = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState(null);

    const handleSelect = (value) => {
        setSelected(value);
        updateAnswer('problemArea', value);
        setTimeout(() => nextStep(), 500);
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={20} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 leading-tight">
                    ¿En qué área de tu cuerpo te gustaría <span className="text-neon-green">reducir más grasa?</span>
                </h2>

                <div className="flex flex-col gap-3">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option.value)}
                            className={`w-full p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group
                                ${selected === option.value
                                    ? 'bg-neon-green border-neon-green text-black scale-105 shadow-[0_0_15px_rgba(57,255,20,0.4)]'
                                    : 'bg-white border-gray-200 text-gray-900 hover:border-neon-green hover:shadow-[0_0_15px_rgba(57,255,20,0.2)]'
                                }
                            `}
                        >
                            <span className="text-lg font-medium">
                                {option.label}
                            </span>
                            <div className={`w-5 h-5 rounded-full border-2 transition-all
                                ${selected === option.value
                                    ? 'border-black bg-black'
                                    : 'border-gray-600 group-hover:border-neon-green group-hover:bg-neon-green'
                                }
                            `} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step4_ProblemArea;

