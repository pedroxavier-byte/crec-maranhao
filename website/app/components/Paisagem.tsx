// Ilustração vetorial do território: escola do campo, babaçuais, roça, rio e sol,
// desenhada nas cores da identidade CREDOC.

function Babacu({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  const folhas = [-150, -125, -100, -78, -55, -32, -10];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-4 0 C-6 -60 -2 -120 4 -170 L10 -170 C6 -120 6 -60 6 0 Z" fill="#87451d" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M-3 ${-12 - i * 18} l9 -4`} stroke="#6b3615" strokeWidth="2" />
      ))}
      <g transform="translate(7 -170)">
        {folhas.map((a, i) => (
          <g key={i} transform={`rotate(${a})`}>
            <path d="M0 0 C30 -14 62 -10 92 10 C62 2 30 4 0 0 Z" fill={i % 2 ? '#1d974e' : '#0b6b30'} />
            {[14, 28, 42, 56, 70].map(p => (
              <path key={p} d={`M${p} ${-p * 0.06} l8 ${10 + p * 0.08}`} stroke={i % 2 ? '#0b6b30' : '#1d974e'} strokeWidth="2.2" strokeLinecap="round" />
            ))}
          </g>
        ))}
        <ellipse cx="2" cy="14" rx="11" ry="20" fill="#87451d" />
        {[0, 1, 2, 3].map(r => [0, 1, 2].map(c => (
          <circle key={`${r}${c}`} cx={-6 + c * 7} cy={2 + r * 8} r="3.6" fill="#a0592a" stroke="#6b3615" strokeWidth="0.8" />
        )))}
      </g>
    </g>
  );
}

function Girassol({ x, y, r = 14 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 ${r * 0.6} C2 ${r * 2} -2 ${r * 3} 0 ${r * 4.2}`} stroke="#0b6b30" strokeWidth="3" fill="none" />
      <path d={`M0 ${r * 2.4} q${r} ${-r * 0.4} ${r * 1.4} ${r * 0.3} q${-r} ${r * 0.2} ${-r * 1.4} ${-r * 0.3}`} fill="#1d974e" />
      {[...Array(14)].map((_, i) => (
        <ellipse key={i} cx="0" cy={-r * 0.95} rx={r * 0.32} ry={r * 0.62} fill={i % 2 ? '#fdab01' : '#fecd28'} transform={`rotate(${i * (360 / 14)})`} />
      ))}
      <circle r={r * 0.55} fill="#6b3615" />
      <circle r={r * 0.32} fill="#87451d" />
    </g>
  );
}

const FOCO = { esquerda: 'xMinYMax slice', centro: 'xMidYMid slice', direita: 'xMaxYMax slice' } as const;

export default function Paisagem({ className, recorte = false, foco = 'centro' }: { className?: string; recorte?: boolean; foco?: keyof typeof FOCO }) {
  return (
    <svg className={className} viewBox="0 0 800 500" preserveAspectRatio={recorte ? FOCO[foco] : 'xMidYMid meet'} role="img" aria-label="Ilustração de uma escola do campo entre babaçuais, roça e rio, sob o sol">
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfe3f3" />
          <stop offset="0.62" stopColor="#eef6ec" />
          <stop offset="1" stopColor="#faf7ee" />
        </linearGradient>
        <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fecd28" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fecd28" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4fb0e0" />
          <stop offset="1" stopColor="#0079be" />
        </linearGradient>
        <linearGradient id="roca" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8cc63f" />
          <stop offset="1" stopColor="#1d974e" />
        </linearGradient>
      </defs>

      <rect width="800" height="500" fill="url(#ceu)" />
      {/* sol */}
      <circle cx="610" cy="120" r="130" fill="url(#halo)" />
      <circle cx="610" cy="120" r="62" fill="#fecd28" />
      <circle cx="610" cy="120" r="62" fill="none" stroke="#fdab01" strokeWidth="5" strokeDasharray="4 10" />
      {/* nuvens */}
      <g fill="#fff" opacity="0.92">
        <path d="M90 92 q14 -26 42 -14 q18 -22 44 -4 q26 -4 26 18 z" />
        <path d="M330 62 q10 -18 30 -10 q14 -16 32 -2 q18 -2 18 12 z" />
      </g>
      {/* pássaros */}
      <g stroke="#044a1e" strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path d="M455 70 q7 -7 14 0 q7 -7 14 0" />
        <path d="M492 92 q5 -5 10 0 q5 -5 10 0" />
      </g>
      {/* morros */}
      <path d="M0 250 C90 180 170 196 250 220 C330 160 430 150 520 210 C600 180 700 170 800 214 L800 330 L0 330 Z" fill="#5aa85f" opacity="0.55" />
      <path d="M0 280 C120 228 220 250 320 262 C420 230 520 236 610 260 C690 240 760 244 800 256 L800 360 L0 360 Z" fill="#1d974e" opacity="0.85" />
      {/* campo de base */}
      <path d="M0 300 C200 284 420 292 800 300 L800 500 L0 500 Z" fill="#9cc86a" />

      {/* rio */}
      <path d="M800 318 C700 322 610 330 560 352 C500 380 560 420 520 452 C496 472 470 488 430 500 L800 500 Z" fill="url(#rio)" />
      <g stroke="#cfeaf7" strokeWidth="3" strokeLinecap="round" opacity="0.8">
        <path d="M640 350 h40" /><path d="M700 380 h52" /><path d="M590 420 h36" /><path d="M660 450 h60" />
      </g>
      {/* canoa */}
      <g transform="translate(655 404)">
        <path d="M-34 0 Q0 16 34 0 Z" fill="#87451d" />
        <circle cx="4" cy="-14" r="5" fill="#6b3615" />
        <path d="M0 -9 L8 -9 L6 0 L-1 0 Z" fill="#d02318" />
        <path d="M-6 -20 Q4 -28 14 -20 Z" fill="#fecd28" />
        <path d="M12 -12 L28 10" stroke="#6b3615" strokeWidth="2.4" />
      </g>
      {/* casinhas do outro lado do rio */}
      <g transform="translate(700 300)">
        <rect x="0" y="0" width="34" height="20" fill="#faf7ee" /><path d="M-4 1 L17 -13 L38 1 Z" fill="#d02318" /><rect x="13" y="8" width="8" height="12" fill="#87451d" />
        <rect x="50" y="6" width="26" height="15" fill="#faf7ee" /><path d="M47 7 L63 -4 L79 7 Z" fill="#b3541e" />
      </g>

      {/* roça em linhas */}
      <path d="M0 330 L330 318 L250 500 L0 500 Z" fill="url(#roca)" />
      <g stroke="#0b6b30" strokeWidth="5" strokeLinecap="round" opacity="0.55">
        {[...Array(9)].map((_, i) => (
          <path key={i} d={`M${12 + i * 36} 330 L${-80 + i * 44} 500`} />
        ))}
      </g>
      <g fill="#0b6b30">
        {[...Array(9)].map((_, i) => [...Array(6)].map((__, j) => {
          const t = j / 6;
          const x = (12 + i * 36) * (1 - t) + (-80 + i * 44) * t;
          const y = 336 + t * 160;
          const s = 0.6 + t * 1.2;
          return <path key={`${i}-${j}`} d={`M${x} ${y} q${-6 * s} ${-8 * s} ${-2 * s} ${-14 * s} q${4 * s} ${6 * s} ${2 * s} ${14 * s} q${4 * s} ${-10 * s} ${10 * s} ${-12 * s} q${-2 * s} ${8 * s} ${-10 * s} ${12 * s} z`} />;
        }))}
      </g>

      {/* caminho de terra */}
      <path d="M300 500 C330 450 360 420 380 392 C396 370 400 352 398 336 L410 336 C416 356 416 376 404 400 C386 432 372 466 372 500 Z" fill="#e9d6a6" />

      {/* babaçuais ao fundo */}
      <Babacu x={150} y={300} s={0.72} />
      <Babacu x={530} y={322} s={0.95} flip />
      <Babacu x={585} y={310} s={0.62} />

      {/* escola */}
      <g transform="translate(318 238)">
        <rect x="-8" y="96" width="196" height="6" fill="#0b6b30" opacity="0.25" />
        <rect x="0" y="30" width="180" height="68" fill="#ffffff" />
        <rect x="0" y="84" width="180" height="14" fill="#1d974e" />
        <path d="M-12 34 L90 -6 L192 34 Z" fill="#d02318" />
        <path d="M-12 34 L192 34 L186 40 L-6 40 Z" fill="#a81c13" />
        <rect x="58" y="8" width="64" height="18" rx="3" fill="#044a1e" />
        <text x="90" y="21.5" textAnchor="middle" fontFamily="Montserrat, Arial Black, sans-serif" fontWeight="900" fontSize="11" fill="#fecd28" letterSpacing="1">ESCOLA</text>
        <rect x="78" y="52" width="24" height="46" fill="#0079be" />
        <circle cx="97" cy="76" r="1.8" fill="#fecd28" />
        {[16, 46, 124, 154].map(x => (
          <g key={x}>
            <rect x={x - 12} y="48" width="24" height="22" fill="#cfeaf7" stroke="#044a1e" strokeWidth="2" />
            <path d={`M${x} 48 v22 M${x - 12} 59 h24`} stroke="#044a1e" strokeWidth="1.5" />
          </g>
        ))}
        {/* mastro */}
        <path d="M206 98 V10" stroke="#4d5b52" strokeWidth="3" />
        <path d="M207 12 h30 l-8 9 l8 9 h-30 z" fill="#1d974e" />
        <circle cx="219" cy="21" r="5" fill="#fecd28" />
      </g>
      {/* cerca */}
      <g stroke="#87451d" strokeWidth="3">
        <path d="M250 352 H318 M250 362 H318 M500 352 H560 M500 362 H560" />
        {[252, 270, 288, 306, 502, 520, 538, 556].map(x => <path key={x} d={`M${x} 344 V370`} />)}
      </g>

      {/* babaçu de frente */}
      <Babacu x={60} y={470} s={1.25} />

      {/* girassóis */}
      <Girassol x={180} y={420} r={15} />
      <Girassol x={214} y={440} r={12} />
      <Girassol x={150} y={452} r={11} />

      {/* faixas da logo no chão */}
      <path d="M0 492 C200 470 420 474 800 488 L800 500 L0 500 Z" fill="#d02318" />
      <path d="M0 484 C220 460 430 466 800 478 L800 490 C420 476 210 474 0 494 Z" fill="#044a1e" />
    </svg>
  );
}
