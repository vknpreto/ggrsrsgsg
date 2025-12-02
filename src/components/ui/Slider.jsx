import React from 'react';

const Slider = ({
    value,
    min,
    max,
    onChange,
    unit = '',
    trackColor = 'bg-neon-green',
    thumbBorder = 'border-neon-green',
    shadowColor = 'shadow-[0_0_10px_#39FF14]'
}) => {
    const percentage = ((value - min) / (max - min)) * 100;

    return (
        <div className="w-full py-4">
            <div className="relative w-full h-2 bg-gray-200 rounded-full">
                {/* Track Fill */}
                <div
                    className={`absolute top-0 left-0 h-full ${trackColor} rounded-full ${shadowColor}`}
                    style={{ width: `${percentage}%` }}
                />

                {/* Thumb */}
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />

                {/* Visual Thumb */}
                <div
                    className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg border-2 ${thumbBorder} pointer-events-none transition-all duration-75`}
                    style={{ left: `calc(${percentage}% - 12px)` }}
                />
            </div>

            <div className="mt-4 text-center">
                <span className="text-4xl font-bold text-gray-900">{value}</span>
                <span className="text-xl text-gray-600 ml-1">{unit}</span>
            </div>
        </div>
    );
};

export default Slider;
