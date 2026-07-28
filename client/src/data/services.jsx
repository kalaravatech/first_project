function WebsiteIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" focusable="false" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 8.5h18" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="6.25" r="0.6" fill="currentColor" />
      <circle cx="8" cy="6.25" r="0.6" fill="currentColor" />
    </svg>
  );
}

function AppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" focusable="false" {...props}>
      <rect x="3" y="3.5" width="7.5" height="7.5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13.5" y="3.5" width="7.5" height="7.5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="13" width="7.5" height="7.5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="13.5" y="13" width="7.5" height="7.5" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function CollaborationIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true" focusable="false" {...props}>
      <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17" cy="9" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M3 20c0-3 2.5-5.2 5.5-5.2S14 17 14 20M13.5 15.4c2.6.1 5.5 1.6 5.5 4.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const services = [
  {
    slug: "business-websites",
    title: "Business Websites",
    Icon: WebsiteIcon,
    description:
      "We create responsive, modern websites to showcase your brand, services, and contact details.",
  },
  {
    slug: "web-applications",
    title: "Web Applications",
    Icon: AppIcon,
    description:
      "We build custom dashboards, CRM systems, and internal tools tailored to your business workflows.",
  },
  {
    slug: "virtual-collaboration",
    title: "Virtual Collaboration",
    Icon: CollaborationIcon,
    description:
      "We work fully remote, using online communication and project tools to deliver projects smoothly and on time.",
  },
];
