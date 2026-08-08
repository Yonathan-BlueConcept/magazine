import Link from 'next/link';
import React from 'react';

interface LogoProps {
    className?: string;
}

export const KelematLogo: React.FC<LogoProps> = ({ className = '' }) => {
    return (
        <Link href="/">
            <div className={`inline-flex mt-3 flex-col items-start select-none ${className}`}>
                {/* "Kelemat" in a modern, bold serif font */}
                <span
                    className="text-3xl font-bold tracking-tight text-slate-900 leading-none"
                    style={{ fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif' }}
                >
                    Kelemat
                </span>

                {/* "Magazine" in a clean, spaced-out sans-serif font, indented beneath */}
                <span
                    className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500 pl-8 pt-1"
                    style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
                >
                    Magazine
                </span>
            </div>
        </Link>
    );
};

export default KelematLogo;