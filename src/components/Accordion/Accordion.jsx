import "./Accordion.css";
import { useState } from "react";

export default function Accordion({
    title,
    techLine,
    subtitle,
    isOpen,
    returnPointer,
    onToggle,
    children,
}) {
    const handleAccordionButton = (e) => {
        onToggle();
        
        setTimeout(() => {
            const element = document.getElementById(returnPointer);
            if (!element) return;

            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }

    return (
        <div className={`accordion ${isOpen ? "open" : ""}`}>
            <button
                id={title}
                className="accordion-header"
                onClick={handleAccordionButton}
                aria-expanded={isOpen}
            >
                <div className="accordion-text">
                    <h2>{title}</h2>
                    {techLine && (
                        <p className="accordion-techline">{techLine}</p>
                    )}
                    {subtitle && (
                        <p className="accordion-subtitle">{subtitle}</p>
                    )}
                </div>

                <span className="accordion-icon">
                    {isOpen ? "−" : "+"}
                </span>
            </button>

            <div
                className={`accordion-content ${
                    isOpen ? "open" : ""
                }`}
            >
                <div className="accordion-inner">
                    {children}
                </div>
            </div>
        </div>
    );
}