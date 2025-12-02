import { useEffect } from 'react';

// Import all images used in the funnel
import loading1 from '../assets/loading_1.png';
import loading2 from '../assets/loading_2.png';
import loading3 from '../assets/loading_3.png';
import loading4 from '../assets/loading_4.png';
import bodyFat from '../assets/body-fat.png';
import slimWaist from '../assets/slim-waist.png';
import socialProof from '../assets/social_proof_students.png';
import fatPersonSilhouette from '../assets/fat_person_silhouette.png';
import waterEffectInternal from '../assets/water_effect_internal.png';
import fatBurningReal from '../assets/fat_burning_real_v2.png';
import dreamBodyFit from '../assets/dream_body_fit.png';
import dreamBodyNatural from '../assets/dream_body_natural.png';
import introTransformation from '../assets/intro-transformation.png';
import carousel1 from '../assets/carousel_1.png';
import carousel2 from '../assets/carousel_2.png';
import carousel3 from '../assets/carousel_3.png';
import carousel4 from '../assets/carousel_4.png';
import transformation1 from '../assets/transformation_1.png';
import transformation2 from '../assets/transformation_2.png';
import transformation3 from '../assets/transformation_3.png';

const ImagePreloader = () => {
    useEffect(() => {
        // Preload all images
        const images = [
            loading1, loading2, loading3, loading4,
            bodyFat, slimWaist, socialProof,
            fatPersonSilhouette, waterEffectInternal, fatBurningReal,
            dreamBodyFit, dreamBodyNatural,
            introTransformation,
            carousel1, carousel2, carousel3, carousel4,
            transformation1, transformation2, transformation3
        ];

        images.forEach((src) => {
            const img = new Image();
            img.src = src;
        });

        // Preload YouTube thumbnail for faster VSL loading
        const ytThumb = new Image();
        ytThumb.src = 'https://i.ytimg.com/vi/AbpNWKUyANo/maxresdefault.jpg';
    }, []);

    return null; // This component doesn't render anything
};

export default ImagePreloader;
