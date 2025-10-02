import React from 'react';
import { useLanguage } from '../hooks/useLanguage';
import { ALL_HATS } from '../constants';
import { HatColor } from '../types';

const AboutScreen: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="w-full max-w-4xl bg-gray-800 p-8 rounded-xl shadow-2xl animate-fade-in">
            <h2 className="text-3xl font-bold text-center mb-4">{t('aboutTitle')}</h2>
            <p className="text-gray-300 text-center mb-8">{t('aboutIntro')}</p>

            <div className="space-y-6">
                {ALL_HATS.map(hat => {
                    const isBlackHat = hat.id === HatColor.BLACK;
                    return (
                        <div key={hat.id} className="flex items-start gap-4 p-4 rounded-lg" style={{ backgroundColor: `${hat.color}20` /* Add transparency */ }}>
                            <div 
                                className={`w-16 h-16 rounded-full flex-shrink-0 ${isBlackHat ? 'border-2 border-gray-300' : ''}`} 
                                style={{ backgroundColor: hat.color }}>
                            </div>
                            <div>
                                <h3 
                                    className={`text-2xl font-bold`} 
                                    style={{ color: isBlackHat ? '#F1F5F9' /* white */ : hat.color }}>
                                    {t(`hatNames.${hat.id}`)}
                                </h3>
                                <p className="text-gray-300 mt-1">{t(`hatDescriptions.${hat.id as HatColor}`)}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default AboutScreen;
