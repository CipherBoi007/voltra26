/** Small hand-drawn style doodles (lightning, ECG, spark) used as decoration. */
export function Bolt({ size = 40, style, className = "" }) {
  return (
    <svg className={`doodle ${className}`} style={style} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M22 3 8 23h11l-3 14 16-22H20l2-12Z" fill="#fde3e1" stroke="#222" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
export function Pulse({ width = 140, style, className = "" }) {
  return (
    <svg className={`doodle ${className}`} style={style} width={width} height={width * 0.3} viewBox="0 0 140 42" fill="none" aria-hidden="true">
      <path d="M2 24h38l7-14 9 28 9-34 8 20h65" stroke="#ef4136" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
export function Spark({ size = 26, style, className = "" }) {
  return (
    <svg className={`doodle ${className}`} style={style} width={size} height={size} viewBox="0 0 26 26" fill="none" aria-hidden="true">
      <path d="M13 2v7M13 17v7M2 13h7M17 13h7" stroke="#222" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
