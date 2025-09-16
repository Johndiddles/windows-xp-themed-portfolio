import React from 'react';
import { Minus, Square, X } from 'lucide-react';

interface XPWindowProps {
  title: string;
  children: React.ReactNode;
  isActive?: boolean;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onFocus?: () => void;
  zIndex?: number;
  className?: string;
}

export const XPWindow: React.FC<XPWindowProps> = ({
  title,
  children,
  isActive = true,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  zIndex = 1,
  className = "",
}) => {
  const handleWindowClick = () => {
    onFocus?.();
  };

  return (
    <div 
      className={`window-xp ${className}`}
      style={{ zIndex: zIndex }}
      onClick={handleWindowClick}
    >
      {/* Title Bar */}
      <div 
        className={`window-title-bar ${!isActive ? 'bg-window-title-inactive text-window-title-inactive-foreground' : ''}`}
      >
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 bg-accent rounded-sm flex items-center justify-center">
            <div className="w-2 h-2 bg-primary rounded-sm"></div>
          </div>
          <span className="select-none">{title}</span>
        </div>
        
        <div className="flex items-center gap-1">
          {onMinimize && (
            <button
              onClick={onMinimize}
              className="btn-xp w-6 h-5 flex items-center justify-center"
              title="Minimize"
            >
              <Minus size={8} />
            </button>
          )}
          {onMaximize && (
            <button
              onClick={onMaximize}
              className="btn-xp w-6 h-5 flex items-center justify-center"
              title="Maximize"
            >
              <Square size={8} />
            </button>
          )}
          {onClose && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="btn-xp-close w-6 h-5 flex items-center justify-center"
              title="Close"
            >
              <X size={8} />
            </button>
          )}
        </div>
      </div>
      
      {/* Window Content */}
      <div className="window-content">
        {children}
      </div>
    </div>
  );
};