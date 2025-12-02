import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';
import Slider from '../ui/Slider';

const Step12_CurrentWeight = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [weight, setWeight] = useState(70);
    const [unit, setUnit] = useState('kg');

    const handleContinue = () => {
        updateAnswer('currentWeight', { value: weight, unit });
        nextStep();
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={55} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 leading-tight">
                    ¿Cuál es tu <span className="text-red-500">peso actual?</span>
                </h2>

                <p className="text-gray-900 mb-8">
                    Esto nos ayudará a calcular tu IMC y metabolismo basal.
                </p>

                {/* Unit Toggle */}
                <div className="flex justify-center mb-8">
                    <div className="bg-white p-1 rounded-lg border border-gray-200 flex">
                        <button
                            onClick={() => setUnit('kg')}
                            className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${unit === 'kg' ? 'bg-red-500 text-gray-900 shadow-lg' : 'text-gray-900 hover:text-gray-900'
                                }`}
                        >
                            KG
                        </button>
                        <button
                            onClick={() => setUnit('lbs')}
                            className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${unit === 'lbs' ? 'bg-red-500 text-gray-900 shadow-lg' : 'text-gray-900 hover:text-gray-900'
                                }`}
                        >
                            LBS
                        </button>
                    </div>
                </div>

                <Slider
                    value={weight}
                    min={unit === 'kg' ? 40 : 88}
                    max={unit === 'kg' ? 180 : 396}
                    onChange={setWeight}
                    unit={unit}
                    trackColor="bg-red-500"
                    thumbBorder="border-red-500"
                    shadowColor="shadow-[0_0_10px_#EF4444]"
                />

                <p className="text-center text-gray-700 text-sm mt-2 mb-8">
                    Arrastra para ajustar
                </p>

                <p className="text-center text-red-500 text-sm font-medium mb-8 bg-red-500/10 p-3 rounded-lg border border-red-500/30">
                    ¡Basado en esto, ajustaremos la dosis ideal para los mejores resultados!
                </p>

                <button
                    onClick={handleContinue}
                    className="btn-primary w-full mt-auto bg-red-500 hover:scale-105 shadow-[0_0_20px_rgba(239,68,68,0.5)] text-gray-900"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default Step12_CurrentWeight;

