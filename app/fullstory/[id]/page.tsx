"use client"
import React, { useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import NavBar from "../../components/nav_bar";
import { ContentBlockProps, Story, PageContent } from "../data_structure";
import { mockStoryData } from "../data"; // Import or define mock story data

const ContentBlock: React.FC<ContentBlockProps> = ({ content }) => {
    switch (content.type) {
        case "paragraph":
            return (
                <p className="text-gray-800 text-base md:text-lg leading-relaxed font-sans">
                    {content.text}
                </p>
            );

        case "callout":
            return (
                <div className="bg-white px-5 py-6 rounded-lg border border-gray-200 shadow-[0_8px_20px_rgba(0,0,0,0.03)] text-gray-800 text-base md:text-lg leading-relaxed">
                    {content.title && <strong className="block mb-2">{content.title}</strong>}

                    <div className="space-y-1.5">
                        {content.text?.split('\n•').map((point, index) => {
                            const cleanPoint = point.trim();
                            if (!cleanPoint) return null;

                            return (
                                <div key={index} className="flex items-start gap-2">
                                    <span className="select-none text-gray-600">•</span>
                                    <span>{cleanPoint}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            );

        case "photo":
            return (
                <div className="w-full bg-gray-100 rounded-lg overflow-hidden my-8">
                    <img
                        src={content.src}
                        alt={content.alt}
                        className="w-full h-64 md:h-80 object-cover"
                    />
                    {content.caption && (
                        <p className="text-xs text-gray-500 mt-2 text-center italic">
                            {content.caption}
                        </p>
                    )}
                </div>
            );

        case "quote":
            return (
                <blockquote className="min-h-48 w-full bg-gray-100 rounded-lg flex flex-col items-center justify-center text-gray-600 italic px-8 py-6 text-center text-lg md:text-xl leading-relaxed">
                    “{content.quote}”
                    {content.author && (
                        <span className="mt-2 text-sm font-sans not-italic text-gray-500">
                            — {content.author}
                        </span>
                    )}
                </blockquote>
            );

        case "interview":
            return (
                <div className="my-6 p-6 bg-stone-100/70 rounded-xl border border-stone-200/80 space-y-4">
                    <div className="space-y-1">
                        <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                            {content.interviewer} (Interviewer)
                        </span>
                        <p className="text-base font-semibold text-gray-900">
                            Q: {content.question}
                        </p>
                    </div>
                    <div className="space-y-1 pl-4 border-l-2 border-stone-400">
                        <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                            {content.interviewee} (Interviewee)
                        </span>
                        <p className="text-base text-gray-800 italic">"{content.answer}"</p>
                    </div>
                </div>
            );

        default:
            return null;
    }
};

interface PageProps {
    stories?: Story[];
    storyId?: string; // Explicit prop override if provided directly
}

export const Page: React.FC<PageProps> = ({
    stories = mockStoryData,
    storyId: propStoryId,
}) => {
    // 1. Read route dynamic segment e.g., /stories/[id]
    const params = useParams();
    // 2. Read route query string e.g., /stories?id=...
    const searchParams = useSearchParams();

    // Priority: Explicit Prop > Dynamic URL Param > Query Search Param
    const targetStoryId =
        propStoryId ||
        (params?.id as string) ||
        searchParams.get("id") ||
        undefined;

    // Look up the active story by ID, defaulting to the first story if not found or unspecified
    const activeStory =
        stories.find((s) => s.id === targetStoryId) || stories[0];

    // Local state for current page index inside the selected story
    const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);

    // Reset page index whenever the active story changes
    const activeStoryId = activeStory?.id;
    React.useEffect(() => {
        setCurrentPageIdx(0);
    }, [activeStoryId]);

    // Handle empty or missing story state
    if (!stories || stories.length === 0 || !activeStory) {
        return (
            <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center p-8 text-gray-600">
                Story not found.
            </div>
        );
    }

    if (!activeStory.pages || activeStory.pages.length === 0) {
        return (
            <div className="min-h-screen bg-[#F7F5F0] flex items-center justify-center p-8 text-gray-600">
                No page content available for this story.
            </div>
        );
    }

    const currentPage = activeStory.pages[currentPageIdx];
    const hasPrevious = currentPageIdx > 0;
    const hasNext = currentPageIdx < activeStory.pages.length - 1;

    return (
        <div className="bg-[#F7F5F0] min-h-screen">
            <header className="sticky top-0 z-50 w-full">
                <NavBar />
            </header>

            <main>
                <article className="mx-auto max-w-4xl">
                    {/* Hero Image */}
                    <div className="relative h-96 md:h-[600px] w-full overflow-hidden">
                        <img
                            src={currentPage.heroImage.src}
                            alt={currentPage.heroImage.alt}
                            className="absolute inset-0 h-full w-full object-cover brightness-[0.85] contrast-[1.1]"
                        />
                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    {/* Page Content */}
                    <div className="px-5 md:px-0 pt-8 pb-28 md:pt-12 md:pb-32 space-y-10 md:space-y-16">
                        <div className="max-w-3xl mx-auto">
                            {/* Header Details */}
                            <div className="text-xs uppercase tracking-widest text-gray-500 mb-2 font-medium">
                                {new Date(activeStory.date).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                })}
                            </div>
                            {
                                currentPageIdx === 0 ? <div>
                                    <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-tight md:leading-snug tracking-tight mb-8">
                                        {activeStory.title}
                                    </h2>

                                    <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-serif italic mb-8 border-l-4 border-[#1A1A1A] pl-6">
                                        {activeStory.caption}
                                    </p>
                                </div> : null
                            }



                            {/* Dynamic Content Rendering */}
                            <div className="space-y-6">
                                {currentPage.contents.map((item: PageContent) => (
                                    <ContentBlock key={item.id} content={item} />
                                ))}
                            </div>
                        </div>
                    </div>
                </article>
            </main>

            {/* Bottom Navigation Bar */}
            <div className="fixed bottom-6 left-0 right-0 z-50 px-4 pointer-events-none">
                <div className="pointer-events-auto flex justify-center">
                    <nav
                        className="px-2 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/70 shadow-[0_12px_24px_rgba(0,0,0,0.12)] flex items-center gap-16 sm:gap-8"
                        aria-label="Article Bottom Navigation"
                    >
                        {/* Previous Button */}
                        <button
                            onClick={() => setCurrentPageIdx((prev) => Math.max(0, prev - 1))}
                            disabled={!hasPrevious}
                            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full backdrop-blur-xl border border-white/70 font-semibold text-sm tracking-wide transition-all duration-200 active:scale-95 shadow-sm ${hasPrevious
                                ? "bg-gray-300 text-black hover:bg-white/60 cursor-pointer"
                                : "bg-gray-200 text-gray-400 cursor-not-allowed opacity-50"
                                }`}
                        >
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M19 12H5M12 19l-7-7 7-7" />
                            </svg>
                            <span className="hidden sm:inline">Previous</span>
                        </button>

                        <span className="text-xs text-gray-600 font-medium">
                            Page {currentPageIdx + 1} of {activeStory.pages.length}
                        </span>

                        {/* Next Button */}
                        <button
                            onClick={() =>
                                setCurrentPageIdx((prev) =>
                                    Math.min(activeStory.pages.length - 1, prev + 1)
                                )
                            }
                            disabled={!hasNext}
                            className={`flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full font-semibold text-sm tracking-wide transition-all duration-200 active:scale-95 ${hasNext
                                ? "bg-black text-white hover:bg-gray-800 cursor-pointer"
                                : "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
                                }`}
                        >
                            <span className="hidden sm:inline">Next</span>
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    );
};

export default Page;