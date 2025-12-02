import React, { useState } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { useFacebookPixel } from '../../hooks/useFacebookPixel';
import ProgressBar from '../ui/ProgressBar';

const Step5_NameCapture = () => {
    const { nextStep, updateAnswer } = useFunnel();
    const { trackEvent } = useFacebookPixel();
    const [name, setName] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            updateAnswer('name', name);
            trackEvent('Lead');
            nextStep();
        }
    };

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full">
            <ProgressBar progress={25} />

            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                    ¿Cuál es tu <span className="text-neon-green">nombre?</span>
                </h2>

                <p className="text-gray-900 mb-8">
                    Para armar tu plan personalizado, necesitamos tu nombre. Tranquila, tus datos están protegidos 🔒
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Escribe tu nombre..."
                        className="w-full p-4 rounded-xl bg-white border border-gray-200 focus:border-neon-green focus:ring-1 focus:ring-neon-green outline-none text-gray-900 placeholder-gray-500 text-lg transition-all"
                        autoFocus
                    />

                    <button
                        type="submit"
                        disabled={!name.trim()}
                        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        CONTINUAR
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Step5_NameCapture;

