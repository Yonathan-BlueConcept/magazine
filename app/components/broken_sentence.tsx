import React from "react";

interface BrokenSentenceProps {
    /** Any input sentence string */
    sentence: string;
    /** Grouping mode: "word" splits every word, "pair" splits every 2 words */
    mode?: "word" | "pair";
    /** Tailwind gap class controlling vertical space between lines */
    gap?: string;
    /** Custom typography styles */
    className?: string;
}

export const BrokenSentence: React.FC<BrokenSentenceProps> = ({
    sentence,
    mode = "word",
    gap = "gap-3",
    className = "text-4xl sm:text-6xl font-serif font-bold  text-black uppercase",
}) => {
    if (!sentence) return null;

    const words = sentence.trim().split(/\s+/);

    // Combine words into pairs if mode === "pair" (e.g. "THE", "SCENT OF", "ANTIQUITY REBORN")
    const lines: string[] = [];
    if (mode === "pair") {
        for (let i = 0; i < words.length; i += 2) {
            lines.push(words.slice(i, i + 2).join(" "));
        }
    } else {
        lines.push(...words);
    }

    return (
        <div className={`flex flex-col ${gap} ${className}`}>
            {lines.map((line, index) => (
                <span key={`${line}-${index}`} className="block leading-none">
                    {line}
                </span>
            ))}
        </div>
    );
};

export default BrokenSentence;