import { cn } from "@/lib/cn";

import styles from "./CinemaCamera.module.css";

type CinemaCameraProps = {
  className?: string;
  variant?: string;
};

export function CinemaCamera({ className, variant = "cinema" }: CinemaCameraProps) {
  const id = variant.replace(/[^a-zA-Z0-9]/g, "");

  return (
    <svg
      className={cn(styles.camera, className)}
      viewBox="0 0 560 400"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-body`} x1="235" y1="105" x2="412" y2="258" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4b4641" />
          <stop offset="0.4" stopColor="#2c2825" />
          <stop offset="0.78" stopColor="#1a1715" />
          <stop offset="1" stopColor="#0e0c0b" />
        </linearGradient>
        <linearGradient id={`${id}-panel`} x1="250" y1="128" x2="360" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2f2b27" />
          <stop offset="1" stopColor="#12100f" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="167" y1="288" x2="430" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d6cec4" />
          <stop offset="0.45" stopColor="#857a6e" />
          <stop offset="1" stopColor="#4c443d" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x1="60" y1="130" x2="160" y2="235" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5f5850" />
          <stop offset="0.55" stopColor="#211e1b" />
          <stop offset="1" stopColor="#0b0a09" />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx="0" cy="0" r="1" gradientTransform="translate(64 158) rotate(72) scale(55 32)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#dfe7e7" />
          <stop offset="0.22" stopColor="#84959b" />
          <stop offset="0.52" stopColor="#2d3c42" />
          <stop offset="0.78" stopColor="#0b1114" />
          <stop offset="1" stopColor="#050606" />
        </radialGradient>
        <linearGradient id={`${id}-screen`} x1="350" y1="58" x2="476" y2="136" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1f2a2b" />
          <stop offset="0.55" stopColor="#0c1112" />
          <stop offset="1" stopColor="#050707" />
        </linearGradient>
        <radialGradient id={`${id}-red`} cx="0" cy="0" r="1" gradientTransform="translate(415 145) scale(9)" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff8a7a" />
          <stop offset="1" stopColor="#6e1c17" />
        </radialGradient>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="22" stdDeviation="18" floodColor="#171412" floodOpacity="0.32" />
        </filter>
      </defs>

      <g opacity="0.9">
        <path d="M238 292 205 386" stroke="#211e1b" strokeWidth="10" strokeLinecap="round" />
        <path d="M333 292 370 386" stroke="#211e1b" strokeWidth="10" strokeLinecap="round" />
        <path d="M287 296v88" stroke="#2a2623" strokeWidth="7" strokeLinecap="round" />
        <path d="M185 386h54M351 386h54M269 386h36" stroke="#171412" strokeWidth="6" strokeLinecap="round" />
      </g>

      <g filter={`url(#${id}-shadow)`}>
        <rect x="160" y="281" width="278" height="13" rx="6.5" fill={`url(#${id}-metal)`} />
        <rect x="188" y="270" width="230" height="12" rx="6" fill="#211e1b" />
        <circle cx="206" cy="294" r="5" fill="#0c0b0a" />
        <circle cx="393" cy="294" r="5" fill="#0c0b0a" />

        <rect x="246" y="77" width="164" height="20" rx="10" fill={`url(#${id}-body)`} />
        <rect x="266" y="93" width="15" height="20" fill="#211e1b" />
        <rect x="379" y="93" width="15" height="20" fill="#211e1b" />

        <rect x="333" y="49" width="154" height="101" rx="11" fill={`url(#${id}-body)`} />
        <rect x="344" y="60" width="132" height="78" rx="6" fill={`url(#${id}-screen)`} />
        <path d="M344 112c25-14 42-7 60-15 27-12 40-4 72-14v55H344v-26Z" fill="#1b2628" opacity="0.65" />
        <path d="M344 119c27-11 45-3 66-10 24-8 38-2 66-7" stroke="#7e8d8d" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="464" cy="68" r="3" fill="#89a09a" opacity="0.65" />
        <path d="M400 150v12h34v-12" stroke="#211e1b" strokeWidth="8" />

        <rect x="195" y="104" width="244" height="150" rx="28" fill={`url(#${id}-body)`} />
        <path d="M219 112c56-12 146-12 198 0" stroke="#8f857a" strokeOpacity="0.33" strokeWidth="1.5" />
        <rect x="224" y="128" width="178" height="91" rx="13" fill={`url(#${id}-panel)`} />
        <path d="M238 145h143M238 158h143M238 171h143M238 184h143" stroke="#7a7065" strokeOpacity="0.12" strokeWidth="1" />
        <rect x="238" y="198" width="68" height="8" rx="4" fill="#6e1c17" opacity="0.65" />
        <rect x="312" y="198" width="35" height="8" rx="4" fill="#a98f78" opacity="0.3" />
        <circle cx="248" cy="151" r="2.2" fill="#a98f78" opacity="0.6" />
        <circle cx="248" cy="164" r="2.2" fill="#a98f78" opacity="0.35" />

        <rect x="408" y="154" width="47" height="101" rx="16" fill={`url(#${id}-body)`} />
        <path d="M418 171h27M418 181h27M418 191h27M418 201h27" stroke="#0b0a09" strokeOpacity="0.6" strokeWidth="2" />
        <circle cx="431" cy="145" r="7" fill={`url(#${id}-red)`} />
        <circle cx="431" cy="145" r="2.5" fill="#ffb4a8" opacity="0.55" />

        <rect x="130" y="135" width="92" height="87" rx="12" fill={`url(#${id}-rim)`} />
        <rect x="145" y="129" width="20" height="99" rx="7" fill="#171513" />
        <path d="M151 139v79M158 139v79M165 139v79" stroke="#6c6258" strokeOpacity="0.35" strokeWidth="1" />
        <rect x="99" y="126" width="45" height="104" rx="10" fill={`url(#${id}-rim)`} />
        <path d="M91 119h27v119H91c-12 0-21-10-21-22v-75c0-12 9-22 21-22Z" fill={`url(#${id}-rim)`} />
        <ellipse cx="77" cy="178.5" rx="32" ry="61" fill="#080909" />
        <ellipse cx="77" cy="178.5" rx="23" ry="51" fill={`url(#${id}-glass)`} />
        <ellipse cx="70" cy="161" rx="10" ry="26" fill="#ffffff" opacity="0.1" transform="rotate(-18 70 161)" />
        <path d="M51 154c4-17 12-27 22-31" stroke="#e7e2da" strokeOpacity="0.38" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="77" cy="178.5" rx="23" ry="51" stroke="#7a7065" strokeOpacity="0.28" strokeWidth="1" />

        <path d="M261 121h91l-9 18h-73l-9-18Z" fill="#171513" opacity="0.8" />
        <rect x="286" y="111" width="54" height="14" rx="7" fill="#191614" />
        <path d="M294 118h38" stroke="#cdbfae" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />

        <rect x="351" y="121" width="58" height="22" rx="7" fill="#191614" />
        <circle cx="363" cy="132" r="3" fill="#7e8d8d" opacity="0.7" />
        <path d="M372 132h25" stroke="#b9aa98" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />

        <text
          x="256"
          y="247"
          fill="#d8cec3"
          fillOpacity="0.48"
          fontFamily="Inter, sans-serif"
          fontSize="8"
          letterSpacing="3.2"
        >
          AM / CINEMA
        </text>
        <text
          x="366"
          y="247"
          fill="#d8cec3"
          fillOpacity="0.26"
          fontFamily="Inter, sans-serif"
          fontSize="7"
          letterSpacing="2"
        >
          24 FPS
        </text>

        <path d="M180 259c34 13 82 20 128 21 44 1 83-3 113-11" stroke="#000000" strokeOpacity="0.35" strokeWidth="2" />
        <path d="M188 116c20-8 48-11 74-11" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
        <path d="M376 166c12 22 16 44 13 68" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="2" />
      </g>
    </svg>
  );
}
