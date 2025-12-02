import React from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { Star, MapPin } from 'lucide-react';
import transformation1 from '../../assets/transformation_1.png';
import transformation2 from '../../assets/transformation_2.png';
import transformation3 from '../../assets/transformation_3.png';

const Step11_SocialProof = () => {
    const { nextStep } = useFunnel();

    return (
        <div className="flex flex-col h-full bg-white px-6 py-8 max-w-md mx-auto w-full overflow-y-auto">
            <div className="flex-1 flex flex-col">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                    🔥 ¡Historias Reales de <span className="text-neon-green">transformación!</span>
                </h2>

                <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-2xl mb-8">
                    {/* Header */}
                    <div className="flex items-center gap-2 mb-4 text-gray-900 text-sm">
                        <MapPin size={16} className="text-neon-green" />
                        <span>Fernanda - Ciudad de México</span>
                    </div>

                    {/* Photos */}
                    <div className="grid grid-cols-3 gap-2 mb-6">
                        {/* Photo 1: Antes */}
                        <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200">
                            <img
                                src={transformation1}
                                alt="Antes"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-[10px] text-center py-1 text-gray-900 font-bold">
                                ANTES
                            </div>
                        </div>

                        {/* Photo 2: Depois 1 */}
                        <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200">
                            <img
                                src={transformation2}
                                alt="Depois 1"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-neon-green/80 text-[10px] text-center py-1 text-black font-bold">
                                30 DÍAS
                            </div>
                        </div>

                        {/* Photo 3: Depois Final */}
                        <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200">
                            <img
                                src={transformation3}
                                alt="Depois Final"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-neon-green text-[10px] text-center py-1 text-black font-bold">
                                HOY
                            </div>
                        </div>
                    </div>

                    {/* Rating */}
                    <div className="flex gap-1 mb-3 text-yellow-400">
                        {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>

                    {/* Name */}
                    <h3 className="font-bold text-gray-900 mb-2">Fernanda Oliveira</h3>

                    {/* Testimonial */}
                    <p className="text-gray-900 text-sm leading-relaxed italic">
                        "¡Ya había intentado de todo para bajar de peso, pero nada funcionaba. Después de incluir la fórmula de Agua Quema Grasa en mi rutina, perdí 11kg sin cambiar nada en mi alimentación! ¡Lo más increíble es que mi hambre y ansiedad disminuyeron naturalmente!"
                    </p>
                </div>

                <button
                    onClick={nextStep}
                    className="btn-primary w-full mt-auto"
                >
                    CONTINUAR
                </button>
            </div>
        </div>
    );
};

export default Step11_SocialProof;

