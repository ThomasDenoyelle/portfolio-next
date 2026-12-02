"use client"

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import type { Dictionary } from "@/i18n/get_dictionary";

const user = "thom84.1206"
const domain = "gmail.com"

function getEmail() {
    return `${user}@${domain}`
}

type MailButtonProps = {
    className?: string;
    label: string;
}

export function MailButton({ className = "", label }: MailButtonProps) {
    return (
        <button
            type="button"
            onClick={() => { window.location.href = `mailto:${getEmail()}` }}
            aria-label={label}
            className={`cursor-pointer ${className}`}
        >
            <FontAwesomeIcon icon={faEnvelope} />
        </button>
    )
}

type CopyEmailButtonProps = {
    labels: Pick<Dictionary["contact"], "copyEmail" | "copied" | "copyError">;
}

export function CopyEmailButton({ labels }: CopyEmailButtonProps) {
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
                {status === "copied" ? labels.copied : status === "error" ? labels.copyError : labels.copyEmail}
            </span>
        </button>
    )
}
