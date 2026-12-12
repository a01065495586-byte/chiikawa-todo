type MoriMood = "idle" | "celebrate" | "empty";

interface MoriCharacterProps {
  mood?: MoriMood;
  size?: number;
  className?: string;
}

/**
 * Soft-outlined original character inspired by Chiikawa-style gentle storytelling.
 */
export function MoriCharacter({
  mood = "idle",
  size = 72,
  className = "",
}: MoriCharacterProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Mori 캐릭터"
      role="img"
    >
      {/* Left & Right round ears */}
      <circle cx="28" cy="26" r="10" className="fill-surface-container-lowest stroke-on-surface" strokeWidth="2.5" />
      <circle cx="68" cy="26" r="10" className="fill-surface-container-lowest stroke-on-surface" strokeWidth="2.5" />
      <circle cx="28" cy="26" r="5" className="fill-secondary-container" />
      <circle cx="68" cy="26" r="5" className="fill-secondary-container" />

      {/* Soft round body/head */}
      <rect
        x="18"
        y="24"
        width="60"
        height="56"
        rx="28"
        className="fill-surface-container-lowest stroke-on-surface"
        strokeWidth="2.5"
      />

      {/* Rosy cheeks */}
      <ellipse cx="30" cy="54" rx="5" ry="3" className="fill-tertiary-container/40" />
      <ellipse cx="66" cy="54" rx="5" ry="3" className="fill-tertiary-container/40" />

      {/* Eyes */}
      {mood === "celebrate" ? (
        <>
          <path d="M33 46c1.5-3 5.5-3 7 0" className="stroke-on-surface" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M56 46c1.5-3 5.5-3 7 0" className="stroke-on-surface" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : mood === "empty" ? (
        <>
          <circle cx="36" cy="46" r="2.2" className="fill-on-surface" />
          <circle cx="60" cy="46" r="2.2" className="fill-on-surface" />
        </>
      ) : (
        <>
          <circle cx="36" cy="45" r="2.6" className="fill-on-surface" />
          <circle cx="60" cy="45" r="2.6" className="fill-on-surface" />
        </>
      )}

      {/* Mouth */}
      {mood === "celebrate" ? (
        <path
          d="M43 54c2.5 3.5 7.5 3.5 10 0"
          className="stroke-on-surface"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M44 54c1.5 1.8 3 1.8 4 0 1 1.8 2.5 1.8 4 0"
          className="stroke-on-surface"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {/* Small leaf sprout on celebrate */}
      {mood === "celebrate" && (
        <path
          d="M48 24c0-6 4-10 9-10-1 5-4 8-9 10Z"
          className="fill-primary stroke-on-surface"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
