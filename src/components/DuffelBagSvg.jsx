/**
 * Programmatic 90-degree overhead SVG render of an open beige canvas travel duffel bag.
 * Built with layered gradients, procedural fabric weave texture, stitching, zipper teeth,
 * sliders, handles, and ambient occlusion shadows.
 */
export default function DuffelBagSvg() {
  return (
    <svg
      viewBox="0 0 900 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Top-down view of an open beige canvas travel duffel bag"
      className="block h-auto w-full select-none"
    >
      <defs>
        {/* Soft ambient shadow beneath the bag */}
        <filter id="bagShadow" x="-8%" y="-8%" width="116%" height="120%">
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="16"
            floodColor="#111111"
            floodOpacity="0.18"
          />
        </filter>

        {/* Soft inner shadow for the folded flap */}
        <filter id="flapShadow" x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="7"
            floodColor="#000000"
            floodOpacity="0.35"
          />
        </filter>

        {/* Subtle procedural canvas fabric weave */}
        <filter id="canvasTexture" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.75"
            numOctaves="3"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix
            type="saturate"
            values="0"
            in="noise"
            result="monoNoise"
          />
          <feComponentTransfer in="monoNoise" result="softNoise">
            <feFuncA type="linear" slope="0.06" />
          </feComponentTransfer>
          <feBlend in="SourceGraphic" in2="softNoise" mode="multiply" />
        </filter>

        {/* Main beige canvas body gradient */}
        <linearGradient id="canvasBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFE9DE" />
          <stop offset="48%" stopColor="#E3DAC9" />
          <stop offset="100%" stopColor="#CFC3AE" />
        </linearGradient>

        {/* Folded upper flap gradient */}
        <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5F0E6" />
          <stop offset="65%" stopColor="#E6DEC9" />
          <stop offset="100%" stopColor="#D3C8B3" />
        </linearGradient>

        {/* Deep black interior gradient */}
        <radialGradient id="interiorGrad" cx="50%" cy="48%" r="58%">
          <stop offset="0%" stopColor="#222226" />
          <stop offset="65%" stopColor="#101012" />
          <stop offset="100%" stopColor="#050506" />
        </radialGradient>

        {/* Directional studio lighting highlight */}
        <radialGradient id="studioHighlight" cx="28%" cy="22%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.06" />
        </radialGradient>

        {/* Recessed interior rim shadow */}
        <linearGradient id="rimShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.65" />
          <stop offset="22%" stopColor="#000000" stopOpacity="0.15" />
          <stop offset="85%" stopColor="#000000" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.4" />
        </linearGradient>

        {/* Black webbing handle gradient */}
        <linearGradient id="webbingGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2C2C30" />
          <stop offset="50%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#0E0E10" />
        </linearGradient>
      </defs>

      {/* Main Bag Group with Drop Shadow */}
      <g filter="url(#bagShadow)">
        {/* Left Side Handle */}
        <path
          d="M95 235 C52 235, 44 265, 44 285 C44 305, 52 335, 95 335"
          stroke="url(#webbingGrad)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M95 235 C56 235, 48 265, 48 285 C48 305, 56 335, 95 335"
          stroke="#3F3F46"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.5"
        />

        {/* Right Side Handle */}
        <path
          d="M805 235 C848 235, 856 265, 856 285 C856 305, 848 335, 805 335"
          stroke="url(#webbingGrad)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M805 235 C844 235, 852 265, 852 285 C852 305, 844 335, 805 335"
          stroke="#3F3F46"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.5"
        />

        {/* Bottom Carry Handle */}
        <path
          d="M340 482 C340 526, 375 534, 450 534 C525 534, 560 526, 560 482"
          stroke="url(#webbingGrad)"
          strokeWidth="20"
          strokeLinecap="round"
        />
        <path
          d="M344 482 C344 522, 378 529, 450 529 C522 529, 556 522, 556 482"
          stroke="#3F3F46"
          strokeWidth="1.5"
          strokeDasharray="5 4"
          opacity="0.55"
        />

        {/* Main Beige Canvas Body (slightly irregular rounded rectangle) */}
        <path
          d="M148 94 C280 84, 620 84, 752 94 C792 98, 816 128, 818 172 C824 260, 824 315, 818 405 C816 452, 790 484, 748 488 C610 498, 290 498, 152 488 C110 484, 84 452, 82 405 C76 315, 76 260, 82 172 C84 128, 108 98, 148 94 Z"
          fill="url(#canvasBody)"
          filter="url(#canvasTexture)"
        />

        {/* Studio ambient lighting overlay */}
        <path
          d="M148 94 C280 84, 620 84, 752 94 C792 98, 816 128, 818 172 C824 260, 824 315, 818 405 C816 452, 790 484, 748 488 C610 498, 290 498, 152 488 C110 484, 84 452, 82 405 C76 315, 76 260, 82 172 C84 128, 108 98, 148 94 Z"
          fill="url(#studioHighlight)"
          pointerEvents="none"
        />

        {/* Subtle Canvas Perimeter Seam & Stitching */}
        <path
          d="M154 104 C284 94, 616 94, 746 104 C782 108, 804 134, 806 176 C812 260, 812 315, 806 402 C804 444, 780 474, 742 478 C606 488, 294 488, 158 478 C120 474, 96 444, 94 402 C88 315, 88 260, 94 176 C96 134, 118 108, 154 104 Z"
          stroke="#B8AC97"
          strokeWidth="1.5"
          strokeDasharray="6 5"
          opacity="0.7"
        />

        {/* Natural Fabric Folds & Creases */}
        <path
          d="M112 210 Q132 280 116 365"
          stroke="#C2B59F"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M788 215 Q768 285 784 370"
          stroke="#C2B59F"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d="M210 474 Q320 466 410 476"
          stroke="#BEB19B"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />
        <path
          d="M490 476 Q585 466 690 474"
          stroke="#BEB19B"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.4"
        />

        {/* Handle Anchor Tabs */}
        <rect x="86" y="224" width="22" height="22" rx="4" fill="#18181B" />
        <rect x="86" y="324" width="22" height="22" rx="4" fill="#18181B" />
        <rect x="792" y="224" width="22" height="22" rx="4" fill="#18181B" />
        <rect x="792" y="324" width="22" height="22" rx="4" fill="#18181B" />
        <rect x="328" y="468" width="24" height="22" rx="4" fill="#18181B" />
        <rect x="548" y="468" width="24" height="22" rx="4" fill="#18181B" />

        {/* Black Piping & Zipper Track Surrounding the Opening */}
        <rect
          x="156"
          y="162"
          width="588"
          height="294"
          rx="42"
          fill="#141416"
          stroke="#27272A"
          strokeWidth="4"
        />

        {/* Zipper Teeth */}
        <rect
          x="162"
          y="168"
          width="576"
          height="282"
          rx="38"
          stroke="#52525B"
          strokeWidth="3.5"
          strokeDasharray="4 4"
        />

        {/* Deep Black Interior Compartment */}
        <rect
          x="170"
          y="176"
          width="560"
          height="266"
          rx="32"
          fill="url(#interiorGrad)"
        />

        {/* Recessed interior rim shadow */}
        <rect
          x="170"
          y="176"
          width="560"
          height="266"
          rx="32"
          fill="url(#rimShadow)"
          pointerEvents="none"
        />

        {/* Subtle Interior Lining Seam */}
        <rect
          x="184"
          y="190"
          width="532"
          height="238"
          rx="24"
          stroke="#27272A"
          strokeWidth="1"
          strokeDasharray="5 5"
          opacity="0.6"
        />

        {/* Folded Upper Fabric Flap */}
        <g filter="url(#flapShadow)">
          <path
            d="M174 166 C260 156, 640 156, 726 166 C746 168, 756 144, 748 112 C740 84, 712 68, 668 64 C520 54, 380 54, 232 64 C188 68, 160 84, 152 112 C144 144, 154 168, 174 166 Z"
            fill="url(#flapGrad)"
            filter="url(#canvasTexture)"
          />
          {/* Flap Stitching */}
          <path
            d="M182 156 C268 148, 632 148, 718 156"
            stroke="#B8AC97"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            opacity="0.75"
          />
          {/* Flap Fabric Folds */}
          <path
            d="M270 84 Q310 112 295 142"
            stroke="#C7BA9F"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M630 84 Q590 112 605 142"
            stroke="#C7BA9F"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>

        {/* Zipper Sliders */}
        <g transform="translate(154, 172)">
          <rect x="0" y="0" width="16" height="24" rx="4" fill="#27272A" stroke="#09090B" strokeWidth="1.5" />
          <rect x="4" y="18" width="8" height="14" rx="2" fill="#3F3F46" />
        </g>
        <g transform="translate(730, 172)">
          <rect x="0" y="0" width="16" height="24" rx="4" fill="#27272A" stroke="#09090B" strokeWidth="1.5" />
          <rect x="4" y="18" width="8" height="14" rx="2" fill="#3F3F46" />
        </g>
      </g>
    </svg>
  )
}
