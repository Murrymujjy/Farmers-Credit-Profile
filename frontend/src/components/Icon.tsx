import type { ReactNode } from "react";

type IconName =
  | "leaf"
  | "chart"
  | "chat"
  | "insights"
  | "book"
  | "calculator"
  | "menu"
  | "close"
  | "arrow-right"
  | "check"
  | "warning"
  | "upload"
  | "download"
  | "sun"
  | "phone"
  | "users"
  | "sprout";

const paths: Record<IconName, ReactNode> = {
  leaf: (
    <path d="M5 12c0-4.5 3.5-8 9-8h5v5c0 5.5-3.5 9-9 9H5v-6Z M5 18c4-1 7-3 9-6" />
  ),
  sprout: (
    <path d="M12 21v-8m0 0c0-3 -2-5-6-5 0 4 2 6 6 6Zm0 0c0-4 3-6 7-6 0 4.5-3 6.5-7 6.5Z" />
  ),
  chart: <path d="M4 20V10m6 10V4m6 16v-7m6 7V8" />,
  chat: (
    <path d="M4 5h16v11H8l-4 4V5Z" />
  ),
  insights: <path d="M3 17l5-5 4 4 8-9M14 6h6v6" />,
  book: <path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1V5Zm8 1v13" />,
  calculator: (
    <path d="M6 3h12v18H6V3Zm2 3h8M8 10h2m3 0h2m-7 4h2m3 0h2m-7 4h2m3 0h2" />
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M5 13l4 4L19 7" />,
  warning: <path d="M12 9v4m0 4h.01M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />,
  upload: <path d="M12 16V4m0 0 5 5m-5-5-5 5M4 16v4h16v-4" />,
  download: <path d="M12 4v12m0 0 5-5m-5 5-5-5M4 20h16" />,
  sun: <path d="M12 4v2m0 12v2M4 12h2m12 0h2M6.3 6.3l1.4 1.4m8.6 8.6 1.4 1.4M6.3 17.7l1.4-1.4m8.6-8.6 1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />,
  phone: <path d="M6 3h5l1 5-3 2c1 2.5 3.5 5 6 6l2-3 5 1v5c0 1-1 2-2 2C11 21 3 13 3 5c0-1 1-2 2-2Z" />,
  users: <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 3-5 6-5s6 2 6 5m-2 0c0-3 2.5-5 6-5s6 2 6 5" />,
};

export default function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
