import React from "react";

type SectionTitleProps = {
    id: string;
    className?: string;
    children: React.ReactNode;
}

export default function SectionTitle({ id, className = "", children }: SectionTitleProps) {
    return (
        <div className={`divider ${className}`}>
            <h2 id={id} className="text-4xl font-bold text-center text-balance md:shrink-0 md:whitespace-nowrap">
                {children}
            </h2>
        </div>
    )
}
