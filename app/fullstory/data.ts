// ==========================================
// 2. Mock Data (Typed according to Story[])
// ==========================================

import { Story } from "./data_structure";

export const mockStoryData: Story[] = [
    {
        id: "story-roman-perfume-flask",
        title: "When History Smells Like Roses",
        imageUrl: "https://media.istockphoto.com/id/597713483/photo/female-sculptures-at-cemetery.webp?a=1&b=1&s=612x612&w=0&k=20&c=1MDppZDs8ZA13E8gfiiKYo1QxKvzhBcLt1vczreQIwo=",
        date: "2026-08-04",
        caption:
            "A team of archaeologists in the Negev Desert unearthed more than pottery; they found the fossil of an emotion 2,000 years old.",
        pages: [
            {
                pageNumber: 1,
                heroImage: {
                    src: "https://images.unsplash.com/photo-1653858381366-7d1ec0b6b2d0?w=1200&auto=format&fit=crop&q=80",
                    alt: "Classical Statue with Modern Overlay",
                },
                contents: [
                    {
                        id: "c1",
                        type: "paragraph",
                        text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
                    },
                    {
                        id: "c2",
                        type: "callout",
                        title: "Travel tip for history lovers:",
                        text: "The best light to photograph ancient ruins is at sunrise, just before the heat sets in.",
                    },
                    {
                        id: "c3",
                        type: "photo",
                        src: "https://images.unsplash.com/photo-1511485977113-f34c92461ad9?w=1200&auto=format&fit=crop&q=80",
                        alt: "Exploring Ruins",
                        caption: "Excavation site during early morning hours",
                    },
                ],
            },
            {
                pageNumber: 2,
                heroImage: {
                    src: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=1200&auto=format&fit=crop&q=80",
                    alt: "Ancient artifact restoration work in laboratory",
                },
                contents: [
                    {
                        id: "p2-c1",
                        type: "paragraph",
                        text: "The morning after the breakthrough, the atmosphere inside the restoration lab was charged with quiet anticipation.",
                    },
                    {
                        id: "p2-c2",
                        type: "quote",
                        quote: "Scent is the most intense form of memory because it bypasses language entirely.",
                        author: "Dr. Marcus Vance",
                    },
                ],
            },
        ],
    },
    {
        id: "story-sunken-library-alexandria",
        title: "Echoes in the Abyss: Uncovering the Lost Scrolls of Alexandria's Harbor",
        imageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=612&auto=format&fit=crop&q=80",
        date: "2026-08-04",
        caption:
            "Deep beneath the surface of the Eastern Harbour, marine archeologists retrieved sealed lead containers holding preserved papyrus untouched for millennia.",
        pages: [
            {
                pageNumber: 1,
                heroImage: {
                    src: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&auto=format&fit=crop&q=80",
                    alt: "Underwater archeologist diving near ancient stone ruins",
                },
                contents: [
                    {
                        id: "c1",
                        type: "paragraph",
                        text: "Diving into the silt-laden waters of Alexandria feels like stepping through a veil in time. Beneath eight meters of water lie the submerged royal quarters where Cleopatra once walked, now encrusted with coral and barnacles.",
                    },
                    {
                        id: "c2",
                        type: "callout",
                        title: "Diving Tip:",
                        text: "Currents in the harbor can shift abruptly; always maintain contact with the surface line during excavation dives.",
                    },
                    {
                        id: "c3",
                        type: "photo",
                        src: "https://images.unsplash.com/photo-1682687220063-4742bd7fd538?w=1200&auto=format&fit=crop&q=80",
                        alt: "Submerged stone pillar on sea floor",
                        caption: "A fallen granite column from the Ptolemaic palace complex",
                    },
                ],
            },
            {
                pageNumber: 2,
                heroImage: {
                    src: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=1200&auto=format&fit=crop&q=80",
                    alt: "Ancient manuscript under magnifying lens in conservation laboratory",
                },
                contents: [
                    {
                        id: "p2-c1",
                        type: "paragraph",
                        text: "Using specialized multispectral imaging, conservators began scanning the damp papyrus layers, revealing Greek astronomical calculations previously thought lost to history.",
                    },
                    {
                        id: "p2-c2",
                        type: "quote",
                        quote: "Holding a scroll that hasn't been read in two thousand years makes you feel less like a scientist and more like a time traveler.",
                        author: "Elena Rostova",
                    },
                    {
                        id: "p2-c3",
                        type: "interview",
                        interviewer: "Sarah Jenkins",
                        interviewee: "Dr. Aris Thorne",
                        question: "How did organic papyrus survive under water for so long?",
                        answer: "The sealed lead cylindrical containers created an anaerobic environment, completely starving destructive microbes of oxygen.",
                    },
                ],
            },
        ],
    }
];