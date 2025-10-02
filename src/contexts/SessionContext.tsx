
import React, { createContext, useState, useCallback, ReactNode } from 'react';
import { SessionHat, Note } from '../types';

interface SessionState {
  sessionTitle: string;
  hats: SessionHat[];
  notes: Note[];
  currentHatIndex: number;
  currentRound: number;
  isSessionActive: boolean;
}

interface SessionContextType extends SessionState {
  setupSession: (title: string, hats: SessionHat[]) => void;
  addNote: (note: string) => void;
  nextHat: () => void;
  startNextRound: () => void;
  endSession: () => void;
  resetSession: () => void;
}

export const SessionContext = createContext<SessionContextType | undefined>(undefined);

const initialState: SessionState = {
  sessionTitle: '',
  hats: [],
  notes: [],
  currentHatIndex: 0,
  currentRound: 1,
  isSessionActive: false,
};

export const SessionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sessionState, setSessionState] = useState<SessionState>(initialState);

  const setupSession = useCallback((title: string, hats: SessionHat[]) => {
    setSessionState({
      ...initialState,
      sessionTitle: title,
      hats,
      isSessionActive: true,
    });
  }, []);
  
  const addNote = useCallback((note: string) => {
    if (sessionState.hats.length === 0) return;
    const currentHat = sessionState.hats[sessionState.currentHatIndex];
    const newNote: Note = {
      round: sessionState.currentRound,
      hatColor: currentHat.id,
      content: note,
    };
    setSessionState(prev => ({
      ...prev,
      notes: [...prev.notes, newNote],
    }));
  }, [sessionState.hats, sessionState.currentHatIndex, sessionState.currentRound]);
  
  const nextHat = useCallback(() => {
    setSessionState(prev => ({
      ...prev,
      currentHatIndex: prev.currentHatIndex + 1,
    }));
  }, []);
  
  const startNextRound = useCallback(() => {
    setSessionState(prev => ({
      ...prev,
      currentHatIndex: 0,
      currentRound: prev.currentRound + 1,
    }));
  }, []);

  const endSession = useCallback(() => {
    setSessionState(prev => ({
      ...prev,
      isSessionActive: false,
    }));
  }, []);

  const resetSession = useCallback(() => {
    setSessionState(initialState);
  }, []);

  const value = {
    ...sessionState,
    setupSession,
    addNote,
    nextHat,
    startNextRound,
    endSession,
    resetSession,
  };

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
};