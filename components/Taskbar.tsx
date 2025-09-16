import React from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';

interface TaskbarProps {
  activeWindow: string | null;
  onWindowSelect: (windowId: string) => void;
  onStartClick: () => void;
  isDarkMode: boolean;
  onThemeToggle: () => void;
  windowTabs: Array<{ id: string; title: string; icon?: React.ReactNode }>;
}

export const Taskbar: React.FC<TaskbarProps> = ({
  activeWindow,
  onWindowSelect,
  onStartClick,
  isDarkMode,
  onThemeToggle,
  windowTabs,
}) => {
  const currentTime = new Date().toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });

  return (
    <div className="taskbar fixed bottom-0 left-0 right-0 z-50">
      <div className="flex items-center justify-between w-full h-full px-1">
        {/* Start Button */}
        <button 
          onClick={onStartClick}
          className="start-button flex items-center gap-2"
        >
          <Monitor size={16} />
          <span className="text-xs font-bold">Start</span>
        </button>
        
        {/* Window Tabs */}
        <div className="flex-1 flex items-center gap-1 px-2">
          {windowTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onWindowSelect(tab.id)}
              className={`btn-xp flex items-center gap-1 px-2 py-1 text-xs max-w-40 truncate ${
                activeWindow === tab.id ? 'border-inset bg-button-xp-active' : ''
              }`}
            >
              {tab.icon}
              <span>{tab.title}</span>
            </button>
          ))}
        </div>
        
        {/* System Tray */}
        <div className="flex items-center gap-2 px-2">
          <button
            onClick={onThemeToggle}
            className="btn-xp p-1"
            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          >
            {isDarkMode ? <Sun size={12} /> : <Moon size={12} />}
          </button>
          <div className="text-xs font-mono bg-window-chrome px-2 py-1 border border-border">
            {currentTime}
          </div>
        </div>
      </div>
    </div>
  );
};