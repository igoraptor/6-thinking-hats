
import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = (initialSeconds: number, onEnd: () => void) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);
  
  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (isActive) {
      if (secondsLeft > 0) {
        intervalRef.current = window.setInterval(() => {
          setSecondsLeft(prev => prev - 1);
        }, 1000);
      } else {
        stopTimer();
        setIsActive(false);
        onEnd();
      }
    }
    return () => stopTimer();
  }, [isActive, secondsLeft, onEnd, stopTimer]);

  const start = useCallback(() => {
    setIsActive(true);
  }, []);

  const pause = useCallback(() => {
    setIsActive(false);
  }, []);

  const resume = useCallback(() => {
    setIsActive(true);
  }, []);

  return { secondsLeft, isActive, start, pause, resume };
};
