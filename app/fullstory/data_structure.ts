// ==========================================
// 1. Data Structure Definitions (Interfaces)
// ==========================================

export type ContentType = "paragraph" | "callout" | "photo" | "quote" | "interview";

export interface BaseContent {
    id: string;
    type: ContentType;
}

export interface ParagraphContent extends BaseContent {
    type: "paragraph";
    text: string;
}

export interface CalloutContent extends BaseContent {
    type: "callout";
    title?: string;
    text: string;
}

export interface PhotoContent extends BaseContent {
    type: "photo";
    src: string;
    alt: string;
    caption?: string;
}

export interface QuoteContent extends BaseContent {
    type: "quote";
    quote: string;
    author?: string;
}

export interface InterviewContent extends BaseContent {
    type: "interview";
    interviewer: string;
    interviewee: string;
    question: string;
    answer: string;
}

export type PageContent =
    | ParagraphContent
    | CalloutContent
    | PhotoContent
    | QuoteContent
    | InterviewContent;

export interface StoryPage {
    pageNumber: number;
    heroImage: {
        src: string;
        alt: string;
    };
    contents: PageContent[];
}

export interface Story {
    id: string;
    imageUrl: string;
    title: string;
    date: string; // ISO format string e.g. "2026-08-04"
    caption: string;
    pages: StoryPage[];
}

export interface ContentBlockProps {
    content: PageContent;
}