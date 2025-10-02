
import { Note, HatColor } from '../types';

const downloadFile = (filename: string, content: string) => {
  const element = document.createElement('a');
  const file = new Blob([content], { type: 'text/plain' });
  element.href = URL.createObjectURL(file);
  element.download = filename;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

// FIX: Changed 'id: string' to 'id: HatColor' for improved type safety.
const formatNotes = (title: string, notes: Note[], getHatName: (id: HatColor) => string): string => {
    let content = `${title}\n\n`;
    content += `Generated on: ${new Date().toLocaleString()}\n`;
    content += '====================================\n\n';

    let currentRound = 0;

    notes.forEach(note => {
        if (note.round !== currentRound) {
            currentRound = note.round;
            content += `\n--- ROUND ${currentRound} ---\n\n`;
        }
        content += `[${getHatName(note.hatColor)}]\n`;
        content += `${note.content}\n\n`;
    });

    return content;
};

// FIX: Changed 'id: string' to 'id: HatColor' for improved type safety.
export const exportAllNotes = (sessionTitle: string, notes: Note[], getHatName: (id: HatColor) => string) => {
    const content = formatNotes(sessionTitle, notes, getHatName);
    downloadFile(`${sessionTitle.replace(/\s/g, '_')}_all_notes.txt`, content);
};

// FIX: Changed 'id: string' to 'id: HatColor' for improved type safety.
export const exportBlueHatNotes = (sessionTitle: string, notes: Note[], getHatName: (id: HatColor) => string) => {
    const blueNotes = notes.filter(note => note.hatColor === 'blue');
    const content = formatNotes(`${sessionTitle} - Blue Hat Notes`, blueNotes, getHatName);
    downloadFile(`${sessionTitle.replace(/\s/g, '_')}_blue_hat_notes.txt`, content);
};

// FIX: Changed 'id: string' to 'id: HatColor' for improved type safety.
export const exportLastBlueHatNote = (sessionTitle: string, notes: Note[], getHatName: (id: HatColor) => string) => {
    const blueNotes = notes.filter(note => note.hatColor === 'blue');
    const lastNote = blueNotes.length > 0 ? [blueNotes[blueNotes.length - 1]] : [];
    const content = formatNotes(`${sessionTitle} - Last Blue Hat Note`, lastNote, getHatName);
    downloadFile(`${sessionTitle.replace(/\s/g, '_')}_last_blue_note.txt`, content);
};
