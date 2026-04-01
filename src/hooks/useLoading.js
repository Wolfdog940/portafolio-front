import { useState, useEffect } from 'react';
import { LOADING_MESSAGES, LOADING_CONFIG } from '../utils/constants';

export const useLoading = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState(LOADING_MESSAGES[0]);

  useEffect(() => {
    let currentMessage = 0;
    const messageInterval = setInterval(() => {
      if (currentMessage < LOADING_MESSAGES.length - 1) {
        currentMessage++;
        setLoadingText(LOADING_MESSAGES[currentMessage]);
      }
    }, LOADING_CONFIG.messageInterval);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(messageInterval);
          setTimeout(() => setLoading(false), LOADING_CONFIG.delayAfterComplete);
          return 100;
        }
        return prev + LOADING_CONFIG.progressStep;
      });
    }, LOADING_CONFIG.progressInterval);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
    };
  }, []);

  return { loading, progress, loadingText };
};
