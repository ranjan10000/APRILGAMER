"use client";

import Link from "next/link";
import { Gamepad2, Menu, X, Sun, Moon, Volume2, VolumeX } from "lucide-react";
import { useState, useEffect } from "react";
import { setSfxMuted } from "@/libs/audio"; // 👈 ஆடியோ ஃபைல் இம்போர்ட்

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/games/action", label: "Action" },
  { href: "/games/puzzle", label: "Puzzle" },
  { href: "/games/classic", label: "Classic" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMuted, setIsMuted] = useState(false); // 👈 சவுண்ட் ஸ்டேட்

  // பிரவுசர் லோட் ஆகும் போது, யூசர் முன்னாடி செலக்ட் பண்ண தீம் மற்றும் சவுண்ட் செட்டிங்கை எடுக்கணும்
  useEffect(() => {
    // 1. தீம் செட்டப்
    const theme = localStorage.getItem("theme");
    if (theme === "dark" || (!theme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }

    // 2. சவுண்ட் செட்டப்
    const soundPref = localStorage.getItem("soundMuted");
    if (soundPref === "true") {
      setIsMuted(true);
      setSfxMuted(true);
    } else {
      setIsMuted(false);
      setSfxMuted(false);
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  const toggleSound = () => {
    const newMutedState = !isMuted;
    setIsMuted(newMutedState);
    setSfxMuted(newMutedState); // 👈 ஆடியோ சிஸ்டத்தை மியூட்/அன்மியூட் பண்றோம்
    localStorage.setItem("soundMuted", newMutedState.toString()); // நினைவில் வைக்கிறோம்
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur transition-colors">
      <div className="max-w-6xl mx-auto flex h-16 items-center justify-between px-4">
        
        {/* லோகோ */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-cyan-600 dark:text-cyan-400">
          <Gamepad2 className="w-6 h-6" />
          AprilGamer
        </Link>

        {/* டெஸ்க்டாப் மெனு */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-gray-600 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition font-medium"
            >
              {link.label}
            </Link>
          ))}

          {/* பட்டன்கள் (Sound & Theme) */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-800">
            {/* சவுண்ட் டோக்கிள் */}
            <button
              onClick={toggleSound}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              aria-label="Toggle Sound"
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-red-500" /> : <Volume2 className="w-5 h-5" />}
            </button>

            {/* தீம் டோக்கிள் */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* மொபைல் மெனு டோக்கிள் பட்டன் */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-600 dark:text-gray-300"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* மொபைல் மெனு */}
      {isOpen && (
        <nav className="md:hidden border-t border-gray-200 dark:border-gray-800 px-4 py-4 flex flex-col gap-4 bg-white dark:bg-gray-950 shadow-lg absolute w-full left-0">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-gray-700 dark:text-gray-300 hover:text-cyan-600 dark:hover:text-cyan-400"
            >
              {link.label}
            </Link>
          ))}
          
          <div className="flex items-center gap-4 mt-2 pt-4 border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={toggleSound}
              className="flex flex-1 items-center justify-center gap-2 text-sm font-medium p-2 rounded-lg bg-gray-100 dark:bg-gray-800"
            >
              {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
              {isMuted ? "Sound Off" : "Sound On"}
            </button>
            <button
              onClick={toggleTheme}
              className="flex flex-1 items-center justify-center gap-2 text-sm font-medium p-2 rounded-lg bg-gray-100 dark:bg-gray-800"
            >
              {isDark ? <Sun className="w-4 h-4 text-yellow-500" /> : <Moon className="w-4 h-4" />}
              {isDark ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}