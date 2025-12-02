import React, { createContext, useContext, useState } from 'react';

const FunnelContext = createContext();

export const useFunnel = () => {
    const context = useContext(FunnelContext);
    if (!context) {
        throw new Error('useFunnel must be used within a FunnelProvider');
    }
    return context;
};

export const FunnelProvider = ({ children }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [answers, setAnswers] = useState({});
    const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward

    // Scroll to top whenever step changes
    React.useEffect(() => {
        window.scrollTo(0, 0);

        // Track step view with Facebook Pixel
        if (window.fbq) {
            window.fbq('trackCustom', 'StepView', {
                step: currentStep,
                step_name: `Step${currentStep}`
            });
        }
    }, [currentStep]);

    const totalSteps = 18; // 1 to 18 (removed steps 7, 8, 16, 21)

    const nextStep = () => {
        if (currentStep < totalSteps) {
            setDirection(1);
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setDirection(-1);
            setCurrentStep(prev => prev - 1);
        }
    };

    const updateAnswer = (key, value) => {
        setAnswers(prev => ({ ...prev, [key]: value }));
    };

    const goToStep = (step) => {
        setDirection(step > currentStep ? 1 : -1);
        setCurrentStep(step);
    };

    return (
        <FunnelContext.Provider value={{
            currentStep,
            totalSteps,
            answers,
            direction,
            nextStep,
            prevStep,
            updateAnswer,
            goToStep
        }}>
            {children}
        </FunnelContext.Provider>
    );
};
