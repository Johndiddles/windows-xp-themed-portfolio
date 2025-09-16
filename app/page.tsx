"use client";
import React, { useState, useEffect } from "react";
import { XPWindow } from "../components/XPWindow";
import { Taskbar } from "../components/Taskbar";
import { DesktopIcon } from "../components/DesktopIcon";
import { LoadingScreen } from "../components/LoadingScreen";
import {
  User,
  Folder,
  Briefcase,
  MessageSquare,
  BookOpen,
  Github,
  Twitter,
  Linkedin,
  Mail,
  ExternalLink,
} from "lucide-react";
import { windowsData } from "@/data/windows";
import { socialLinks } from "@/data/socialLinks";

interface WindowState {
  id: string;
  title: string;
  component: React.ReactNode;
  icon: React.ReactNode;
  isMinimized: boolean;
  isVisible: boolean;
  zIndex: number;
}

const HomePage = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeWindow, setActiveWindow] = useState<string | null>("about");
  const [nextZIndex, setNextZIndex] = useState(5);
  const [isLoading, setIsLoading] = useState(true);
  const [windows, setWindows] = useState<WindowState[]>(windowsData);

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Update document theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Window management
  const showWindow = (windowId: string) => {
    setWindows((prev) =>
      prev.map((win) => ({
        ...win,
        isVisible: win.id === windowId ? true : win.isVisible,
        isMinimized: win.id === windowId ? false : win.isMinimized,
        zIndex: win.id === windowId ? nextZIndex : win.zIndex,
      }))
    );
    setActiveWindow(windowId);
    setNextZIndex((prev) => prev + 1);
  };

  const focusWindow = (windowId: string) => {
    setWindows((prev) =>
      prev.map((win) => ({
        ...win,
        zIndex: win.id === windowId ? nextZIndex : win.zIndex,
      }))
    );
    setActiveWindow(windowId);
    setNextZIndex((prev) => prev + 1);
  };

  const minimizeWindow = (windowId: string) => {
    setWindows((prev) =>
      prev.map((win) =>
        win.id === windowId
          ? { ...win, isMinimized: true, isVisible: false }
          : win
      )
    );

    // Find next visible window to activate (highest z-index)
    const visibleWindows = windows.filter(
      (win) => win.id !== windowId && win.isVisible
    );
    const nextWindow = visibleWindows.reduce(
      (highest, current) =>
        current.zIndex > highest.zIndex ? current : highest,
      visibleWindows[0]
    );
    setActiveWindow(nextWindow?.id || null);
  };

  const closeWindow = (windowId: string) => {
    setWindows((prev) =>
      prev.map((win) =>
        win.id === windowId
          ? { ...win, isVisible: false, isMinimized: false }
          : win
      )
    );

    // Find next visible window to activate (highest z-index)
    const visibleWindows = windows.filter(
      (win) => win.id !== windowId && win.isVisible
    );
    const nextWindow = visibleWindows.reduce(
      (highest, current) =>
        current.zIndex > highest.zIndex ? current : highest,
      visibleWindows[0]
    );
    setActiveWindow(nextWindow?.id || null);
  };

  const closeAllWindows = () => {
    setWindows((prev) =>
      prev.map((win) => ({
        ...win,
        isVisible: false,
        isMinimized: false,
      }))
    );
    setActiveWindow(null);
  };

  // Get visible windows sorted by z-index
  const visibleWindows = windows
    .filter((win) => win.isVisible)
    .sort((a, b) => a.zIndex - b.zIndex);

  // Get taskbar tabs (visible or minimized windows)
  const taskbarTabs = windows.filter((win) => win.isVisible || win.isMinimized);

  return (
    <>
      <div className="min-h-screen bg-desktop-with-image relative overflow-hidden">
        <div className="relative w-full min-h-screen flex flex-col overflow-hidden bg-[rgba(0,0,0,0.4)]">
          {isLoading ? (
            <LoadingScreen />
          ) : (
            <>
              {/* Desktop Icons */}
              <div className="absolute top-4 left-4 z-10">
                <div className="grid gap-2">
                  {/* Navigation Icons */}
                  <DesktopIcon
                    // icon={<User size={32} />}
                    icon="/user.png"
                    label="About Me"
                    onClick={() => showWindow("about")}
                    isSelected={activeWindow === "about"}
                  />
                  <DesktopIcon
                    // icon={<Folder size={32} />}
                    icon="/folder.png"
                    label="Projects"
                    onClick={() => showWindow("projects")}
                    isSelected={activeWindow === "projects"}
                  />
                  <DesktopIcon
                    // icon={<Briefcase size={32} />}
                    icon="/folder.png"
                    label="Employment"
                    onClick={() => showWindow("employment")}
                    isSelected={activeWindow === "employment"}
                  />
                  <DesktopIcon
                    // icon={<MessageSquare size={32} />}
                    icon="/folder.png"
                    label="Testimonials"
                    onClick={() => showWindow("testimonials")}
                    isSelected={activeWindow === "testimonials"}
                  />
                  <DesktopIcon
                    // icon={<BookOpen size={32} />}
                    icon="/folder.png"
                    label="Blog"
                    onClick={() => showWindow("blog")}
                    isSelected={activeWindow === "blog"}
                  />
                </div>
              </div>

              {/* Social Media Icons */}
              <div className="absolute top-4 right-4 z-10">
                <div className="grid gap-2">
                  {socialLinks.map((link, index) => (
                    <DesktopIcon
                      key={index}
                      // icon={link.icon}
                      icon="/folder.png"
                      label={link.label}
                      onClick={() => window.open(link.url, "_blank")}
                    />
                  ))}
                </div>
              </div>

              {/* Main Window Area */}
              <div className="flex-1 relative p-16 pb-16">
                {visibleWindows.length > 0 ? (
                  <>
                    {visibleWindows.map((window, index) => (
                      <div
                        key={window.id}
                        className={`absolute inset-16 left-[${
                          8 * index
                        }px] bottom-[${16 * index}px]`}
                        style={{ zIndex: window.zIndex }}
                      >
                        <XPWindow
                          title={window.title}
                          isActive={window.id === activeWindow}
                          onMinimize={() => minimizeWindow(window.id)}
                          onClose={() => closeWindow(window.id)}
                          onFocus={() => focusWindow(window.id)}
                          zIndex={window.zIndex}
                          className="w-full max-w-4xl mx-auto animate-scale-in"
                        >
                          {window.component}
                        </XPWindow>
                      </div>
                    ))}
                  </>
                ) : (
                  // Desktop view when no windows are open
                  <div className="absolute inset-8 bottom-16 flex items-center justify-center">
                    <div className="text-center">
                      <div className="mb-6 text-white">
                        <div className="w-24 h-24 bg-window-chrome border-2 border-border mx-auto mb-4 flex items-center justify-center rounded">
                          <User size={48} className="text-muted-foreground" />
                        </div>
                        <h1 className="text-2xl font-bold mb-2 text-desktop-foreground">
                          John Adepelumi
                        </h1>
                        <p className="text-desktop-foreground/80 mb-4">
                          Full Stack Developer
                        </p>
                        <p className="text-sm text-desktop-foreground/60 mb-6 max-w-md mx-auto">
                          Double-click on the desktop icons to explore my
                          profile, projects, employment history, testimonials,
                          and blog articles.
                        </p>
                      </div>

                      <div className="flex flex-wrap justify-center gap-2">
                        {windows.map((win) => (
                          <button
                            key={win.id}
                            onClick={() => showWindow(win.id)}
                            className="btn-xp text-sm px-3 py-2 flex items-center gap-2"
                          >
                            {win.icon}
                            {win.title.split(" - ")[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Navigation (visible on smaller screens) */}
              <div className="block md:hidden fixed bottom-16 left-4 right-4 z-40">
                <div className="bg-taskbar border border-border rounded p-2">
                  <div className="flex justify-around">
                    {windows.map((win) => (
                      <button
                        key={win.id}
                        onClick={() => showWindow(win.id)}
                        className={`btn-xp p-2 ${
                          activeWindow === win.id
                            ? "border-inset bg-button-xp-active"
                            : ""
                        }`}
                      >
                        {win.icon}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Taskbar */}
              <Taskbar
                activeWindow={activeWindow}
                onWindowSelect={showWindow}
                onStartClick={closeAllWindows}
                isDarkMode={isDarkMode}
                onThemeToggle={toggleTheme}
                windowTabs={taskbarTabs}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default HomePage;
