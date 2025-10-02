import React, { useState, useCallback, DragEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../hooks/useSession';
import { useLanguage } from '../hooks/useLanguage';
import { Hat, SessionHat, HatColor } from '../types';
import { ALL_HATS, DEFAULT_HAT_TIME } from '../constants';

const HatItem: React.FC<{
    hat: SessionHat;
    index: number;
    onDragStart: (e: DragEvent<HTMLDivElement>, index: number) => void;
    onDragOver: (e: DragEvent<HTMLDivElement>) => void;
    onDrop: (e: DragEvent<HTMLDivElement>, index: number) => void;
    onTimerChange: (id: HatColor, time: number) => void;
    onApplyToAll: (time: number) => void;
    onRemove: (id: HatColor) => void;
}> = ({ hat, index, onDragStart, onDragOver, onDrop, onTimerChange, onApplyToAll, onRemove }) => {
    const { t } = useLanguage();
    const isBlackHat = hat.id === HatColor.BLACK;
    return (
        <div
            draggable
            onDragStart={(e) => onDragStart(e, index)}
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, index)}
            className={`flex items-center p-3 rounded-lg mb-2 cursor-grab active:cursor-grabbing transition-all duration-300 ease-in-out ${isBlackHat ? 'border-2 border-gray-400' : ''}`}
            style={{ backgroundColor: hat.color }}
        >
            <span className={`flex-grow font-bold ${hat.textColor}`}>{t(`hatNames.${hat.id}`)}</span>
            <input
                type="number"
                min="0"
                value={Math.round(hat.time / 60)}
                onChange={(e) => onTimerChange(hat.id, (parseInt(e.target.value, 10) || 0) * 60)}
                className="w-20 mx-2 text-center bg-white/20 rounded-md p-1 text-white"
                placeholder={t('timer')}
            />
            <button onClick={() => onApplyToAll(hat.time)} title={t('applyToAll')} className="p-1 rounded-full hover:bg-white/20 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${hat.textColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            </button>
            <button 
                onClick={() => onRemove(hat.id)} 
                disabled={hat.id === HatColor.BLUE}
                className="p-1 ml-2 rounded-full hover:bg-white/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${hat.textColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
    );
}

const SetupScreen: React.FC = () => {
    const navigate = useNavigate();
    const { setupSession } = useSession();
    const { t } = useLanguage();

    const [sessionTitle, setSessionTitle] = useState('');
    const [hats, setHats] = useState<SessionHat[]>(
        ALL_HATS.map(hat => ({ ...hat, time: DEFAULT_HAT_TIME }))
    );
    const [unusedHats, setUnusedHats] = useState<Hat[]>([]);
    const [error, setError] = useState<string>('');
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

    const handleTimerChange = (id: HatColor, time: number) => {
        setHats(prev => prev.map(hat => hat.id === id ? { ...hat, time } : hat));
    };

    const handleApplyToAll = (time: number) => {
        setHats(prev => prev.map(hat => ({ ...hat, time })));
    };

    const handleRemoveHat = (id: HatColor) => {
        if (id === HatColor.BLUE) return; // Extra safeguard
        const hatToRemove = hats.find(h => h.id === id);
        if (hatToRemove) {
            setHats(prev => prev.filter(h => h.id !== id));
            setUnusedHats(prev => [...prev, {id: hatToRemove.id, color: hatToRemove.color, textColor: hatToRemove.textColor}]);
        }
    };

    const handleAddHat = (hat: Hat) => {
        setHats(prev => [...prev, { ...hat, time: DEFAULT_HAT_TIME }]);
        setUnusedHats(prev => prev.filter(h => h.id !== hat.id));
    };

    const handleDragStart = (e: DragEvent<HTMLDivElement>, index: number) => {
        setDraggedIndex(index);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };
    
    const handleDrop = (e: DragEvent<HTMLDivElement>, dropIndex: number) => {
        e.preventDefault();
        if (draggedIndex === null || draggedIndex === dropIndex) return;

        const draggedItem = hats[draggedIndex];
        const newHats = [...hats];
        newHats.splice(draggedIndex, 1);
        newHats.splice(dropIndex, 0, draggedItem);
        
        setHats(newHats);
        setDraggedIndex(null);
    };

    const handleStartSession = useCallback(() => {
        setError('');

        if (hats.length === 0) {
            setError(t('errors.noHats'));
            return;
        }

        const blueHat = hats.find(hat => hat.id === HatColor.BLUE);
        if (blueHat && blueHat.time <= 0) {
            setError(t('errors.blueHatNoTime'));
            return;
        }
        
        setupSession(sessionTitle || t('session'), hats);
        navigate('/session');

    }, [hats, sessionTitle, setupSession, navigate, t]);

    return (
        <div className="w-full max-w-2xl bg-gray-800 p-8 rounded-xl shadow-2xl">
            <h2 className="text-3xl font-bold text-center mb-6">{t('setupSession')}</h2>

            <div className="mb-6">
                <label htmlFor="session-title" className="block text-sm font-medium text-gray-300 mb-2">{t('sessionTitle')}</label>
                <input
                    id="session-title"
                    type="text"
                    value={sessionTitle}
                    onChange={(e) => setSessionTitle(e.target.value)}
                    placeholder={t('sessionTitlePlaceholder')}
                    className="w-full bg-gray-700 text-white rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div className="mb-6">
                 <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-lg font-semibold">{t('hatsInSession')}</h3>
                    <span className="text-xs text-gray-400">{t('dragToReorder')}</span>
                </div>
                <div>
                    {hats.map((hat, index) => (
                        <HatItem
                            key={hat.id}
                            hat={hat}
                            index={index}
                            onDragStart={handleDragStart}
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            onTimerChange={handleTimerChange}
                            onApplyToAll={handleApplyToAll}
                            onRemove={handleRemoveHat}
                        />
                    ))}
                </div>
            </div>

            {unusedHats.length > 0 && (
                <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-2">{t('unusedHats')}</h3>
                    <div className="flex flex-wrap gap-2">
                        {unusedHats.map(hat => {
                            const isBlackHat = hat.id === HatColor.BLACK;
                            return (
                                <button
                                    key={hat.id}
                                    onClick={() => handleAddHat(hat)}
                                    className={`px-4 py-2 rounded-md font-bold transition-transform hover:scale-105 ${hat.textColor} ${isBlackHat ? 'border-2 border-gray-400' : ''}`}
                                    style={{ backgroundColor: hat.color }}
                                >
                                    + {t(`hatNames.${hat.id}`)}
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}

            <button
                onClick={handleStartSession}
                disabled={hats.length === 0}
                className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
                {t('startSession')}
            </button>
        </div>
    );
};

export default SetupScreen;