import React from "react";
import NavBar from "../components/nav_bar";

function Page() {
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
                        className="px-2 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-white/70 shadow-[0_12px_24px_rgba(0,0,0,0.12)] flex items-center gap-16 sm:gap-8"
                        aria-label="Article Bottom Navigation"
                    >




                        {/* Previous */}
                        <button className="flex items-center gap-2 px-4 sm:px-5 py-3 rounded-full bg-gray-300 backdrop-blur-xl border border-white/70 text-black font-semibold text-sm tracking-wide hover:bg-white/60 transition-all duration-200 active:scale-95 shadow-sm">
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