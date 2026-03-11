export default function ScoreRing({ score, size = 120, label }) {
  const radius = (size - 16) / 2;
  const circ = 2 * Math.PI * radius;
  const dash = (score / 100) * circ;
  const color = score >= 80 ? "#00e5a0" : score >= 60 ? "#f5c542" : "#ff5a5a";
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="#1e2433" strokeWidth={10}/>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={10}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s ease" }}/>
        <text x={size/2} y={size/2+1} textAnchor="middle" dominantBaseline="middle"
          fill={color} fontSize={size*0.22} fontWeight="800" fontFamily="'DM Mono', monospace"
          style={{ transform: `rotate(90deg)`, transformOrigin: `${size/2}px ${size/2}px` }}>
          {score}
        </text>
      </svg>
      <span style={{ fontSize: 11, color: "#8892a4", letterSpacing: 2, textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>{label}</span>
    </div>
  );
}
