import { useEffect } from 'react';

export const useFacebookPixel = () => {
    const trackEvent = (eventName, data = {}) => {
        if (window.fbq) {
            window.fbq('track', eventName, data);
        }
    };

    const trackCustomEvent = (eventName, data = {}) => {
        if (window.fbq) {
            window.fbq('trackCustom', eventName, data);
        }
    };

    return { trackEvent, trackCustomEvent };
};
