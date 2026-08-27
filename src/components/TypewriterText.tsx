import React, { useState, useEffect } from 'react';
import { soundFx } from '../utils/audio';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  playSound?: boolean;
  onComplete?: () => void;
  showCursor?: boolean;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  speed = 35,
  delay = 0,
  className = '',
  playSound = false,
  onComplete,
  showCursor = true,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    let index = 0;

    const startTyping = () => {
      setIsTyping(true);
      const intervalId = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          if (playSound && index % 2 === 0) {
            soundFx.playKeypress();
          }
          index++;
        } else {
          clearInterval(intervalId);
          setIsTyping(false);
          setIsFinished(true);
          if (onComplete) onComplete();
        }
      }, speed);

      return () => clearInterval(intervalId);
    };

    timeoutId = setTimeout(startTyping, delay);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [text, speed, delay, playSound, onComplete]);

  return (
    <span className={className}>
      {displayedText}
      {showCursor && (!isFinished || isTyping) && (
        <span className="matrix-cursor" />
      )}
    </span>
  );
};
