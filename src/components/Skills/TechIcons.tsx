import React from 'react';

interface TechIconProps {
  id: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ id, className = 'h-7 w-7' }) => {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.5 22.5c-3 .8 1.8 2.4 5.6 2.1 1.6-.1 2.9-.5 3.6-.9M11.3 18.8c-2.8.8 1.7 2.4 5.9 2.1 2.4-.2 4.1-.7 4.7-1.1"
            stroke="#C9A24D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M21 15.2c1.8-.8 3.2.1 2.7 1.8-.4 1.2-2 2-3.4 2.2M10.5 14.8c2.6 1.2 7.5 1.1 9.6-.2"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16.2 5.2c1.7 2.2-1.8 3.8-.6 6.2M19.2 6.8c1 1.5-1.1 2.8-.2 4.5"
            stroke="#C9A24D"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M9.5 26.2c4.5 1 10.5.9 13.8-.4"
            stroke="#C9A24D"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'c':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
          />
          <path
            d="M20.5 12.2A5.5 5.5 0 1 0 20.5 19.8"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
          />
          <path
            d="M16.5 12.5A4.6 4.6 0 1 0 16.5 19.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M19.5 16h3.4M21.2 14.3v3.4M24.2 16h3.2M25.8 14.3v3.4"
            stroke="#C9A24D"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 5h20l-1.8 19.6L16 27l-8.2-2.4L6 5Z"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
            strokeLinejoin="round"
          />
          <path
            d="M21 10.5H11.5l.4 4.5h8.7l-.7 6.2-3.9 1.2-3.9-1.2-.2-2.4"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M6 5h20l-1.8 19.6L16 27l-8.2-2.4L6 5Z"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
            strokeLinejoin="round"
          />
          <path
            d="M11 10.5h10l-.8 4.4H13m7.2 0-.6 6.2-3.6 1.2-3.7-1.2-.2-2"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="5"
            y="5"
            width="22"
            height="22"
            rx="5"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
          />
          <path
            d="M14.5 14v7.2c0 1.4-.8 2.2-2.1 2.2-1 0-1.7-.4-2.1-1.1M22.2 15.2c-.5-.8-1.3-1.2-2.3-1.2-1.3 0-2.2.7-2.2 1.8 0 1.1.8 1.6 2.3 2.1 1.6.5 2.5 1.1 2.5 2.6 0 1.5-1.2 2.5-2.9 2.5-1.4 0-2.5-.6-3.1-1.6"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.3" fill="#FFFFFF" />
          <ellipse cx="16" cy="16" rx="11.5" ry="4.4" stroke="#C9A24D" strokeWidth="1.5" />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.4"
            transform="rotate(60 16 16)"
            stroke="#C9A24D"
            strokeWidth="1.5"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="11.5"
            ry="4.4"
            transform="rotate(120 16 16)"
            stroke="#C9A24D"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <polygon
            points="16,3.5 26.8,9.8 26.8,22.2 16,28.5 5.2,22.2 5.2,9.8"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
          />
          <path
            d="M12.5 19.5v-7l7 7v-7"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="7.5"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
          />
          <text
            x="16"
            y="18.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            PHP
          </text>
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9" ry="3.4" stroke="#C9A24D" strokeWidth="1.8" />
          <path
            d="M7 8.5v14c0 1.9 4 3.4 9 3.4s9-1.5 9-3.4v-14"
            stroke="#C9A24D"
            strokeWidth="1.8"
          />
          <path
            d="M7 15.5c0 1.9 4 3.4 9 3.4s9-1.5 9-3.4"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 4.5C19.8 9.2 21.5 13.8 21.5 18c0 4.2-2.6 7-5.5 8.5-2.9-1.5-5.5-4.3-5.5-8.5 0-4.2 1.7-8.8 5.5-13.5Z"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
          />
          <path d="M16 10.5v17.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'git':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect
            x="16"
            y="4"
            width="17"
            height="17"
            rx="3"
            transform="rotate(45 16 4)"
            stroke="#C9A24D"
            strokeWidth="1.8"
            fill="rgba(201,162,77,0.12)"
          />
          <circle cx="16" cy="11.5" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="20.5" r="2" fill="#FFFFFF" />
          <circle cx="20.5" cy="16" r="2" fill="#FFFFFF" />
          <path d="M16 13.5v5M16 13.5l3.2 2" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5C9.9 5 5 9.9 5 16c0 4.9 3.2 9 7.5 10.4.6.1.8-.2.8-.6v-2c-3.1.7-3.7-1.5-3.7-1.5-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5-1.2-5-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1.9-.2 1.8-.4 2.8-.4s1.9.1 2.8.4c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6C23.8 25 27 20.9 27 16c0-6.1-4.9-11-11-11Z"
            stroke="#C9A24D"
            strokeWidth="1.6"
            fill="rgba(201,162,77,0.1)"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M22.5 5.5 27 7.6v16.8l-4.5 2.1L9.2 13.8 6 16.2l3.2 2.4L22.5 5.5Z"
            stroke="#C9A24D"
            strokeWidth="1.7"
            fill="rgba(201,162,77,0.12)"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 5.5v21M9.2 18.2 6 15.8l3.2-2.4"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
