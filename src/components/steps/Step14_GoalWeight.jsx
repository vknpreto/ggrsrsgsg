import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';
import Slider from '../ui/Slider';

const Step14_GoalWeight = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [weight, setWeight] = useState(60);
    const [unit, setUnit] = useState('kg');

    const handleContinue = () => {
        updateAnswer('goalWeight', { value: weight, unit });
        nextStep();
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={65} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    ¿Cuál es tu <span className="text-neon-green">objetivo de peso?</span>
                </h2>

                <p className="text-gray-900 mb-8">
                    Define tu meta para que calculemos el protocolo ideal.
                </p>

                {/* Unit Toggle */}
                <div className="flex justify-center mb-8">
                    <div className="bg-white p-1 rounded-full border border-gray-200 flex">
                        <button
                            onClick={() => setUnit('kg')}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${unit === 'kg' ? 'bg-neon-green text-black' : 'text-gray-900'}`}
                        >
                            KG
                        </button>
                        <button
                            onClick={() => setUnit('lb')}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${unit === 'lb' ? 'bg-neon-green text-black' : 'text-gray-900'}`}
                        >
                            LB
                        </button>
                    </div>
                </div>

                <Slider
                    value={weight}
                    min={40}
                    max={120}
                    onChange={setWeight}
                    unit={unit}
                />

                <p className="text-center text-gray-700 text-sm mt-2 mb-8">
                    Arrastra para ajustar
                </p>

                <button
                    onClick={handleContinue}
                    className="btn-primary w-full mt-auto"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default Step14_GoalWeight;

