import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFunnel } from '../../context/FunnelContext';

const variants = {
    enter: (direction) => ({
        x: direction > 0 ? '100%' : '-100%',
        opacity: 0
    }),
    center: {
        zIndex: 1,
        x: 0,
        opacity: 1
    },
    exit: (direction) => ({
        zIndex: 0,
        x: direction < 0 ? '100%' : '-100%',
        opacity: 0
    })
};

const StepWizard = ({ children }) => {
    const { currentStep, direction } = useFunnel();

    return (
        <div className="relative w-full max-w-md mx-auto min-h-screen flex flex-col overflow-hidden bg-white">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                    key={currentStep}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                        x: { type: "spring", stiffness: 300, damping: 30 },
                        opacity: { duration: 0.2 }
                    }}
                    className="flex-1 flex flex-col w-full h-full"
                >
                    {children}
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default StepWizard;
