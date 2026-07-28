const common = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const ICONS = {
  code: (
    <svg {...common}>
      <path d="M8 5 2 12l6 7M16 5l6 7-6 7M14 3l-4 18" />
    </svg>
  ),
  mobile: (
    <svg {...common}>
      <rect x="6" y="2" width="12" height="20" rx="2" />
      <path d="M11 18h2" />
    </svg>
  ),
  cloud: (
    <svg {...common}>
      <path d="M17.5 19H8a5 5 0 1 1 1-9.9A6 6 0 0 1 20 12.5a3.5 3.5 0 0 1-2.5 6.5Z" />
    </svg>
  ),
  design: (
    <svg {...common}>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.4-.3-.4-.5-.9-.5-1.4 0-1.1.9-2 2-2H17a4 4 0 0 0 4-4c0-4.4-4-7.2-9-7.2Z" />
      <circle cx="7.5" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="9.5" cy="8" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.5" cy="7.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  api: (
    <svg {...common}>
      <rect x="3" y="8" width="6" height="8" rx="1" />
      <rect x="15" y="8" width="6" height="8" rx="1" />
      <path d="M9 12h6" />
    </svg>
  ),
  consulting: (
    <svg {...common}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" />
      <path d="M19 8l1.5 1.5M20.5 6.5 19 8" />
    </svg>
  ),
};
