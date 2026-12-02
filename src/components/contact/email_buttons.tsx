"use client"

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy, faEnvelope } from "@fortawesome/free-solid-svg-icons";

const user = "thom84.1206"
const domain = "gmail.com"

function getEmail() {
    return `${user}@${domain}`
}

type MailButtonProps = {
    className?: string;
}

export function MailButton({ className = "" }: MailButtonProps) {
    return (
        <button
            type="button"
            onClick={() => { window.location.href = `mailto:${getEmail()}` }}
            aria-label="M'envoyer un e-mail"
            className={`cursor-pointer ${className}`}
        >
            <FontAwesomeIcon icon={faEnvelope} />
        </button>
    )
}

export function CopyEmailButton() {
    const [status, setStatus] = useState<"idle" | "copied" | "error">("idle")

    async function copy() {
        try {
            await navigator.clipboard.writeText(getEmail())
            setStatus("copied")
        } catch {
            setStatus("error")
        }
        setTimeout(() => setStatus("idle"), 2500)
    }

    return (
        <button type="button" onClick={copy} className="btn btn-soft btn-primary btn-sm">
            <FontAwesomeIcon icon={status === "copied" ? faCheck : faCopy} />
            <span aria-live="polite">
                {status === "copied" ? "Adresse copiée !" : status === "error" ? "Copie impossible" : "Copier mon adresse e-mail"}
            </span>
        </button>
    )
}
