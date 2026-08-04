import React from "react";

function Page() {
    return (
        <div className="bg-[#F7F5F0] min-h-screen">
            {/* Header */}
            <header className="px-5 py-6 bg-white sticky top-0 z-10 shadow-[0_2px_8px_rgba(0,0,0,0.05)]">
                <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button className="h-11 w-11 rounded-full border border-gray-300 bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-gray-50 hover:border-gray-400 transition-colors">
                            <svg
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                            >
                                <path d="M19 12H5M12 19L5 12L12 5" />
                            </svg>
                        </button>
                        <h1 className="text-sm font-semibold text-[#1A1A1A] tracking-wide">
                            THE SCENT OF ANTIQUITY REBORN
                        </h1>
                    </div>

                    <button className="hidden md:flex items-center gap-2.5 px-6 py-3 rounded-full border border-gray-200 bg-white text-gray-800 text-sm font-semibold tracking-wide hover:bg-gray-50 hover:border-gray-300 hover:shadow-sm transition-all duration-200">
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <path d="M12 17h.01" />
                        </svg>
                        Audio Story
                    </button>
                </div>
            </header>

            <main>
                <article className="mx-auto max-w-4xl">
                    {/* Hero Image */}
                    <div className="relative h-96 md:h-[600px] w-full overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1653858381366-7d1ec0b6b2d0?w=1200&auto=format&fit=crop&q=80"
                            alt="Classical Statue with Modern Overlay"
                            className="absolute inset-0 h-full w-full object-cover brightness-[0.85] contrast-[1.1]"
                        />
                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    {/* Page Content */}
                    <div className="px-5 md:px-0 pt-8 pb-28 md:pt-12 md:pb-32 space-y-10 md:space-y-16">
                        <div className="max-w-3xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-tight md:leading-snug tracking-tight mb-8">
                                When History Smells Like Roses: The Secret of the Roman Perfume
                                Flask
                            </h2>

                            <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-serif italic mb-8 border-l-4 border-[#1A1A1A] pl-6">
                                A team of archaeologists in the Negev Desert unearthed more than
                                pottery; they found the fossil of an emotion 2,000 years old.
                            </p>

                            <div className="space-y-6 text-gray-800 text-base md:text-lg leading-relaxed font-sans">
                                <p>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                                    do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                    Ut enim ad minim veniam, quis nostrud exercitation ullamco
                                    laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                                    irure dolor in reprehenderit in voluptate velit esse cillum
                                    dolore eu fugiat nulla pariatur.
                                </p>

                                <p className="bg-white px-5 py-6 rounded-lg border border-gray-200 shadow-[0_8px_20px_rgba(0,0,0,0.03)]">
                                    <strong>Travel tip for history lovers:</strong> The best light
                                    to photograph ancient ruins is at sunrise, just before the heat
                                    sets in.
                                </p>

                                <p>
                                    Excepteur sint occaecat cupidatat non proident, sunt in culpa
                                    qui officia deserunt mollit anim id est laborum. Curabitur
                                    pretium tincidunt lacus. Nulla gravida orci a odio. Mauris
                                    rhoncus. Pellentesque eleifend congue massa. Sed metus.
                                </p>

                                <div className="w-full bg-gray-100 rounded-lg overflow-hidden my-8">
                                    <img
                                        src="https://images.unsplash.com/photo-1511485977113-f34c92461ad9?w=1200&auto=format&fit=crop&q=80"
                                        alt="Exploring Ruins"
                                        className="w-full h-64 md:h-80 object-cover"
                                    />
                                </div>

                                <p>
                                    Integer tincidunt. Cras dapibus. Vivamus elementum semper
                                    nisi. Aenean vulputate eleifend tellus. Aenean leo ligula,
                                    porttitor eu, consequat vitae, eleifend ac, enim. Aliquam
                                    lorem ante, dapibus in, viverra quis, feugiat a, tellus.
                                </p>

                                <blockquote className="h-48 w-full bg-gray-100 rounded-lg flex items-center justify-center text-gray-600 italic px-8 text-center text-lg md:text-xl leading-relaxed">
                                    “The past is never dead. It’s not even past.”
                                </blockquote>

                                <p>
                                    Phasellus viverra nulla ut metus varius laoreet. Quisque
                                    rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue.
                                    Curabitur ullamcorper ultricies nisi.
                                </p>
                            </div>
                        </div>
                    </div>
                </article>
            </main>

            {/* Bottom Navigation Bar */}
            <div className="fixed bottom-6 left-0 right-0 z-50 px-4 pointer-events-none">
                <div className="pointer-events-auto flex justify-center">
                    <nav
                        className="px-2 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/70 shadow-[0_12px_24px_rgba(0,0,0,0.12)] flex items-center gap-1 sm:gap-2"
                        aria-label="Article Bottom Navigation"
                    >
                        {/* Share */}
                        <button className="flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full text-black font-semibold text-sm tracking-wide hover:bg-gray-100 transition-all duration-200 active:scale-95">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="18" cy="5" r="3" />
                                <circle cx="6" cy="12" r="3" />
                                <circle cx="18" cy="19" r="3" />
                                <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
                            </svg>
                            <span className="hidden sm:inline">Share</span>
                        </button>

                        {/* Save */}
                        <button className="flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full text-black font-semibold text-sm tracking-wide hover:bg-gray-100 transition-all duration-200 active:scale-95">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                            </svg>
                            <span className="hidden sm:inline">Save</span>
                        </button>

                        {/* Audio Story (mobile) */}
                        <button className="md:hidden flex items-center gap-2 px-4 py-3 rounded-full text-black font-semibold text-sm tracking-wide hover:bg-gray-100 transition-all duration-200 active:scale-95">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                <circle cx="12" cy="12" r="10" />
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                <path d="M12 17h.01" />
                            </svg>
                            Audio
                        </button>

                        {/* Next */}
                        <button className="flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full bg-black text-white font-semibold text-sm tracking-wide hover:bg-gray-800 transition-all duration-200 active:scale-95">
                            <span className="hidden sm:inline">Next</span>
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </button>
                    </nav>
                </div>
            </div>
        </div>
    );
}

export default Page;