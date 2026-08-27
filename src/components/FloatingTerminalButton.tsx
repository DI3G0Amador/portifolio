import React from 'react';
import { soundFx } from '../utils/audio';

interface FloatingTerminalButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

export const FloatingTerminalButton: React.FC<FloatingTerminalButtonProps> = ({ onClick, isOpen }) => {
  if (isOpen) return null;

  return (
    <button
      onClick={() => {
        soundFx.playExecute();
        onClick();
      }}
      className="fixed bottom-6 right-6 z-40 header-contact cursor-pointer text-xs font-mono select-none"
      title="Abrir Terminal CLI"
      aria-label="Abrir Terminal CLI"
    >
      &gt;_ CLI
    </button>
  );
};
