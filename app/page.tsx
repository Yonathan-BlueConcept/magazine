"use client";

import React from "react";
import AntiquityBottomNavbar from "./components/bottom_nav_bar";
import NavBar from "./components/nav_bar";
import { useRouter } from 'next/navigation';
import Link from "next/link";

/**
 * AntiquityHome – Non-overlapping Editorial Layout
 * Clean separation between content/buttons and visual elements for optimal accessibility.
 */
const AntiquityHome: React.FC = () => {
    const router = useRouter();
    // Custom Unsplash Black & White Photo URL provided
    const statueImageUrl =
        "https://images.unsplash.com/photo-1653858381366-7d1ec0b6b2d0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHBob3RvfGVufDB8fDB8fHww";

    return (
        <div>
            <div className="min-h-screen w-full font-sans antialiased text-[#0F0F0F] selection:bg-purple-300">

                {/* ===================== DESKTOP / TABLET VERSION ===================== */}
                <div className="hidden md:block min-h-screen">
                    <div
                        className="min-h-screen w-full relative overflow-hidden flex flex-col justify-between py-8"
                        style={{
                            background:
                                "linear-gradient(155deg, #f2d4e7 0%, #dfb3e6 35%, #ca9ee3 65%, #b493ee 100%)",
                        }}
                    >
                        {/* Top Bar Header */}

                        {/* <NavBar /> */}

                        {/* Main Hero Grid Content */}
                        <main className="relative z-20 px-8 lg:px-16 my-auto max-w-7xl mx-auto w-full">
                            <div className="grid grid-cols-12 gap-8 items-center">
                                {/* Left Column: Heading + Buttons Stacked Clearly */}
                                <div className="col-span-12 lg:col-span-7 flex flex-col items-start z-20">
                                    <h1 className="text-6xl lg:text-7xl xl:text-8xl leading-[0.9] font-black tracking-tighter uppercase text-black select-none">
                                        THE
                                        <br />
                                        SCENT OF
                                        <br />
                                        ANTIQUITY
                                        <br />
                                        REBORN
                                    </h1>

                                    {/* Glassmorphic Buttons */}
                                    <div className="mt-8 flex items-center gap-4 flex-wrap z-30">
                                        <button className="px-8 py-4 rounded-full bg-white/40 backdrop-blur-xl border border-white/80 text-black font-semibold text-sm tracking-wide shadow-lg hover:bg-white/60 hover:border-white transition-all duration-300 hover:scale-[1.02] active:scale-95">
                                            Read Full Story
                                        </button>
                                        <button className="px-8 py-4 rounded-full bg-black/10 backdrop-blur-md border border-black/15 text-black font-semibold text-sm tracking-wide shadow-sm hover:bg-black/20 hover:border-black/25 transition-all duration-300 hover:scale-[1.02] active:scale-95">
                                            Other Stories
                                        </button>
                                    </div>
                                </div>

                                {/* Right Column: Dedicated Image Container */}
                                <div className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end items-center">
                                    <div className="w-[320px] lg:w-[420px] h-[480px] lg:h-[540px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30 relative">
                                        <img
                                            src={statueImageUrl}
                                            alt="Classical Photography Art"
                                            className="w-full h-full object-cover filter contrast-110 brightness-105 transition-transform duration-700 hover:scale-105"
                                        />
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>

                {/* ===================== MOBILE VERSION ===================== */}
                <div
                    className="md:hidden min-h-screen w-full relative overflow-hidden flex flex-col justify-between pb-24 pt-6"
                    style={{
                        background:
                            "linear-gradient(160deg, #f2d4e7 0%, #dfb3e6 40%, #ca9ee3 70%, #b493ee 100%)",
                    }}
                >
                    {/* Mobile Header */}
                    <NavBar />

                    {/* Mobile Hero Content */}
                    <main className="px-6 py-6 flex-1 flex flex-col justify-center items-start gap-5">
                        {/* Primary Text */}
                        <h1 className="text-[44px] leading-[0.92] font-black tracking-tighter uppercase text-black select-none">
                            THE
                            <br />
                            SCENT OF
                            <br />
                            ANTIQUITY
                            <br />
                            REBORN
                        </h1>

                        {/* Mobile Image Container */}
                        <div className="w-full h-[240px] rounded-2xl overflow-hidden shadow-xl border-2 border-white/40 shrink-0">
                            <img
                                src={statueImageUrl}
                                alt="Classical Photography Art"
                                className="w-full h-full object-cover filter contrast-110"
                            />
                        </div>

                        {/* STORY DESCRIPTION CARD (Between Image and Buttons) */}
                        <div className="w-full p-4 rounded-2xl bg-white/30 backdrop-blur-xl border border-white/60 shadow-sm flex flex-col gap-2">
                            <p className="font-serif italic text-sm leading-snug text-black/90 font-medium">
                                “In the quiet stillness of carved stone lies an eternal fragrance—where forgotten centuries breathe back into the modern world.”
                            </p>
                            <p className="text-[11px] font-sans text-black/70 leading-relaxed font-normal">
                                Uncover the rediscovery of ancient botanical essences preserved through millennia of craftsmanship and art.
                            </p>
                        </div>

                        {/* Mobile Glassmorphic Action Buttons Below Story Text */}
                        <div className="flex flex-col gap-2.5 w-full">
                            <Link
                                href="/fullstory"
                                className="w-full py-3.5 rounded-full bg-white/50 backdrop-blur-xl border border-white/80 text-black font-semibold text-xs tracking-wide shadow-md text-center active:scale-98"
                            >
                                Read Full Story
                            </Link>

                            <Link href="/otherstories-detail" className="w-full py-3.5 rounded-full bg-black/10 backdrop-blur-md border border-black/15 text-black font-semibold text-xs tracking-wide shadow-sm text-center active:scale-98">
                                Other Stories
                            </Link>
                        </div>
                    </main>
                </div>


            </div>
            <AntiquityBottomNavbar
                onNavigate={(page) => {
                    // Prevent double slashes when page is already '/'
                    const targetPath = page.startsWith('/') ? page : `/${page}`;
                    router.push(targetPath);
                }}
            />
        </div>
    );
};

export default AntiquityHome;