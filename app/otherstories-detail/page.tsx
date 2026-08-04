"use client"
import React from "react";
import AntiquityBottomNavbar from "../components/bottom_nav_bar";
import NavBar from "../components/nav_bar";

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
            "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Francesco_Melzi_-_Portrait_of_Leonardo_-_WGA14795.jpg/440px-Francesco_Melzi_-_Portrait_of_Leonardo_-_WGA14795.jpg",
    },
    {
        id: "2",
        name: "Vincent van Gogh",
        role: "Painter",
        locationAndYears: "Zundert, Netherlands  1853 – 1890",
        imageUrl:
            "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg/440px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project.jpg",
    },
    {
        id: "3",
        name: "Andy Warhol",
        role: "Artist, director and producer",
        locationAndYears: "Pittsburgh, Pennsylvania, U.S.  1928 – 1987",
        imageUrl:
            "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Andy_Warhol_by_Jack_Mitchell.jpg/440px-Andy_Warhol_by_Jack_Mitchell.jpg",
    },
];

const categories = [
    "All",
    "Artists",
    "Musicians",
    "Writers",
    "Architects",
    "Politicians",
    "Actors",
    "Athletes",
];

export default function BiographyList() {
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
                        <button className="mt-auto mb-4 text-gray-500">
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
                        </button>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col pt-5 px-5 pb-6 overflow-y-auto">
                        {/* Header */}
                        <h1 className="text-[17px] font-semibold text-gray-900 mb-5">
                            Biography in detail
                        </h1>

                        {/* Biography Cards */}
                        <div className="flex flex-col gap-5">
                            {biographies.map((bio) => (
                                <div
                                    key={bio.id}
                                    className="group cursor-pointer"
                                >
                                    {/* Image */}
                                    <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-3 shadow-sm">
                                        <img
                                            src={bio.imageUrl}
                                            alt={bio.name}
                                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>

                                    {/* Info */}
                                    <h2 className="text-[15px] font-semibold text-gray-900 leading-tight">
                                        {bio.name}
                                    </h2>
                                    <p className="text-[12px] text-gray-500 mt-0.5">
                                        {bio.role}
                                    </p>
                                    <p className="text-[11px] text-gray-400 mt-0.5">
                                        {bio.locationAndYears}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <AntiquityBottomNavbar
                    onNavigate={(page) => console.log(`Navigated to: ${page}`)}
                />
            </div>
        </div>
    );
}