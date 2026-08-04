"use client";

import React from "react";
import { usePathname } from "next/navigation";

interface BottomNavbarProps {
    onNavigate?: (page: string) => void;
    activePage?: string;
}

/**
 * AntiquityBottomNavbar – Floating Glassmorphic Bottom Navigation Bar
 * Optimized for ergonomics, thumb reachability, and editorial visual harmony.
 */
export const AntiquityBottomNavbar: React.FC<BottomNavbarProps> = ({
    onNavigate,
    activePage,
}) => {
    const currentPathname = usePathname();

    const navItems = [
        {
            label: "Home",
            path: "/",
            icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
        },
        {
            label: "Stories",
            path: "/otherstories-detail",
            icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
        },
        {
            label: "Startups",
            path: "/startupslaunch",
            icon: "M13 10V3L4 14h7v7l9-11h-7z",
        },

    ];

    // Priorities: activePage prop > Next.js router pathname > default '/'
    const currentTab = activePage || currentPathname || "/";

    const handleNavClick = (path: string) => {
        if (onNavigate) {
            onNavigate(path);
        }
    };

    return (
        <div className="fixed bottom-6 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
            {/* Floating Glass Container */}
            <nav
                className="pointer-events-auto px-3 py-2 rounded-full bg-white/40 backdrop-blur-2xl border border-white/70 shadow-[0_15px_35px_rgba(0,0,0,0.12)] flex items-center gap-2 max-w-md w-full sm:w-auto"
                aria-label="Bottom Navigation"
            >
                {navItems.map((item) => {
                    // Normalizes matching so "/startupslaunch" matches "startupslaunch" or "/startupslaunch"
                    const isActive =
                        currentTab === item.path ||
                        currentTab === item.path.replace(/^\//, "");

                    return (
                        <button
                            key={item.path}
                            onClick={() => handleNavClick(item.path)}
                            className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 h-11 px-4 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 select-none ${isActive
                                ? "bg-black text-white shadow-md scale-100"
                                : "text-black/80 hover:text-black hover:bg-white/40 active:scale-95"
                                }`}
                        >
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d={item.icon} />
                            </svg>
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </div>
    );
};

export default AntiquityBottomNavbar;