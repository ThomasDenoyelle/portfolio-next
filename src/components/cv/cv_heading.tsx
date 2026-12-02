import type { ReactNode } from "react";

type CvHeadingProps = {
    id: string;
    variant: "main" | "side";
    children: ReactNode;
}

const styles = {
    main: "border-b-2 border-cv-dark pb-1 text-cv-dark text-lg sm:text-xl tracking-[0.08em]",
    side: "text-cv-light text-xl tracking-[0.12em]",
} as const

export default function CvHeading({ id, variant, children }: CvHeadingProps) {
    return (
        <h2 id={id} className={`font-(family-name:--font-cv-heading) text-center font-bold uppercase ${styles[variant]}`}>
            {children}
        </h2>
    )
}
