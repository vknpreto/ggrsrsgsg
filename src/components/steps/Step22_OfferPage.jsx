import React, { useEffect } from 'react';
import { useFunnel } from '../../context/FunnelContext';
import { useFacebookPixel } from '../../hooks/useFacebookPixel';
import { Check, Shield, Star, Lock, ShieldCheck } from 'lucide-react';
import beforeProtocol from '../../assets/before-protocol.png';
import afterProtocol from '../../assets/after-protocol.png';
import socialProof from '../../assets/social_proof_students.png';

const Step22_OfferPage = () => {
    const { answers } = useFunnel();
    const { trackEvent } = useFacebookPixel();
    const name = answers.name || "Tú";

    // Track offer page view
    useEffect(() => {
        if (window.fbq) {
            window.fbq('trackCustom', 'OfferPageView', {
                step: 22,
                user_name: name
            });
        }
    }, [name]);

    const handleCheckout = () => {
        trackEvent('InitiateCheckout');
        window.location.href = 'https://pay.hotmart.com/X103135143F?off=s3p34im4&checkoutMode=10';
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 pb-32">
            {/* Header */}
            <div className="bg-gradient-to-r from-neon-green to-[#2ea012] text-black text-center py-3 px-4 font-black text-sm shadow-md sticky top-0 z-30">
                🎉 {name}, ¡tu oferta especial fue liberada!
            </div>

            <div className="max-w-md mx-auto px-4 py-8">

                {/* Comparison Images - Fat vs Fit */}
                <div className="grid grid-cols-2 gap-4 mb-10">
                    <div className="flex flex-col items-center group">
                        <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border-4 border-red-500 shadow-xl mb-3 transform transition-transform group-hover:scale-[1.02]">
                            <img
                                src={beforeProtocol}
                                alt="Sin Agua Quema Grasa"
                                className="w-full h-full object-cover grayscale-[50%]"
                            />
                            <div className="absolute inset-0 bg-red-500/10"></div>
                        </div>
                        <span className="bg-red-600 text-white text-[11px] font-black px-3 py-1.5 rounded-full shadow-lg uppercase tracking-wide">
                            SIN EL PROTOCOLO
                        </span>
                    </div>
                    <div className="flex flex-col items-center group">
                        <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border-4 border-neon-green shadow-[0_0_20px_rgba(57,255,20,0.4)] mb-3 transform transition-transform group-hover:scale-[1.02]">
                            <img
                                src={afterProtocol}
                                alt="Con Agua Quema Grasa"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                        </div>
                        <span className="bg-neon-green text-black text-[11px] font-black px-3 py-1.5 rounded-full shadow-[0_0_15px_rgba(57,255,20,0.6)] uppercase tracking-wide animate-pulse">
                            CON AGUA QUEMA GRASA
                        </span>
                    </div>
                </div>

                {/* Comparison Lists - Bad vs Good */}
                <div className="grid grid-cols-2 gap-4 mb-10">
                    {/* Bad Side */}
                    <div className="bg-white border-2 border-red-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-center mb-3">
                            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-600 text-xl">
                                ☹️
                            </div>
                        </div>
                        <h4 className="text-red-600 font-black text-center text-xs mb-4 uppercase tracking-wider border-b border-red-100 pb-2">
                            Sin el Protocolo
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-[11px] text-gray-700 font-medium">
                                <span className="text-red-500 font-bold text-sm">✕</span>
                                <span>Efecto rebote constante</span>
                            </li>
                            <li className="flex items-start gap-2 text-[11px] text-gray-700 font-medium">
                                <span className="text-red-500 font-bold text-sm">✕</span>
                                <span>Hambre y ansiedad</span>
                            </li>
                            <li className="flex items-start gap-2 text-[11px] text-gray-700 font-medium">
                                <span className="text-red-500 font-bold text-sm">✕</span>
                                <span>Ropa apretada</span>
                            </li>
                            <li className="flex items-start gap-2 text-[11px] text-gray-700 font-medium">
                                <span className="text-red-500 font-bold text-sm">✕</span>
                                <span>Baja autoestima</span>
                            </li>
                        </ul>
                    </div>

                    {/* Good Side */}
                    <div className="bg-white border-2 border-green-400 rounded-2xl p-4 shadow-lg relative overflow-hidden transform scale-[1.02]">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-neon-green/10 blur-2xl rounded-full -mr-10 -mt-10"></div>
                        <div className="flex items-center justify-center mb-3">
                            <div className="w-10 h-10 bg-neon-green rounded-full flex items-center justify-center text-black text-xl shadow-[0_0_15px_rgba(57,255,20,0.4)]">
                                😍
                            </div>
                        </div>
                        <h4 className="text-green-700 font-black text-center text-xs mb-4 uppercase tracking-wider border-b border-green-200 pb-2">
                            Con Agua Quema Grasa
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-[11px] text-gray-800 font-bold">
                                <Check size={14} className="text-green-600 shrink-0 stroke-[3px]" />
                                <span>Metabolismo acelerado</span>
                            </li>
                            <li className="flex items-start gap-2 text-[11px] text-gray-800 font-bold">
                                <Check size={14} className="text-green-600 shrink-0 stroke-[3px]" />
                                <span>Sin pasar hambre</span>
                            </li>
                            <li className="flex items-start gap-2 text-[11px] text-gray-800 font-bold">
                                <Check size={14} className="text-green-600 shrink-0 stroke-[3px]" />
                                <span>Cuerpo desinflamado</span>
                            </li>
                            <li className="flex items-start gap-2 text-[11px] text-gray-800 font-bold">
                                <Check size={14} className="text-green-600 shrink-0 stroke-[3px]" />
                                <span>Autoestima renovada</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* How it Works Copy */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md mb-8 relative overflow-hidden">
                    <div className="absolute left-0 top-0 h-full w-1 bg-neon-green"></div>
                    <h3 className="text-xl font-black text-gray-900 mb-4 uppercase italic">¿Cómo funciona?</h3>
                    <p className="text-sm text-gray-800 mb-4 leading-relaxed font-medium">
                        Con base en tus informaciones, creamos un plan <span className="bg-green-100 text-green-800 px-1 rounded font-bold">100% personalizado</span> para que uses el Agua Quema Grasa.
                    </p>
                    <p className="text-sm text-gray-800 leading-relaxed font-medium">
                        Nuestro enfoque estratégico fue hecho para que logres potenciar tu pérdida de peso en <span className="text-black font-black underline decoration-neon-green decoration-4">4 semanas</span>.
                    </p>
                </div>

                {/* Plan Includes */}
                <div className="bg-gray-900 p-6 rounded-2xl shadow-xl mb-12 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-3xl rounded-full"></div>
                    <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                        <span className="text-neon-green">🚀</span> Tu plan incluye:
                    </h3>

                    <div className="space-y-6 relative z-10">
                        <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                            <h4 className="text-neon-green font-bold mb-2 flex items-center gap-2 text-sm">
                                <Check size={18} />
                                El Protocolo Secreto
                            </h4>
                            <p className="text-xs text-gray-300 leading-relaxed">
                                Basado en Harvard. La forma más rápida y segura de perder peso sin perder músculo.
                            </p>
                        </div>

                        <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                            <h4 className="text-neon-green font-bold mb-2 flex items-center gap-2 text-sm">
                                <Check size={18} />
                                Metas Diarias Claras
                            </h4>
                            <p className="text-xs text-gray-300 leading-relaxed">
                                Para que te mantengas en el camino correcto sin dudas.
                            </p>
                        </div>

                        <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
                            <h4 className="text-neon-green font-bold mb-2 flex items-center gap-2 text-sm">
                                <Check size={18} />
                                Planilla de Seguimiento
                            </h4>
                            <p className="text-xs text-gray-300 leading-relaxed">
                                Mira tu evolución semana tras semana.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Flash Sale Offer Card */}
                <div className="sticky bottom-0 left-0 right-0 z-40 -mx-4">
                    {/* Flash Sale Header */}
                    <div className="bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white text-center py-2 px-4 font-black text-sm uppercase tracking-widest animate-pulse shadow-[0_0_20px_rgba(239,68,68,0.6)] relative z-30 border-y-2 border-yellow-400">
                        ⚡ Promoción Relámpago ⚡
                    </div>

                    <div className="bg-white/95 backdrop-blur-xl border-t-4 border-neon-green p-5 pb-8 shadow-[0_-10px_50px_rgba(0,0,0,0.2)]">

                        {/* Bonuses Preview */}
                        <div className="flex items-center justify-center gap-2 mb-5 overflow-x-auto py-1 no-scrollbar">
                            <div className="bg-green-50 border border-green-200 rounded-full px-3 py-1 flex items-center gap-1.5 shrink-0 shadow-sm">
                                <Lock size={10} className="text-green-600" />
                                <span className="text-[10px] font-bold text-green-800">App Exclusiva</span>
                            </div>
                            <div className="bg-green-50 border border-green-200 rounded-full px-3 py-1 flex items-center gap-1.5 shrink-0 shadow-sm">
                                <Star size={10} className="text-green-600" />
                                <span className="text-[10px] font-bold text-green-800">Comunidad VIP</span>
                            </div>
                            <div className="bg-green-50 border border-green-200 rounded-full px-3 py-1 flex items-center gap-1.5 shrink-0 shadow-sm">
                                <ShieldCheck size={10} className="text-green-600" />
                                <span className="text-[10px] font-bold text-green-800">Soporte 24h</span>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-1 mb-5 bg-gradient-to-b from-gray-50 to-white border-2 border-gray-200 p-4 rounded-2xl shadow-inner w-full max-w-[300px] mx-auto relative overflow-hidden">

                            <div className="flex items-center gap-3 relative z-10 mb-1">
                                <span className="text-gray-500 text-sm font-medium">De <span className="line-through">$29,90</span></span>
                                <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded shadow-sm">
                                    AHORRAS 70%
                                </span>
                            </div>
                            <div className="flex items-baseline gap-1 relative z-10">
                                <span className="text-gray-700 text-sm font-bold">Por solo</span>
                                <span className="text-7xl font-black text-gray-900 tracking-tighter drop-shadow-sm">
                                    $8<span className="text-5xl">,99</span>
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={handleCheckout}
                            className="w-full bg-gradient-to-b from-neon-green to-[#2ea012] text-black font-black text-2xl py-5 rounded-2xl shadow-[0_0_30px_rgba(57,255,20,0.5)] hover:shadow-[0_0_50px_rgba(57,255,20,0.7)] hover:scale-[1.02] transition-all transform active:scale-[0.98] relative overflow-hidden group animate-pulse border-2 border-[#b6ffaa]"
                        >
                            <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
                            <span className="relative z-10 flex items-center justify-center gap-3 drop-shadow-md">
                                ¡QUIERO ADELGAZAR!
                                <Check size={28} className="stroke-[4px]" />
                            </span>
                        </button>

                        <div className="flex items-center justify-center gap-4 mt-4">
                            <div className="flex items-center gap-1.5 text-[10px] text-gray-600 font-medium bg-gray-100 px-2 py-1 rounded">
                                <ShieldCheck size={12} className="text-green-600" />
                                <span>Compra Segura</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] text-gray-600 font-medium bg-gray-100 px-2 py-1 rounded">
                                <Star size={12} className="text-green-600" />
                                <span>Satisfacción Garantizada</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social Proof Image */}
                <div className="mt-8 mb-12">
                    <div className="rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg">
                        <img
                            src={socialProof}
                            alt="Alumnas Satisfechas"
                            className="w-full h-auto"
                        />
                    </div>
                    <p className="text-center text-xs text-gray-600 mt-3 font-medium">
                        ⭐⭐⭐⭐⭐ Más de 15.000 alumnas satisfechas
                    </p>
                </div>

                {/* Facebook Reviews */}
                <div className="pb-8 space-y-4">
                    <h3 className="text-xl font-black text-gray-900 mb-6 text-center uppercase tracking-tight">
                        💬 Lo que dicen ellas...
                    </h3>

                    {/* Review 1 */}
                    <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                                MP
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Sofía Martínez</p>
                                <p className="text-[10px] text-gray-500">Hace 2 horas</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-sm leading-relaxed font-medium">
                            Chicas, estaba desconfiada porque es muy barato, pero decidí probar. ¡En 3 días ya me desinflamé mucho! La receta es súper simple de hacer. ¡Amé! 😍
                        </p>
                        <div className="flex gap-4 mt-3 text-[11px] text-gray-500 font-bold">
                            <span className="cursor-pointer hover:text-blue-600">Me gusta</span>
                            <span className="cursor-pointer hover:text-blue-600">Responder</span>
                            <span className="text-gray-400 font-normal">24</span>
                        </div>
                    </div>

                    {/* Review 2 */}
                    <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 font-bold">
                                CR
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Valentina López</p>
                                <p className="text-[10px] text-gray-500">Hace 5 horas</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-sm leading-relaxed font-medium">
                            Mejor inversión que hice. Ya perdí 2kg en la primera semana solo tomando el agua correctamente. La guía explica todo bien, no hay error. ¡Recomiendo demasiado! 👏👏
                        </p>
                        <div className="flex gap-4 mt-3 text-[11px] text-gray-500 font-bold">
                            <span className="cursor-pointer hover:text-blue-600">Me gusta</span>
                            <span className="cursor-pointer hover:text-blue-600">Responder</span>
                            <span className="text-gray-400 font-normal">56</span>
                        </div>
                    </div>

                    {/* Review 3 */}
                    <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold">
                                AS
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Camila Rodríguez</p>
                                <p className="text-[10px] text-gray-500">Hace 8 horas</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-sm leading-relaxed font-medium">
                            No creía que funcionaba, pero mi amiga lo hizo y bajó muchísimo de peso. Compré hoy y ya recibí el acceso en el email. ¡Vamos a adelgazar para el verano! 🔥👙
                        </p>
                        <div className="flex gap-4 mt-3 text-[11px] text-gray-500 font-bold">
                            <span className="cursor-pointer hover:text-blue-600">Me gusta</span>
                            <span className="cursor-pointer hover:text-blue-600">Responder</span>
                            <span className="text-gray-400 font-normal">112</span>
                        </div>
                    </div>

                    {/* Review 4 */}
                    <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
                                LG
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">Lucía García</p>
                                <p className="text-[10px] text-gray-500">Hace 12 horas</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-sm leading-relaxed font-medium">
                            ¡Increíble! Bajé 4kg en 2 semanas sin hacer ejercicio. El protocolo es muy fácil de seguir y los resultados son reales. Mi esposo también empezó a usarlo. 💪
                        </p>
                        <div className="flex gap-4 mt-3 text-[11px] text-gray-500 font-bold">
                            <span className="cursor-pointer hover:text-blue-600">Me gusta</span>
                            <span className="cursor-pointer hover:text-blue-600">Responder</span>
                            <span className="text-gray-400 font-normal">89</span>
                        </div>
                    </div>

                    {/* Review 5 */}
                    <div className="bg-white rounded-xl p-4 shadow-md border border-gray-100">
                        <div className="flex gap-3 mb-2">
                            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                                MF
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">María Fernanda Torres</p>
                                <p className="text-[10px] text-gray-500">Hace 1 día</p>
                            </div>
                        </div>
                        <p className="text-gray-800 text-sm leading-relaxed font-medium">
                            Lo mejor que compré este año. Tenía miedo de gastar dinero en algo que no funcionara, pero esto es diferente. Ya me siento más ligera y con más energía. ¡100% recomendado! ✨
                        </p>
                        <div className="flex gap-4 mt-3 text-[11px] text-gray-500 font-bold">
                            <span className="cursor-pointer hover:text-blue-600">Me gusta</span>
                            <span className="cursor-pointer hover:text-blue-600">Responder</span>
                            <span className="text-gray-400 font-normal">145</span>
                        </div>
                    </div>
                </div>

                {/* Second CTA Button */}
                <div className="mb-12">
                    <button
                        onClick={handleCheckout}
                        className="btn-primary w-full text-xl py-5 animate-pulse shadow-[0_0_25px_rgba(57,255,20,0.4)] font-black border-2 border-[#b6ffaa]"
                    >
                        ¡QUIERO LA RECETA AHORA!
                    </button>
                </div>

                {/* Guarantee */}
                <div className="text-center mb-12 bg-yellow-50 p-6 rounded-2xl border border-yellow-200">
                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4 text-yellow-600 shadow-sm">
                        <Shield size={32} />
                    </div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">Garantía Total de 30 Días</h3>
                    <p className="text-sm text-gray-800 font-medium leading-relaxed">
                        Si no bajas al menos 5kg en 30 días, te devolvemos cada centavo. ¡Es 100% sin riesgo para ti! ❤️
                    </p>
                </div>

                {/* Footer */}
                <footer className="text-center text-gray-400 text-[10px] py-8 border-t border-gray-200">
                    <p>©️ 2025 - Creado vía inlead.digital | Central de anuncios</p>
                </footer>
            </div>
        </div>
    );
};

export default Step22_OfferPage;
