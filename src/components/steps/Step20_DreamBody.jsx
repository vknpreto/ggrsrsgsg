import React from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';
import dreamBodyFit from '../../assets/dream_body_fit.png';
import dreamBodyNatural from '../../assets/dream_body_natural.png';

const options = [
    { label: "En forma", desc: "Cuerpo más definido/atlético", image: dreamBodyFit },
    { label: "Natural", desc: "Cuerpo más natural/suave", image: dreamBodyNatural }
];

const Step20_DreamBody = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [selected, setSelected] = React.useState(null);

    const handleSelect = (option) => {
        setSelected(option.label);
        updateAnswer('dreamBody', option.label);
        setTimeout(() => {
            nextStep();
        }, 500);
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={95} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    ¿Cuál es el cuerpo de <span className="text-neon-green">tus sueños?</span>
                </h2>

                <p className="text-gray-900 mb-8">
                    Elige la opción abajo:
                </p>

                <div className="grid grid-cols-1 gap-4">
                    {options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(option)}
                            className={`w-full p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 group relative overflow-hidden
                                ${selected === option.label
                                    ? 'bg-neon-green/20 border-neon-green shadow-[0_0_20px_rgba(57,255,20,0.3)] scale-[1.02]'
                                    : 'bg-white border-gray-200 hover:border-neon-green hover:shadow-[0_0_15px_rgba(57,255,20,0.2)]'
                                }
                            `}
                        >
                            <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-gray-600">
                                <img
                                    src={option.image}
                                    alt={option.label}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="text-left">
                                <h3 className={`text-xl font-bold transition-colors mb-1
                                    ${selected === option.label ? 'text-neon-green' : 'text-gray-900 group-hover:text-neon-green'}
                                `}>
                                    {option.label}
                                </h3>
                                <p className="text-sm text-gray-900">
                                    {option.desc}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Step20_DreamBody;

