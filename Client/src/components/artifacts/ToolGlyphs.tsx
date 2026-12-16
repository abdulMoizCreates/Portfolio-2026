import { Code2 } from "lucide-react";

export function FigmaGlyph() {
  return (
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 38 38" fill="none">
      <path d="M12.5 2h6.5v12h-6.5a6 6 0 1 1 0-12Z" fill="#F24E1E" />
      <path d="M19 2h6.5a6 6 0 1 1 0 12H19V2Z" fill="#FF7262" />
      <path d="M12.5 14H19v12h-6.5a6 6 0 1 1 0-12Z" fill="#A259FF" />
      <path d="M19 14h6.5a6 6 0 1 1 0 12H19V14Z" fill="#1ABCFE" />
      <path d="M12.5 26H19v6a6 6 0 1 1-6.5-6Z" fill="#0ACF83" />
    </svg>
  );
}

export function CodeGlyph() {
  return <Code2 aria-hidden="true" size={34} strokeWidth={1.8} />;
}

export function AeGlyph() {
  return (
    <span className="font-sans text-[1.65rem] font-semibold tracking-[-0.06em]" aria-hidden="true">
      Ae
    </span>
  );
}

export function ReactGlyph({ size = 34 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" fill="none">
      <ellipse cx="24" cy="24" rx="19" ry="7.2" stroke="#61DAFB" strokeWidth="1.6" />
      <ellipse cx="24" cy="24" rx="19" ry="7.2" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(60 24 24)" />
      <ellipse cx="24" cy="24" rx="19" ry="7.2" stroke="#61DAFB" strokeWidth="1.6" transform="rotate(120 24 24)" />
      <circle cx="24" cy="24" r="2.4" fill="#61DAFB" />
    </svg>
  );
}

export function TypeScriptGlyph() {
  return (
    <span className="font-sans text-[1.2rem] font-bold tracking-[-0.08em]" aria-hidden="true">
      TS
    </span>
  );
}

export function PremiereGlyph() {
  return (
    <span className="font-sans text-[1.35rem] font-semibold tracking-[-0.08em]" aria-hidden="true">
      Pr
    </span>
  );
}

export function FigmaColorGlyph() {
  return <FigmaGlyph />;
}

export function RunwayGlyph() {
  return (
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32" fill="none">
      <path
        d="M5 25V8.5c0-1.4 1.1-2.5 2.5-2.5H16c4.7 0 8 2.9 8 7.2 0 3.2-1.8 5.5-4.8 6.5L25 25h-6.2l-4.7-7.2H11V25H5Zm6-12.2h4.4c1.8 0 2.8-.9 2.8-2.4 0-1.5-1-2.4-2.8-2.4H11v4.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function OpenAIGlyph() {
  return (
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32" fill="none">
      <path
        d="M16 4.5a7 7 0 0 1 6.3 3.9 7 7 0 0 1 4.2 9.9 7 7 0 0 1-6.3 7.8 7 7 0 0 1-10.5-1.9 7 7 0 0 1-4.2-9.9A7 7 0 0 1 11.8 6.5 7 7 0 0 1 16 4.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M11.5 12.2 16 9.6l4.5 2.6v5.2L16 20l-4.5-2.6v-5.2Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 9.6v5.2m0 0 4.5 2.6M16 14.8l-4.5 2.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function PikaGlyph() {
  return (
    <span className="font-sans text-[1.05rem] font-semibold tracking-[-0.04em]" aria-hidden="true">
      Pika
    </span>
  );
}
