export default function SectionLabel({ color = "#00e5a0", children }) {
  return (
    <div style={{
      fontSize: 11, color, letterSpacing: 3, marginBottom: 14,
      fontFamily: "'DM Mono', monospace", fontWeight: 500
    }}>
      {children}
    </div>
  );
}
