"use client"
import React from "react";
import AntiquityBottomNavbar from "../components/bottom_nav_bar";
import NavBar from "../components/nav_bar";
import { useRouter } from "next/navigation";

import Link from "next/link";
import { mockStoryData } from "../fullstory/data";

interface Biography {
    id: string;
    name: string;
    role: string;
    locationAndYears: string;
    imageUrl: string;
}

const biographies: Biography[] = [
    {
        id: "1",
        name: "Leonardo da Vinci",
        role: "Artist, sculptor, architect and inventor",
        locationAndYears: "Republic of Florence  1452 – 1519",
        imageUrl:
            "https://images.unsplash.com/photo-1496670013738-4f730477bfdb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MHx8MHx8fDA%3D",
    },
    {
        id: "2",
        name: "Vincent van Gogh",
        role: "Painter",
        locationAndYears: "Zundert, Netherlands  1853 – 1890",
        imageUrl:
            "https://images.unsplash.com/photo-1464423163665-75e82891f301?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MHx8MHx8fDA%3D",
    },
    {
        id: "3",
        name: "Andy Warhol",
        role: "Artist, director and producer",
        locationAndYears: "Pittsburgh, Pennsylvania, U.S.  1928 – 1987",
        imageUrl:
            "https://media.istockphoto.com/id/597713483/photo/female-sculptures-at-cemetery.webp?a=1&b=1&s=612x612&w=0&k=20&c=1MDppZDs8ZA13E8gfiiKYo1QxKvzhBcLt1vczreQIwo=",
    },
];

const categories: string[] = [
    // "All",
    // "Artists",
    // "Musicians",
    // "Writers",
    // "Architects",
    // "Politicians",
    // "Actors",
    // "Athletes",
    "💡", // The Lightbulb / Spark of an Idea
    "📝", // Planning / Canvas / Blueprint
    "☕", // Late-Night Coding / Hustle
    "🤝", // Finding Co-founders / Early Team
    "🛠️", // Building the MVP (Minimum Viable Product)
    "🧪", // Beta Testing & User Feedback
    "🚀",
    "📉", // The Valley of Death / Early Struggles
    "🔄", // The Pivot
    "🌱", // Early Seed Traction / Validation
    "📊", // Pitch Deck / Metrics Presentation
    "💰", // Pitching Investors / Fundraising
    "📈", // Product-Market Fit & Hockey-Stick Growth
    "👥", // Scaling the Team / Hiring
    "🔥", // High Burn Rate / Crisis Management
    "🏆", // Major Milestone / Market Leader
    "🦄", // Reaching Unicorn Valuation ($1B+)
    "🔔", // IPO / Ringing the Bell
    "🍾"
];



export default function BiographyList() {
    const router = useRouter();
    return (
        <div className="bg-[#f5f5f7] ">

            <NavBar />

            <div className="min-h-screen flex items-start justify-center p-0">

                {/* Main Card */}
                <div className="relative flex w-[340px] h-[640px] bg-white rounded-[28px] shadow-xl overflow-hidden">

                    {/* Left Sidebar */}
                    <div className="w-12 flex flex-col items-center py-5 border-r border-gray-100">
                        {/* Grid icon */}


                        {/* Categories */}
                        <div className="flex flex-col items-center gap-5 text-[11px] font-medium tracking-wide">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    className={`writing-mode-vertical rotate-180 ${cat === "Artists"
                                        ? "text-blue-600 font-semibold"
                                        : "text-gray-400 hover:text-gray-600"
                                        }`}
                                    style={{ writingMode: "vertical-rl" }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Search icon at bottom */}
                        {/* <button className="mt-auto mb-4 text-gray-500">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button> */}
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col pt-5 px-5 pb-6 overflow-y-auto">
                        {/* Header */}
                        <h1 className="text-[17px] font-semibold text-gray-900 mb-5">
                            Stories For You
                        </h1>

                        {/* Biography Cards */}
                        <div className="flex flex-col gap-5">
                            {mockStoryData.map((story: any) => (
                                <Link href={`/fullstory/${story.id}`}>
                                    <div
                                        key={story.id}
                                        className="group cursor-pointer"
                                    >
                                        {/* Image */}
                                        <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3 shadow-sm">
                                            <img
                                                src={story.imageUrl}
                                                alt={story.title}
                                                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                            />
                                        </div>

                                        {/* Info */}
                                        <h2 className="text-[15px] font-semibold text-gray-900 leading-tight">
                                            {story.title}
                                        </h2>
                                        {/* <p className="text-[12px] text-gray-500 mt-0.5">
                                        {story.role}
                                    </p> */}
                                        <p className="text-[11px] text-gray-400 mt-0.5">
                                            {story.date}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                <AntiquityBottomNavbar
                    onNavigate={(page) => {
                        // Prevent double slashes when page is already '/'
                        const targetPath = page.startsWith('/') ? page : `/${page}`;
                        router.push(targetPath);
                    }} />

            </div>
        </div>
    );
}