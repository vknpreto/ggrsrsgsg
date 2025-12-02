import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import ProgressBar from '../ui/ProgressBar';
import Slider from '../ui/Slider';

const Step13_Height = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const [height, setHeight] = useState(165);
    const [unit, setUnit] = useState('cm');

    const handleContinue = () => {
        updateAnswer('height', { value: height, unit });
        nextStep();
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={60} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-8 leading-tight">
                    ¿Cuál es tu <span className="text-red-500">altura?</span>
                </h2>

                <p className="text-gray-900 mb-8">
                    Esto nos ayudará a calcular la cantidad exacta de Agua Quema Grasa para tu cuerpo.
                </p>

                {/* Unit Toggle */}
                <div className="flex justify-center mb-8">
                    <div className="bg-white p-1 rounded-lg border border-gray-200 flex">
                        <button
                            onClick={() => setUnit('cm')}
                            className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${unit === 'cm' ? 'bg-red-500 text-gray-900 shadow-lg' : 'text-gray-900 hover:text-gray-900'
                                }`}
                        >
                            CM
                        </button>
                        <button
                            onClick={() => setUnit('ft')}
                            className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${unit === 'ft' ? 'bg-red-500 text-gray-900 shadow-lg' : 'text-gray-900 hover:text-gray-900'
                                }`}
                        >
                            FT
                        </button>
                    </div>
                </div>

                <Slider
                    value={height}
                    min={unit === 'cm' ? 140 : 4}
                    max={unit === 'cm' ? 220 : 7}
                    onChange={setHeight}
                    unit={unit}
                    trackColor="bg-red-500"
                    thumbBorder="border-red-500"
                    shadowColor="shadow-[0_0_10px_#EF4444]"
                />

                <p className="text-center text-gray-700 text-sm mt-2 mb-8">
                    Arrastra para ajustar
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

export default Step13_Height;

