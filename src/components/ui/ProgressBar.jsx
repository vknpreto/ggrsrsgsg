import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ progress }) => {
    return (
        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden mb-6 mx-auto max-w-[90%] mt-4">
            <motion.div
                className="h-full bg-neon-green shadow-[0_0_10px_#39FF14]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
            />
        </div>
    );
};

export default ProgressBar;
