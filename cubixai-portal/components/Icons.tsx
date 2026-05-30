type IconProps = { className?: string };

export function LogoMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 2 4 9v14l12 7 12-7V9L16 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 2v28M4 9l12 7 12-7M16 16v14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function Icon({ name, className }: { name: string; className?: string }) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
  };
  switch (name) {
    case "brain":
      return (
        <svg {...common}>
          <path d="M12 5a3 3 0 0 0-3 3v.5A2.5 2.5 0 0 0 6.5 11 2.5 2.5 0 0 0 7 16a3 3 0 0 0 3 3 2 2 0 0 0 2-2V5Z" />
          <path d="M12 5a3 3 0 0 1 3 3v.5A2.5 2.5 0 0 1 17.5 11 2.5 2.5 0 0 1 17 16a3 3 0 0 1-3 3 2 2 0 0 1-2-2V5Z" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 19V5M4 19h16M8 16v-4M12 16V8M16 16v-6" />
        </svg>
      );
    default:
      return null;
  }
}
