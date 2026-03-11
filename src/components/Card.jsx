export default function Card({ children, style = {}, accent }) {
  return (
    <div style={{
      background: "#0d1018",
      border: `1px solid ${accent ? accent + "44" : "#1e2433"}`,
      borderRadius: 14, padding: 24, ...style
    }}>
      {children}
    </div>
  );
}
