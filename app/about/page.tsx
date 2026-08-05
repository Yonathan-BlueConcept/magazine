"use client";

import React from "react";

import { useRouter } from "next/navigation";
import Link from "next/link";
import AntiquityBottomNavbar from "../components/bottom_nav_bar";
import BrokenSentence from "../components/broken_sentence";
import NavBar from "../components/nav_bar";


/**
 * AntiquityAbout – Editorial About & Contact Page
 * Styled with the same glassmorphism, responsive grid, and gradients as AntiquityHome.
 */
const AntiquityAbout: React.FC = () => {
    const router = useRouter();

    const title = "About Kelemat Magazine";
    const aboutText =
        "Kelemat Magazine is an entrepreneurs magazine that tells stories that inspire entrepreneurs.";
    const phoneNumber = "0931726281";
    // Replace with your desired image URL or dynamic asset
    const aboutImageUrl =
        "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000";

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

                        {/* Main Content */}
                        <main className="relative z-20 px-8 lg:px-16 my-auto max-w-7xl mx-auto w-full">
                            <div className="grid grid-cols-12 gap-8 items-center">
                                {/* Left Column: Heading + Content + Contact Card */}
                                <div className="col-span-12 lg:col-span-7 flex flex-col items-start z-20">
                                    <h1 className="text-6xl lg:text-7xl xl:text-8xl leading-[0.9] font-black tracking-tighter uppercase text-black select-none">
                                        <BrokenSentence sentence={title} />
                                    </h1>

                                    {/* Mission Statement Glass Card */}
                                    <div className="mt-8 p-6 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/80 shadow-lg text-black max-w-xl">
                                        <p className="font-serif italic text-lg leading-relaxed text-black/90 font-medium">
                                            “{aboutText}”
                                        </p>
                                    </div>

                                    {/* Contact Us Glassmorphic Section */}
                                    <div className="mt-6 p-6 rounded-3xl bg-black/10 backdrop-blur-md border border-black/15 shadow-sm w-full max-w-xl flex flex-col gap-2">
                                        <h2 className="text-xs uppercase font-bold tracking-widest text-black/60">
                                            Contact Us
                                        </h2>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm font-semibold text-black/80">
                                                Phone:
                                            </span>
                                            <a
                                                href={`tel:${phoneNumber}`}
                                                className="text-lg font-bold text-black underline underline-offset-4 hover:opacity-75 transition-opacity"
                                            >
                                                {phoneNumber}
                                            </a>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="mt-8 flex items-center gap-4 flex-wrap z-30">
                                        <Link
                                            href="/"
                                            className="px-8 py-4 rounded-full bg-white/40 backdrop-blur-xl border border-white/80 text-black font-semibold text-sm tracking-wide shadow-lg hover:bg-white/60 hover:border-white transition-all duration-300 hover:scale-[1.02] active:scale-95"
                                        >
                                            Explore Home
                                        </Link>
                                        <a
                                            href={`tel:${phoneNumber}`}
                                            className="px-8 py-4 rounded-full bg-black/10 backdrop-blur-md border border-black/15 text-black font-semibold text-sm tracking-wide shadow-sm hover:bg-black/20 hover:border-black/25 transition-all duration-300 hover:scale-[1.02] active:scale-95"
                                        >
                                            Call Us Now
                                        </a>
                                    </div>
                                </div>

                                {/* Right Column: Visual Image Container */}
                                <div className="col-span-12 lg:col-span-5 flex justify-center lg:justify-end items-center">
                                    <div className="w-[320px] lg:w-[420px] h-[480px] lg:h-[540px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/30 relative">
                                        <img
                                            src={aboutImageUrl}
                                            alt="Kelemat Magazine Cover"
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

                    {/* Mobile Content */}
                    <main className="px-6 py-6 flex-1 flex flex-col justify-center items-start gap-5">
                        {/* Primary Text */}
                        <BrokenSentence sentence={title} />

                        {/* Mobile Image Container */}
                        <div className="w-full h-[220px] rounded-2xl overflow-hidden shadow-xl border-2 border-white/40 shrink-0">
                            <img
                                src={aboutImageUrl}
                                alt="Kelemat Magazine Cover"
                                className="w-full h-full object-cover filter contrast-110"
                            />
                        </div>

                        {/* ABOUT DESCRIPTION CARD */}
                        <div className="w-full p-4 rounded-2xl bg-white/30 backdrop-blur-xl border border-white/60 shadow-sm flex flex-col gap-2">
                            <p className="font-serif italic text-sm leading-snug text-black/90 font-medium">
                                “{aboutText}”
                            </p>
                        </div>

                        {/* CONTACT US CARD */}
                        <div className="w-full p-4 rounded-2xl bg-black/10 backdrop-blur-md border border-black/15 shadow-sm flex flex-col gap-1">
                            <span className="text-[10px] uppercase font-bold tracking-widest text-black/60">
                                Contact Us
                            </span>
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-black/80">Phone</span>
                                <a
                                    href={`tel:${phoneNumber}`}
                                    className="text-sm font-bold text-black underline underline-offset-2"
                                >
                                    {phoneNumber}
                                </a>
                            </div>
                        </div>

                        {/* Mobile Buttons */}
                        <div className="flex flex-col gap-2.5 w-full">
                            <Link
                                href="/"
                                className="w-full py-3.5 rounded-full bg-white/50 backdrop-blur-xl border border-white/80 text-black font-semibold text-xs tracking-wide shadow-md text-center active:scale-98"
                            >
                                Back to Home
                            </Link>

                            <a
                                href={`tel:${phoneNumber}`}
                                className="w-full py-3.5 rounded-full bg-black/10 backdrop-blur-md border border-black/15 text-black font-semibold text-xs tracking-wide shadow-sm text-center active:scale-98"
                            >
                                Call Us
                            </a>
                        </div>
                    </main>
                </div>
            </div>

            {/* Bottom Navigation Bar */}
            <AntiquityBottomNavbar
                onNavigate={(page: string) => {
                    const targetPath = page.startsWith("/") ? page : `/${page}`;
                    router.push(targetPath);
                }}
            />
        </div>
    );
};

export default AntiquityAbout;