"use client"

import Link from "next/link";
import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import KelematLogo from "./logo";

export default function NavBar() {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [mounted, setMounted] = useState(false);

    const pageRoutes = ["Home", "More Stories", "Whats new", "About"];

    useEffect(() => {
        setMounted(true);
    }, []);

    // Lock body scroll when any modal is open
    useEffect(() => {
        if (isSearchOpen || isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isSearchOpen, isMenuOpen]);

    const handleOpenMenu = useCallback((e: React.SyntheticEvent) => {
        e.stopPropagation();
        setIsMenuOpen(true);
    }, []);

    const handleOpenSearch = useCallback((e: React.SyntheticEvent) => {
        e.stopPropagation();
        setIsSearchOpen(true);
    }, []);

    function linkNavigator(link: string) {
        if (link === pageRoutes[0]) return "/";
        if (link === pageRoutes[1]) return "/otherstories-detail";
        if (link === pageRoutes[2]) return "/whatsnew";
        return "/about";
    }

    // ===== GLASSMORPHIC SEARCH MODAL =====
    const searchModal = isSearchOpen && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4">
            {/* Dark Blurred Glass Backdrop */}
            <div
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity z-10"
                onClick={() => setIsSearchOpen(false)}
            />

            {/* Glassmorphic Card Container */}
            <div className="relative z-20 w-full max-w-md rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] p-6 text-white">
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsSearchOpen(false);
                    }}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer z-30"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="text-white text-xl font-semibold mb-5 tracking-wide drop-shadow-sm">
                    Find your...
                </h2>

                <div className="relative mb-5">
                    <svg
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 pointer-events-none"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="11" cy="11" r="7" />
                        <path d="M21 21l-4.3-4.3" />
                    </svg>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search biographies, artists, stories..."
                        className="w-full h-12 pl-11 pr-4 rounded-2xl bg-white/10 border border-white/30 text-white placeholder:text-white/60 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/20 transition-all appearance-none"
                        autoFocus
                    />
                </div>
            </div>
        </div>
    );

    // ===== GLASSMORPHIC MENU MODAL =====
    const menuModal = isMenuOpen && (
        <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-md transition-opacity z-10"
                onClick={() => setIsMenuOpen(false)}
            />

            {/* Glassmorphic Menu Box */}
            <div className="relative z-20 w-full max-w-xs rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/30 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] p-6 text-white">
                {/* Close Button */}
                <button
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsMenuOpen(false);
                    }}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer z-30"
                >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <h2 className="text-white text-xl font-semibold mb-6 tracking-wide drop-shadow-sm">
                    Menu
                </h2>

                <div className="flex flex-col gap-3">
                    {pageRoutes.map((page) => (
                        <Link
                            href={linkNavigator(page)}
                            key={page}
                            onClick={() => {
                                setIsMenuOpen(false);
                            }}
                            className="w-full h-12 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-medium text-sm tracking-wide transition-all active:scale-[0.98] flex items-center justify-center cursor-pointer shadow-sm"
                        >
                            {page}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="relative w-full py-4 min-h-[120px] flex items-center">
            <header className="px-5 flex items-center justify-between gap-3 relative z-30 w-full max-w-7xl mx-auto select-none pointer-events-auto">
                <button
                    type="button"
                    onClick={handleOpenMenu}
                    className="h-10 px-4 rounded-full bg-black text-white text-xs font-semibold tracking-wide flex items-center gap-1.5 shrink-0 shadow-md transition-transform active:scale-95 cursor-pointer touch-manipulation"
                >
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        className="pointer-events-none"
                    >
                        <path d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                    <span>Menu</span>
                </button>
                <KelematLogo />
            </header>

            {mounted &&
                createPortal(
                    <>
                        {searchModal}
                        {menuModal}
                    </>,
                    document.body
                )}
        </div>
    );
}