
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../hooks/useSession';
import { useLanguage } from '../hooks/useLanguage';
import { exportAllNotes, exportBlueHatNotes, exportLastBlueHatNote } from '../utils/export';
import { ALL_HATS } from '../constants';
import { Note, HatColor } from '../types';

interface GroupedNotes {
    [round: number]: Note[];
}

const SummaryScreen: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useLanguage();
    const { sessionTitle, notes, isSessionActive, resetSession } = useSession();

    useEffect(() => {
        if (isSessionActive || notes.length === 0 && !sessionTitle) {
            navigate('/');
        }
    }, [isSessionActive, notes, sessionTitle, navigate]);

    const handleExportAll = () => exportAllNotes(sessionTitle, notes, (id) => t(`hatNames.${id}`));
    const handleExportBlue = () => exportBlueHatNotes(sessionTitle, notes, (id) => t(`hatNames.${id}`));
    const handleExportLastBlue = () => exportLastBlueHatNote(sessionTitle, notes, (id) => t(`hatNames.${id}`));
    
    const handleNewSession = () => {
        resetSession();
        navigate('/');
    };

    const groupedNotes = notes.reduce<GroupedNotes>((acc, note) => {
        if (!acc[note.round]) {
            acc[note.round] = [];
        }
        acc[note.round].push(note);
        return acc;
    }, {});

    return (
        <div className="w-full max-w-4xl bg-gray-800 p-8 rounded-xl shadow-2xl">
            <h2 className="text-3xl font-bold text-center mb-2">{t('summary')}</h2>
            <p className="text-center text-gray-400 mb-6 text-xl">{sessionTitle}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <button onClick={handleExportAll} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">{t('exportAll')}</button>
                <button onClick={handleExportBlue} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">{t('exportBlueOnly')}</button>
                <button onClick={handleExportLastBlue} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors">{t('exportLastBlue')}</button>
            </div>
            
            <div className="max-h-96 overflow-y-auto bg-gray-900/50 p-4 rounded-lg">
                {notes.length === 0 ? (
                    <p className="text-center text-gray-400">{t('noNotes')}</p>
                ) : (
                    Object.entries(groupedNotes).map(([round, roundNotes]) => (
                        <div key={round} className="mb-6">
                            <h3 className="text-xl font-bold mb-3 border-b border-gray-600 pb-2">{t('round')} {round}</h3>
                            {roundNotes.map((note: Note, index: number) => {
                                const hat = ALL_HATS.find(h => h.id === note.hatColor);
                                const borderColor = hat?.id === HatColor.BLACK ? '#9CA3AF' : hat?.color;
                                const titleColor = hat?.id === HatColor.BLACK ? '#F1F5F9' : hat?.color;
                                return (
                                    <div key={index} className="mb-4 pl-4 border-l-4" style={{ borderColor: borderColor || '#fff' }}>
                                        <h4 className={`font-bold`} style={{ color: titleColor }}>{t(`hatNames.${note.hatColor as HatColor}`)}</h4>
                                        <p className="text-gray-300 whitespace-pre-wrap">{note.content}</p>
                                    </div>
                                );
                            })}
                        </div>
                    ))
                )}
            </div>

             <button onClick={handleNewSession} className="w-full mt-8 bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition-colors">
                {t('setupNewSession')}
            </button>
        </div>
    );
};

export default SummaryScreen;