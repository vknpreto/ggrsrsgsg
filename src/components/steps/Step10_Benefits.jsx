import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';
import { Check } from 'lucide-react';

const options = [
    "Bajar de peso sin esfuerzo y sin efecto rebote",
    "Sueño más profundo",
    "Más energía y disposición a lo largo del día",
    "Aumento de la autoestima y confianza",
    "Reducción del estrés y ansiedad"
];

const Step10_Benefits = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = useState([]);

    const toggleOption = (option) => {
        if (selected.includes(option)) {
            setSelected(selected.filter(item => item !== option));
        } else {
            setSelected([...selected, option]);
        }
    };

    const handleContinue = () => {
        updateAnswer('benefits', selected);
        nextStep();
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={50} />

            <div className="flex-1 flex flex-col">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    ¿Cuáles de estos beneficios te <span className="text-neon-green">gustaría tener?</span>
                </h2>

                <p className="text-gray-900 mb-6 text-sm">
                    👉 Vamos a personalizar tu fórmula para maximizar los resultados.
                </p>

                <div className="flex flex-col gap-3 mb-8">
                    {options.map((option, index) => {
                        const isSelected = selected.includes(option);
                        return (
                            <button
                                key={index}
                                onClick={() => toggleOption(option)}
                                className={`w-full p-4 rounded-xl border transition-all duration-300 flex items-center gap-3 text-left
                  ${isSelected
                                        ? 'bg-neon-green/10 border-neon-green text-gray-900'
                                        : 'bg-white border-gray-200 text-gray-900 hover:border-gray-600'
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors
                  ${isSelected ? 'bg-neon-green border-neon-green' : 'border-gray-500'}
                `}>
                                    {isSelected && <Check size={16} className="text-black" />}
                                </div>
                                <span className="font-medium text-sm">{option}</span>
                            </button>
                        );
                    })}
                </div>

                <button
                    onClick={handleContinue}
                    disabled={selected.length === 0}
                    className="btn-primary w-full mt-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default Step10_Benefits;

