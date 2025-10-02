import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../hooks/useSession';
import { useLanguage } from '../hooks/useLanguage';
import { useTimer } from '../hooks/useTimer';
import { formatTime } from '../utils/time';
import Modal from '../components/Modal';
import { PEEKING_RULES, ALL_HATS } from '../constants';
import { Note, HatColor } from '../types';

const PeekView: React.FC<{ currentHatColor: HatColor, notes: Note[] }> = ({ currentHatColor, notes }) => {
    const { t } = useLanguage();
    const rules = PEEKING_RULES[currentHatColor];

    if (!rules) return null;

    const filteredNotes = rules === 'all' 
        ? notes 
        : notes.filter(note => rules.includes(note.hatColor));

    if (filteredNotes.length === 0) return null;

    return (
        <details className="w-full max-w-3xl bg-black bg-opacity-20 rounded-lg p-2 mt-4">
            <summary className="cursor-pointer font-semibold text-center py-2">{t('peekTitle')}</summary>
            <div className="mt-2 p-4 bg-black bg-opacity-30 rounded-md max-h-48 overflow-y-auto">
                {filteredNotes.map((note, index) => {
                    const hat = ALL_HATS.find(h => h.id === note.hatColor);
                    const borderColor = hat?.id === HatColor.BLACK ? '#9CA3AF' /* gray-400 */ : hat?.color;
                    return (
                        <div key={index} className="mb-4 border-l-2 pl-3" style={{borderColor: borderColor}}>
                            <p className="font-bold text-sm">{t('round')} {note.round} - {t(`hatNames.${note.hatColor}`)}</p>
                            <p className="whitespace-pre-wrap text-gray-300 text-sm">{note.content}</p>
                        </div>
                    )
                })}
            </div>
        </details>
    );
};

const SessionScreen: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const {
        hats, currentHatIndex, currentRound, notes,
        addNote, nextHat, startNextRound, endSession
    } = useSession();

    const [currentNote, setCurrentNote] = useState('');
    const [isRoundEndModalOpen, setRoundEndModalOpen] = useState(false);
    const hasCalledNextRef = useRef(false);

    const currentHat = hats[currentHatIndex];

    const handleTimerEnd = useCallback(() => {
        if (hasCalledNextRef.current) return;
        
        addNote(currentNote);
        setCurrentNote('');
        hasCalledNextRef.current = true;

        if (currentHatIndex < hats.length - 1) {
            nextHat();
        } else {
            setRoundEndModalOpen(true);
        }
    }, [addNote, currentNote, currentHatIndex, hats.length, nextHat]);

    const { secondsLeft, isActive, start, pause, resume } = useTimer(currentHat?.time || 0, handleTimerEnd);

    useEffect(() => {
        // Redirect if session is not set up
        if (hats.length === 0) {
            navigate('/');
        } else {
            hasCalledNextRef.current = false;
            start();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [hats.length, navigate, currentHatIndex]);

    const handleManualNext = () => {
        pause();
        handleTimerEnd();
    };

    const handleNextRound = () => {
        setRoundEndModalOpen(false);
        startNextRound();
    };

    const handleEndSession = () => {
        addNote(currentNote);
        setRoundEndModalOpen(false);
        endSession();
        navigate('/summary');
    };

    if (!currentHat) {
        return <div className="text-xl">Loading...</div>; // Or redirect
    }

    const hatName = t(`hatNames.${currentHat.id}`);

    return (
        <div 
            className="w-screen h-screen flex flex-col items-center justify-center p-4 md:p-8 transition-colors duration-500 ease-in-out"
            style={{ backgroundColor: currentHat.color }}
        >
            <div className="w-full max-w-3xl flex justify-between items-center mb-4">
                <div className={`px-4 py-2 rounded-lg font-bold ${currentHat.textColor} bg-black/20`}>
                    {t('round')} {currentRound}
                </div>
                <div className={`px-4 py-2 rounded-lg font-bold ${currentHat.textColor} bg-black/20`}>
                    {hatName} ({currentHatIndex + 1}/{hats.length})
                </div>
            </div>

            <p className={`text-center text-lg mb-4 ${currentHat.textColor} opacity-80 max-w-2xl`}>
              {t(`hatReminders.${currentHat.id as HatColor}`)}
            </p>

            <div className={`text-8xl md:text-9xl font-mono font-bold ${currentHat.textColor}`} style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}>
                {formatTime(secondsLeft)}
            </div>

            <textarea
                value={currentNote}
                onChange={(e) => setCurrentNote(e.target.value)}
                placeholder={t('notes')}
                className="w-full max-w-3xl h-48 md:h-64 my-8 p-4 bg-white/10 rounded-lg text-white placeholder-white/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm"
            />
            
            <div className="flex space-x-4">
                <button onClick={isActive ? pause : resume} className={`px-6 py-3 rounded-lg font-bold transition-transform hover:scale-105 ${currentHat.textColor} bg-white/20`}>
                    {isActive ? t('pause') : t('resume')}
                </button>
                <button onClick={handleManualNext} className={`px-6 py-3 rounded-lg font-bold transition-transform hover:scale-105 ${currentHat.textColor} bg-white/20`}>
                    {t('nextHat')}
                </button>
            </div>

            <PeekView currentHatColor={currentHat.id} notes={notes} />
            
            <Modal isOpen={isRoundEndModalOpen}>
                <h3 className="text-2xl font-bold text-center mb-4">{t('endOfRound')}</h3>
                <div className="flex flex-col space-y-4">
                    <button onClick={handleNextRound} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">
                        {t('nextRound')}
                    </button>
                    <button onClick={handleEndSession} className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition-colors">
                        {t('endSession')}
                    </button>
                </div>
            </Modal>
        </div>
    );
};

export default SessionScreen;