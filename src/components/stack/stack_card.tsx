"use client"

import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {IconDefinition} from "@fortawesome/fontawesome-svg-core";
import { useEffect, useRef, useState } from "react";

type StackProps = {
    faIcon: IconDefinition;
    children?: React.ReactNode;
    delay?: number;
    learning?: boolean;
    learningLabel?: string;
}
export default function StackCard({ children, faIcon, delay = 0, learning = false, learningLabel = "" }: StackProps) {
    const ref = useRef<HTMLDivElement>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const el = ref.current
        if (!el) return

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.15 }
        )

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return(
        <div ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`badge gap-1.5 ${
                learning ? "badge-outline border-dashed border-line-strong text-base-content/70" : "badge-soft badge-info border-line-accent text-primary"
            } transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 ${
                visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}>
            <FontAwesomeIcon icon={faIcon} />
            {children}
            {learning && <span className="sr-only"> {learningLabel}</span>}
        </div>
        )
}