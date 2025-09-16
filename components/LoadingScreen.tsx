import React from "react";

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-desktop flex items-center justify-center z-50">
      <div className="text-center">
        {/* Windows XP Logo/Icon */}
        <div className="mb-8 text-shadow-white">
          <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4 shadow-lg">
            <div className="w-16 h-16 bg-white rounded-md flex items-center justify-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-700 rounded-sm"></div>
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-2 text-white">John Adepelumi</h1>
          <p className="text-white">Loading your desktop...</p>
        </div>

        {/* Windows XP Style Progress Bar */}
        <div className="w-64 mx-auto">
          <div className="bg-window-chrome border-2 border-border p-2 rounded">
            <div className="w-full bg-background h-4 border border-border overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-primary-glow animate-[loading-bar_2s_ease-in-out_infinite]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
