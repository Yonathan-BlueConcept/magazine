"use client";
import React, { useState } from "react";
import AntiquityBottomNavbar from "../components/bottom_nav_bar";
import NavBar from "../components/nav_bar";
import { useRouter } from "next/navigation";


// Interface for story items
export interface Story {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    location: string;
    date: string;
    img: string;
    exploreMoreLink: string;
    contactUsLink: string;
}

const TravelArticleCard = () => {
    const stories: Story[] = [
        {
            id: 1,
            title: "Under the Night of Berlin",
            subtitle: "I spent romantic years with you under the night of Berlin, Germany",
            description:
                "The city lights reflected on the Spree as we walked hand in hand through Mitte. Soft jazz drifted from a late-night café, and the Brandenburg Gate stood quietly under a velvet sky. Every corner felt like a memory waiting to be made.",
            location: "Berlin, Germany",
            date: "October 12, 2024",
            img: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=800&q=80",
            exploreMoreLink: "https://gemini.google.com/",
            contactUsLink: "https://gemini.google.com/"
        },
        {
            id: 2,
            title: "Iceland's Winter Sonata",
            subtitle: "A romantic skiing ceremony held in the heart of Iceland",
            description:
                "Snow fell like slow confetti across the black lava fields. We skied under the northern lights, their green ribbons dancing above us. Later, by a geothermal lagoon, the steam rose into the cold air and everything felt still and infinite.",
            location: "Reykjavík, Iceland",
            date: "January 8, 2025",
            img: "https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80",
            exploreMoreLink: "https://gemini.google.com/",
            contactUsLink: "https://gemini.google.com/"
        },
        {
            id: 3,
            title: "Parisian Evening Lights",
            subtitle: "Sunset strolls along the Seine and quiet cafe conversations",
            description:
                "Another evening in Paris near the Seine. The Eiffel Tower glowed in the background while we shared fresh pastries and quiet stories. The city has a vibrant pace, but somehow it made space just for us.",
            location: "Paris, France",
            date: "November 3, 2024",
            img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
            exploreMoreLink: "https://gemini.google.com/",
            contactUsLink: "https://gemini.google.com/"
        },
        {
            id: 4,
            title: "Aurora Hunt in Akureyri",
            subtitle: "Chasing the green lights across frozen Icelandic landscapes",
            description:
                "The ceremony began at dusk. Lanterns lined the trail, and the only sound was the soft crunch of snow under our skis. When the aurora finally appeared, the whole valley seemed to hold its breath.",
            location: "Akureyri, Iceland",
            date: "February 14, 2025",
            img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80",
            exploreMoreLink: "https://gemini.google.com/",
            contactUsLink: "https://gemini.google.com/"
        },
    ];

    const [selectedStory, setSelectedStory] = useState<Story | null>(null);
    const router = useRouter();

    return (
        <div>
            <div
                className="min-h-screen w-full font-sans antialiased text-[#0F0F0F] selection:bg-purple-300 relative flex flex-col justify-between overflow-x-hidden"
                style={{
                    background:
                        "linear-gradient(155deg, #f2d4e7 0%, #dfb3e6 35%, #ca9ee3 65%, #b493ee 100%)",
                }}
            >
                {/* Background Decorative Blobs */}
                <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/20 blur-3xl z-0" />
                <div className="pointer-events-none absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-purple-300/30 blur-3xl z-0" />
                <div className="pointer-events-none absolute bottom-20 left-1/4 w-64 h-64 rounded-full bg-pink-200/25 blur-3xl z-0" />

                <div className="py-4">
                    <NavBar />
                </div>

                {/* Main Content Area */}
                <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-6 overflow-y-auto mb-16 md:mb-20">
                    {/* LIST VIEW */}
                    {!selectedStory && (
                        <div
                            className="
                w-full max-w-sm
                rounded-[28px]
                overflow-hidden
                border border-white/40
                bg-white/55
                backdrop-blur-xl
                shadow-[0_20px_50px_-12px_rgba(120,60,160,0.25)]
                ring-1 ring-white/30
                p-6 space-y-6
                animate-in fade-in duration-200
              "
                        >
                            {/* List Header */}
                            <div>
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-rose-500/90 uppercase">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                                    Featured Startups
                                </span>
                                <h1 className="text-[1.35rem] font-bold text-gray-900 leading-snug mt-2 tracking-tight">
                                    Top Startups launched Recently
                                </h1>
                            </div>

                            <div className="h-px bg-gradient-to-r from-transparent via-purple-200/60 to-transparent" />

                            {/* Stories List */}
                            <div className="space-y-3.5">
                                {stories.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setSelectedStory(item)}
                                        className="
                      w-full flex items-center gap-3.5
                      p-2.5 -mx-1 rounded-2xl
                      text-left
                      cursor-pointer
                      transition-all duration-200
                      hover:bg-white/60
                      active:scale-[0.98]
                      group
                    "
                                    >
                                        <div className="relative flex-shrink-0">
                                            <img
                                                src={item.img}
                                                alt={item.title}
                                                className="
                          w-[4.25rem] h-[4.25rem]
                          rounded-2xl object-cover
                          shadow-md
                          ring-2 ring-white/60
                          group-hover:scale-105 transition-transform duration-200
                        "
                                            />
                                        </div>

                                        <div className="flex-1 min-w-0 pr-1">
                                            <h3 className="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-1 group-hover:text-purple-900">
                                                {item.title}
                                            </h3>
                                            <p className="text-[11px] text-gray-600 line-clamp-2 mt-1 leading-relaxed">
                                                {item.subtitle}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* DETAIL VIEW */}
                    {selectedStory && (
                        <div
                            className="
                w-full max-w-md
                max-h-[calc(100vh-200px)]
                overflow-y-auto
                rounded-[28px]
                border border-white/40
                bg-white/70
                backdrop-blur-2xl
                shadow-[0_20px_50px_-12px_rgba(120,60,160,0.25)]
                ring-1 ring-white/30
                animate-in fade-in slide-in-from-bottom-4 duration-300
                custom-scrollbar
                relative
              "
                        >
                            {/* Sticky Back Button Container */}
                            <div className="sticky top-0 z-30 pointer-events-none h-0">
                                <button
                                    onClick={() => setSelectedStory(null)}
                                    className="
                    pointer-events-auto
                    absolute top-4 left-4
                    flex items-center justify-center
                    w-10 h-10
                    rounded-full
                    bg-white/80 backdrop-blur-md
                    border border-white/50
                    shadow-lg
                    text-gray-800
                    hover:bg-white
                    active:scale-95
                    transition-all duration-200
                  "
                                    aria-label="Go back"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="w-5 h-5"
                                    >
                                        <path d="M15 18l-6-6 6-6" />
                                    </svg>
                                </button>
                            </div>

                            {/* Hero Banner */}
                            <div className="relative h-60 sm:h-64 w-full flex-shrink-0">
                                <img
                                    src={selectedStory.img}
                                    alt={selectedStory.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                                {/* Location Badge */}
                                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[12px] font-medium text-gray-800 shadow-sm">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                            className="w-3.5 h-3.5 text-rose-500"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.685-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.685 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        {selectedStory.location}
                                    </span>
                                    <span className="text-[11px] font-medium text-white/90 drop-shadow">
                                        {selectedStory.date}
                                    </span>
                                </div>
                            </div>

                            {/* Article Content */}
                            <div className="p-6 space-y-5">
                                <div>
                                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-rose-500/90 uppercase">
                                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                                        Travel Story
                                    </span>
                                    <h1 className="text-[1.4rem] font-bold text-gray-900 leading-snug mt-1.5 tracking-tight">
                                        {selectedStory.title}
                                    </h1>
                                    <p className="text-[13px] text-gray-600 mt-1.5 leading-relaxed font-medium">
                                        {selectedStory.subtitle}
                                    </p>
                                </div>

                                <div className="h-px bg-gradient-to-r from-transparent via-purple-300/50 to-transparent" />

                                <p className="text-[14px] text-gray-800 leading-relaxed">
                                    {selectedStory.description}
                                </p>

                                {/* Action Toolbar */}
                                <div className="flex items-center gap-3 pt-2">
                                    <a
                                        href={selectedStory.exploreMoreLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                      flex-1 py-3 rounded-2xl
                      bg-gradient-to-r from-rose-400 to-purple-500
                      text-white text-sm text-center font-semibold
                      shadow-lg shadow-purple-500/25
                      hover:shadow-purple-500/40
                      active:scale-[0.98]
                      transition-all duration-200
                      
                    "
                                    >
                                        Explore More
                                    </a>
                                    <a
                                        href={selectedStory.contactUsLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="
                   p-2 h-12 flex items-center justify-center
                      rounded-2xl
                      bg-white/80 border border-white/60
                      text-gray-700
                      hover:bg-white
                      active:scale-95
                      transition-all duration-200
                    "
                                        aria-label="Share"
                                    >
                                        Contact Us
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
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

export default TravelArticleCard;