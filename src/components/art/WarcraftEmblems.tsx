import type { ReactNode, SVGProps } from 'react';

export interface EmblemProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

function EmblemSvg({ size = 24, className, children, ...props }: EmblemProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  );
}

function ShieldBase({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#8a7a62" />
        <stop offset="45%" stopColor="#5c4f3a" />
        <stop offset="100%" stopColor="#2e2618" />
      </linearGradient>
      <linearGradient id={`${id}-face`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#6b7a4f" />
        <stop offset="100%" stopColor="#3d4a2c" />
      </linearGradient>
    </defs>
  );
}

export function OrcEmblem({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <ShieldBase id="orc" />
      <path
        d="M24 3 L41 9 L39 36 Q24 44 9 36 L7 9 Z"
        fill="url(#orc-metal)"
        stroke="#1a1408"
        strokeWidth="1.2"
      />
      <path d="M24 8 L35 12 L33 33 Q24 39 15 33 L13 12 Z" fill="#4a5c38" stroke="#2a3318" strokeWidth="0.8" />
      <ellipse cx="24" cy="22" rx="9" ry="10" fill="url(#orc-face)" />
      <path d="M15 20 Q24 14 33 20" fill="none" stroke="#2a3318" strokeWidth="1.5" />
      <ellipse cx="19" cy="21" rx="2.2" ry="2.8" fill="#1a1408" />
      <ellipse cx="29" cy="21" rx="2.2" ry="2.8" fill="#1a1408" />
      <ellipse cx="19.5" cy="20.5" rx="0.8" ry="1" fill="#c45a2a" />
      <ellipse cx="29.5" cy="20.5" rx="0.8" ry="1" fill="#c45a2a" />
      <path d="M17 28 L20 32 L24 29 L28 32 L31 28" fill="#d4c4a0" stroke="#8a7a62" strokeWidth="0.6" />
      <path d="M20 29 L18 34 M28 29 L30 34" stroke="#e8dcc8" strokeWidth="1.8" strokeLinecap="round" />
    </EmblemSvg>
  );
}

export function ElfEmblem({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="elf-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b8a878" />
          <stop offset="100%" stopColor="#5a4e38" />
        </linearGradient>
        <linearGradient id="elf-glow" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#7ab8a0" />
          <stop offset="100%" stopColor="#3d6b58" />
        </linearGradient>
      </defs>
      <path d="M24 2 L42 10 L38 38 Q24 46 10 38 L6 10 Z" fill="url(#elf-metal)" stroke="#2a2418" strokeWidth="1.2" />
      <path d="M24 7 L36 13 L33 34 Q24 40 15 34 L12 13 Z" fill="url(#elf-glow)" stroke="#2d5248" strokeWidth="0.8" />
      <path d="M14 14 L17 8 L20 14 M28 14 L31 8 L34 14" fill="#4a7a68" stroke="#2d5248" strokeWidth="0.6" />
      <ellipse cx="24" cy="23" rx="7" ry="8" fill="#5a9080" />
      <ellipse cx="20" cy="22" rx="1.5" ry="2" fill="#1a2820" />
      <ellipse cx="28" cy="22" rx="1.5" ry="2" fill="#1a2820" />
      <path d="M22 27 Q24 29 26 27" fill="none" stroke="#2d5248" strokeWidth="0.8" />
      <circle cx="24" cy="16" r="2" fill="#c8e8d8" opacity="0.7" />
    </EmblemSvg>
  );
}

export function HumanEmblem({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="human-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a89a78" />
          <stop offset="100%" stopColor="#4a4030" />
        </linearGradient>
      </defs>
      <path d="M24 4 L40 8 L40 34 L24 42 L8 34 L8 8 Z" fill="url(#human-metal)" stroke="#2a2418" strokeWidth="1.2" />
      <path d="M24 9 L35 12 L35 31 L24 36 L13 31 L13 12 Z" fill="#3a4a68" stroke="#2a3048" strokeWidth="0.8" />
      <path d="M24 14 L28 24 L24 30 L20 24 Z" fill="#c8b888" stroke="#8a7a58" strokeWidth="0.6" />
      <rect x="22" y="18" width="4" height="8" fill="#8a7a58" />
      <path d="M18 20 H30 M20 16 H28" stroke="#d4c8a0" strokeWidth="1" />
    </EmblemSvg>
  );
}

export function UndeadEmblem({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="undead-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6a5a78" />
          <stop offset="100%" stopColor="#2a2038" />
        </linearGradient>
      </defs>
      <path d="M24 3 L41 9 L39 37 Q24 45 9 37 L7 9 Z" fill="url(#undead-metal)" stroke="#1a1020" strokeWidth="1.2" />
      <ellipse cx="24" cy="22" rx="10" ry="11" fill="#3a3048" stroke="#2a2038" strokeWidth="0.8" />
      <ellipse cx="19" cy="20" rx="3" ry="3.5" fill="#0a0810" />
      <ellipse cx="29" cy="20" rx="3" ry="3.5" fill="#0a0810" />
      <ellipse cx="19" cy="19" rx="1" ry="1.2" fill="#88a0c0" />
      <ellipse cx="29" cy="19" rx="1" ry="1.2" fill="#88a0c0" />
      <path d="M18 28 Q24 32 30 28" fill="none" stroke="#1a1020" strokeWidth="1.2" />
      <path d="M20 26 L22 30 M28 26 L26 30" stroke="#c8b8d0" strokeWidth="0.8" />
      <path d="M14 12 Q24 8 34 12" fill="none" stroke="#5a4868" strokeWidth="1" />
    </EmblemSvg>
  );
}

export function PandarenEmblem({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="panda-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a89070" />
          <stop offset="100%" stopColor="#4a3828" />
        </linearGradient>
      </defs>
      <path d="M24 3 L41 9 L39 36 Q24 44 9 36 L7 9 Z" fill="url(#panda-metal)" stroke="#2a2018" strokeWidth="1.2" />
      <circle cx="24" cy="22" r="11" fill="#e8e0d0" stroke="#2a2018" strokeWidth="0.8" />
      <ellipse cx="17" cy="20" rx="4" ry="5" fill="#2a2018" />
      <ellipse cx="31" cy="20" rx="4" ry="5" fill="#2a2018" />
      <ellipse cx="24" cy="26" rx="3" ry="2" fill="#2a2018" />
      <ellipse cx="20" cy="21" rx="1.2" ry="1.5" fill="#e8e0d0" />
      <ellipse cx="28" cy="21" rx="1.2" ry="1.5" fill="#e8e0d0" />
      <path d="M10 14 Q8 10 12 8 M38 14 Q40 10 36 8" fill="none" stroke="#5a4838" strokeWidth="1.2" />
    </EmblemSvg>
  );
}

export function InterraceEmblem({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="inter-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9098a8" />
          <stop offset="100%" stopColor="#3a4050" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="18" fill="url(#inter-metal)" stroke="#2a3040" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="13" fill="none" stroke="#c8d0e0" strokeWidth="0.8" opacity="0.5" />
      <ellipse cx="24" cy="24" rx="13" ry="6" fill="none" stroke="#c8d0e0" strokeWidth="0.8" opacity="0.4" />
      <path d="M24 11 V37 M11 24 H37" stroke="#c8d0e0" strokeWidth="0.6" opacity="0.35" />
      <circle cx="24" cy="24" r="3" fill="#d4a017" stroke="#8a6810" strokeWidth="0.6" />
    </EmblemSvg>
  );
}

export function RankingsCrest({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="rank-crest" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d4a017" />
          <stop offset="100%" stopColor="#6a5010" />
        </linearGradient>
      </defs>
      <path d="M24 4 L38 10 V22 L24 42 L10 22 V10 Z" fill="url(#rank-crest)" stroke="#3a2810" strokeWidth="1" />
      <path d="M16 18 L24 10 L32 18 L28 28 H20 Z" fill="#8a6810" stroke="#5a4010" strokeWidth="0.6" />
      <path d="M14 22 H34 M18 26 H30" stroke="#e8c868" strokeWidth="1.2" strokeLinecap="round" />
    </EmblemSvg>
  );
}

export function TournamentsCrest({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="tourney-crest" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d4a017" />
          <stop offset="100%" stopColor="#8a6010" />
        </linearGradient>
      </defs>
      <path d="M14 8 H34 V14 H30 V28 Q24 34 18 28 V14 H14 Z" fill="url(#tourney-crest)" stroke="#3a2810" strokeWidth="1" />
      <path d="M10 10 H14 M34 10 H38" stroke="#8a7a58" strokeWidth="2" strokeLinecap="round" />
      <rect x="22" y="32" width="4" height="8" fill="#5a4a30" />
      <rect x="18" y="38" width="12" height="3" rx="1" fill="#4a3a28" />
      <path d="M24 14 V22" stroke="#f0d878" strokeWidth="1" />
    </EmblemSvg>
  );
}

export function InfluencersCrest({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="influ-crest" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a89070" />
          <stop offset="100%" stopColor="#5a4838" />
        </linearGradient>
      </defs>
      <path d="M8 12 H40 V36 H8 Z" fill="url(#influ-crest)" stroke="#3a2818" strokeWidth="1" />
      <path d="M8 12 L24 6 L40 12" fill="#6a5848" stroke="#3a2818" strokeWidth="0.8" />
      <path d="M24 16 L27 24 L24 28 L21 24 Z" fill="#d4a017" stroke="#8a6810" strokeWidth="0.5" />
      <circle cx="24" cy="32" r="3" fill="#c8b888" />
    </EmblemSvg>
  );
}

export function LeaguesCrest({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="league-crest" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8a78a8" />
          <stop offset="100%" stopColor="#4a3858" />
        </linearGradient>
      </defs>
      <path d="M24 4 L40 12 V28 Q24 44 8 28 V12 Z" fill="url(#league-crest)" stroke="#2a2030" strokeWidth="1" />
      <path d="M12 20 Q24 14 36 20 Q24 38 12 20" fill="none" stroke="#c8b8d8" strokeWidth="1.2" />
      <circle cx="24" cy="22" r="4" fill="#d4a017" stroke="#8a6810" strokeWidth="0.6" />
    </EmblemSvg>
  );
}

export function AdminCrest({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="admin-crest" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8a9098" />
          <stop offset="100%" stopColor="#3a4048" />
        </linearGradient>
      </defs>
      <rect x="10" y="8" width="28" height="32" rx="2" fill="url(#admin-crest)" stroke="#2a3038" strokeWidth="1" />
      <circle cx="24" cy="18" r="5" fill="none" stroke="#c8d0d8" strokeWidth="1.5" />
      <rect x="20" y="22" width="8" height="10" rx="1" fill="#5a6068" />
      <path d="M22 26 H26 M22 29 H26" stroke="#c8d0d8" strokeWidth="0.8" />
    </EmblemSvg>
  );
}

export function TierMedalIcon({ size, className, ...props }: EmblemProps) {
  return (
    <EmblemSvg size={size} className={className} {...props}>
      <defs>
        <linearGradient id="tier-medal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e8c868" />
          <stop offset="100%" stopColor="#8a6810" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="16" fill="url(#tier-medal)" stroke="#5a4010" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="12" fill="none" stroke="#f0e0a0" strokeWidth="0.8" opacity="0.6" />
      <path d="M24 14 L27 22 L24 20 L21 22 Z" fill="#5a4010" />
      <path d="M16 36 L20 28 M32 36 L28 28" stroke="#8a7a58" strokeWidth="1.5" strokeLinecap="round" />
    </EmblemSvg>
  );
}

type MedalVariant = 'gold' | 'silver' | 'bronze';

export function PositionMedal({
  variant,
  position,
  size = 40,
  className,
}: {
  variant: MedalVariant;
  position?: number;
  size?: number;
  className?: string;
}) {
  const fills = {
    gold: { outer: '#d4a017', inner: '#f0d060', rim: '#8a6010', text: '#2a2010' },
    silver: { outer: '#a8a8b0', inner: '#e0e0e8', rim: '#606068', text: '#2a2a30' },
    bronze: { outer: '#a06030', inner: '#c88850', rim: '#5a3018', text: '#2a1808' },
  }[variant];

  return (
    <svg viewBox="0 0 48 56" width={size} height={size * (56 / 48)} className={className} aria-hidden>
      <path d="M14 4 H34 L32 14 L16 14 Z" fill={fills.rim} />
      <path d="M16 6 H32 L30 12 H18 Z" fill={fills.outer} />
      <circle cx="24" cy="30" r="17" fill={fills.outer} stroke={fills.rim} strokeWidth="1.5" />
      <circle cx="24" cy="30" r="13" fill={fills.inner} stroke={fills.rim} strokeWidth="0.8" opacity="0.9" />
      <circle cx="24" cy="30" r="9" fill="none" stroke={fills.rim} strokeWidth="0.6" opacity="0.5" />
      {variant === 'gold' ? (
        <path
          d="M24 22 L26 28 L24 26 L22 28 Z M20 30 H28 M22 34 H26"
          fill={fills.rim}
          stroke={fills.rim}
          strokeWidth="0.5"
        />
      ) : (
        <text
          x="24"
          y="34"
          textAnchor="middle"
          fill={fills.text}
          fontSize="14"
          fontWeight="bold"
          fontFamily="Cinzel, Georgia, serif"
        >
          {position}
        </text>
      )}
    </svg>
  );
}

const raceEmblems: Record<string, typeof OrcEmblem> = {
  orcs: OrcEmblem,
  elves: ElfEmblem,
  humans: HumanEmblem,
  undead: UndeadEmblem,
  pandarians: PandarenEmblem,
  interrazas: InterraceEmblem,
};

export function RaceEmblem({ race, size = 24, className }: { race: string; size?: number; className?: string }) {
  const Emblem = raceEmblems[race] ?? OrcEmblem;
  return <Emblem size={size} className={className} />;
}
