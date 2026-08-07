// ==========================================
// 2. Mock Data (Typed according to Story[])
// ==========================================

import { Story } from "./data_structure";

export const mockStoryData: Story[] = [
    {
        "id": "ai-critical-thinking-warning-2026",
        "imageUrl": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGFpfGVufDB8fDB8fHww",
        "title": "የኤአይ (AI) ፈጣን ምላሾች የማሰብ አቅማችንን ሊያዳክሙት ይችላሉ?",
        "date": "2026-05-18",
        "caption": "በኤአይ ፈጣን ምላሾች መተማመን በራሳችን በጥልቀት የማሰብ እና የመመርመር ልምዳችንን ሊያዳክመው እንደሚችል ባለሙያዎች አስጠነቀቁ።",
        "pages": [
            {
                "pageNumber": 1,
                "heroImage": {
                    "src": "https://plus.unsplash.com/premium_photo-1682756540097-6a887bbcf9b0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGFpfGVufDB8fDB8fHww",
                    "alt": "የሰው ሰራሽ አስተውሎት እና የሰው ልጅ አእምሮ ምስል"
                },
                "contents": [
                    {
                        "id": "p1-1",
                        "type": "paragraph",
                        "text": "በእንግሊዝ የሚገኘው የ'ሮያል ኦብዘርቫቶሪ ግሪንዊች' ተቋም ባለሙያዎች ማስጠንቀቂያ አስተላላፊተዋል። ይኸውም ለሁሉም ጥያቄዎቻችን ከኤአይ (AI) አፕሊኬሽኖች ፈጣን እና ዝግጁ ምላሽ ማግኘታችን፤ በራሳችን በጥልቀት የማሰብ፣ የመመርመር እና ችግሮችን የማስላት አቅማችንን በጊዜ ሂደት ሊያዳክመው ይችላል ብለዋል።"
                    },
                    {
                        "id": "c1-1",
                        "type": "callout",
                        "title": "ዋና ዋና ስጋቶች",
                        "text": "• የመጠየቅ ፍላጎት መቀነስ፦ ኤአይ ወዲያውኑ ምላሽ ሲሰጠን፣ በጥልቀት የመጠየቅ፣ መረጃዎችን የመፈለግ እና ሃሳቦችን የመፈተሽ ልምዳችን ይቋረጣል።\n• ያልተጠበቁ ግኝቶችን ማጣት፦ በታሪክ ውስጥ ሳይንቲስቶች መረጃ ሲፈልጉ፣ ሲሳሳቱ እና ሲመራመሩ የሚያልፉበት ሂደት በኋላ ላይ ለሰው ልጅ ጥቅም የዋሉ በርካታ ያልተጠበቁ ግኝቶች እንዲገኙ አድርጓል። ኤአይ ግን ይህንን ሂደቱን ያስቀረዋል።\n• መረጃን በራስ አለማረጋገጥ፦ እንደ ዊኪፒዲያ ባሉ ቀደምት የኢንተርኔት ምንጮች ላይ ሰዎች ወደ ዋናው የመረጃ ምንጭ በመሄድ ትክክለኛነቱን ያረጋግጡ ነበር። ኤአይ ግን ሁሉንም አዘጋጅቶ ስለሚሰጥ፣ ሰዎች መረጃው እውነተኛ መሆኑን የመመርመር ልምዳቸው ይቀንሳል።"
                    }
                ]
            },
            {
                "pageNumber": 2,
                "heroImage": {
                    "src": "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWl8ZW58MHx8MHx8fDA%3D",
                    "alt": "ምርምር እና ትምህርት የሚያሳይ ምስል"
                },
                "contents": [
                    {
                        "id": "p2-1",
                        "type": "paragraph",
                        "text": "ሁለት ተማሪዎች የቤት ውስጥ ተክላቸው ቅጠል ለምን እንደዋዛ/እንደወါየ ለማወቅ ያደረጉትን ሙከራ እንደ ምሳሌ እንውሰድ፦"
                    },
                    {
                        "id": "c2-1",
                        "type": "callout",
                        "title": "❌ የኤአይ ፈጣን ምላሽ (ያለ ምርምር የተቀበለ ተማሪ)",
                        "text": "ተማሪ 'ሀ' ኤአይን፡ 'የተክሌ ቅጠሎች ለምን ወደ ብጫነት ተቀየሩ?' ብሎ ይጠይቃል። ኤአይ ወዲያውኑ፡ 'በጣም ውኃ ስለጠጣ ነው' ብሎ ይመልስለታል። ተማሪ 'ሀ' ምላሹን ያለ ምንም ጥርጣሬ ተቀብሎ ውኃ ማጣጣቱን ያቆማል። ነገር ግን የቅጠል መዋየት በብርሃን ማነስ፣ በአፈር ችግር ወይም በፖታሺየም እጥረት ሊከሰት እንደሚችል ሳያውቅ ይቀራል።"
                    },
                    {
                        "id": "c2-2",
                        "type": "callout",
                        "title": "💡 በጥልቀት የማሰብ እና የመመርመር መንገድ (የተመራማሪ ተማሪ)",
                        "text": "ተማሪ 'ለ' የአፈሩን እርጥበት ይመረምራል፣ ተክሉ ብርሃን የሚያገኝበትን ቦታ ያያል፣ የተለያዩ አጋጣሚዎችን ያነጻጽራል እንዲሁም መረጃዎችን ይፈትሻል። በዚህ ሂደት ተማሪ 'ለ' ተክሎች እንዴት ብርሃን እንደሚያቀናጁ፣ የአፈር ማዕድናት እንዴት እንደሚሠሩ እና ወደፊት የሚፈጠሩ የተክል ችግሮችን በራሱ እንዴት እንደሚፈታ ይማራል።"
                    },
                    {
                        "id": "q2-1",
                        "type": "quote",
                        "quote": "ኤአይ በጣም ጠቃሚ የቴክኖሎጂ ረዳት ነው። ነገር ግን ቴክኖሎጂውን እንደ መነሻ ረዳት ልንጠቀምበት ይገባል እንጂ የራሳችንን የማሰብ፣ የመጠየቅ እና የመመርመር አቅም ሙሉ በሙሉ እንዲተካው መፍቀድ የለብንም።",
                        "author": "የስነ-ፈለክ ባለሙያዎች"
                    }
                ]
            }
        ]
    },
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