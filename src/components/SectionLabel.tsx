interface SectionLabelProps {
  text: string;
  center?: boolean;
  dark?: boolean;
}

export default function SectionLabel({ text, center, dark }: SectionLabelProps) {
  const color = dark ? "#2BB5A4" : "#1A9080";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, justifyContent: center ? "center" : "flex-start" }}>
      <div style={{ width: 26, height: 2, background: color, flexShrink: 0 }} />
      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color, textTransform: "uppercase", fontFamily: "'Roboto', sans-serif" }}>{text}</span>
      {center && <div style={{ width: 26, height: 2, background: color, flexShrink: 0 }} />}
    </div>
  );
}
