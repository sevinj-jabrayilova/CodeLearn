import React from 'react';
import './Mascot.css';

const MascotBase = ({ children, expressionName }) => {
    return (
        <div className={`mascot mascot--${expressionName}`}>
            <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mascot__svg"
            >
                {/* Laptop Body */}
                <path
                    d="M15 25C15 22.2386 17.2386 20 20 20H80C82.7614 20 85 22.2386 85 25V65C85 67.7614 82.7614 70 80 70H20C17.2386 70 15 67.7614 15 65V25Z"
                    fill="var(--accent)"
                    stroke="var(--text-primary)"
                    strokeWidth="2"
                />
                {/* Screen Area */}
                <rect
                    x="22"
                    y="27"
                    width="56"
                    height="36"
                    rx="4"
                    fill="var(--bg-card)"
                    stroke="var(--text-primary)"
                    strokeWidth="1.5"
                />
                {/* Keyboard/Base */}
                <path
                    d="M10 70H90L95 80C95 82.7614 92.7614 85 90 85H10C7.23858 85 5 82.7614 5 80L10 70Z"
                    fill="var(--accent)"
                    stroke="var(--text-primary)"
                    strokeWidth="2"
                />
                {/* Expression slot */}
                {children}
            </svg>
        </div>
    );
};

export const MascotIdle = () => (
    <MascotBase expressionName="idle">
        {/* Eyes */}
        <circle cx="42" cy="45" r="3" fill="var(--text-primary)" />
        <circle cx="58" cy="45" r="3" fill="var(--text-primary)" />
        {/* Mouth */}
        <path
            d="M45 53C45 53 47.5 55 50 55C52.5 55 55 53 55 53"
            stroke="var(--text-primary)"
            strokeWidth="2"
            strokeLinecap="round"
        />
    </MascotBase>
);

export const MascotHappy = () => (
    <MascotBase expressionName="happy">
        {/* Star Eyes */}
        <path d="M42 41L43.5 44H46.5L44 46L45 49L42 47L39 49L40 46L37.5 44H40.5L42 41Z" fill="var(--accent)" stroke="var(--text-primary)" strokeWidth="1" />
        <path d="M58 41L59.5 44H62.5L60 46L61 49L58 47L55 49L56 46L53.5 44H56.5L58 41Z" fill="var(--accent)" stroke="var(--text-primary)" strokeWidth="1" />
        {/* Big Smile */}
        <path
            d="M40 52C40 52 45 57 50 57C55 57 60 52 60 52"
            stroke="var(--text-primary)"
            strokeWidth="2"
            strokeLinecap="round"
        />
    </MascotBase>
);

export const MascotSad = () => (
    <MascotBase expressionName="sad">
        <circle cx="42" cy="45" r="2.5" fill="var(--text-primary)" />
        <circle cx="58" cy="45" r="2.5" fill="var(--text-primary)" />
        <path
            d="M46 55C46 55 48.5 53 51 53C53.5 53 56 55 56 55"
            stroke="var(--text-primary)"
            strokeWidth="2"
            strokeLinecap="round"
        />
    </MascotBase>
);

export const MascotNervous = () => (
    <MascotBase expressionName="nervous">
        <circle cx="42" cy="45" r="2.5" fill="var(--text-primary)" />
        <circle cx="58" cy="45" r="2.5" fill="var(--text-primary)" />
        <path
            d="M45 55H55"
            stroke="var(--text-primary)"
            strokeWidth="2"
            strokeLinecap="round"
        />
        {/* Sweat Drop */}
        <path
            d="M72 32C72 32 70 34 70 36C70 38 71.5 39 72.5 39C73.5 39 75 38 75 36C75 34 72 32 72 32Z"
            fill="#40E0D0"
            stroke="var(--text-primary)"
            strokeWidth="1"
        />
    </MascotBase>
);

export const MascotExcited = () => (
    <MascotBase expressionName="excited">
        {/* Heart Eyes */}
        <path
            d="M42 48.5C42 48.5 37 45.5 37 42C37 40.5 38.5 39 40 39C41 39 41.5 39.5 42 40C42.5 39.5 43 39 44 39C45.5 39 47 40.5 47 42C47 45.5 42 48.5 42 48.5Z"
            fill="#FF4B4B"
        />
        <path
            d="M58 48.5C58 48.5 53 45.5 53 42C53 40.5 54.5 39 56 39C57 39 57.5 39.5 58 40C58.5 39.5 59 39 60 39C61.5 39 63 40.5 63 42C63 45.5 58 48.5 58 48.5Z"
            fill="#FF4B4B"
        />
        <path
            d="M42 54C42 54 46 58 50 58C54 58 58 54 58 54"
            stroke="var(--text-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
        />
    </MascotBase>
);

export const MascotSleepy = () => (
    <MascotBase expressionName="sleepy">
        <path d="M38 45H46" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M54 45H62" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" />
        <path
            d="M47 55C47 55 48.5 56 50 56C51.5 56 53 55 53 55"
            stroke="var(--text-primary)"
            strokeWidth="2"
            strokeLinecap="round"
        />
        {/* ZZZ Bubble */}
        <g className="mascot__zzz">
            <text x="75" y="35" fontSize="10" fontWeight="bold" fill="var(--text-secondary)">Z</text>
            <text x="82" y="28" fontSize="8" fontWeight="bold" fill="var(--text-muted)">z</text>
            <text x="88" y="22" fontSize="6" fontWeight="bold" fill="var(--text-muted)">z</text>
        </g>
    </MascotBase>
);
