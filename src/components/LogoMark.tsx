interface LogoMarkProps { size?: number }

export default function LogoMark({ size = 38 }: LogoMarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <polygon points="10,6 19,13 15,23 6,18"   fill="#1E5A9C"  opacity="0.9" />
      <polygon points="19,13 24,8 22,20 15,23"  fill="#2570BE"  opacity="0.85" />
      <polygon points="22,14 32,8 29,21 20,22"  fill="#1A9080"  opacity="0.9" />
      <polygon points="20,22 29,21 27,32 17,29" fill="#2BB5A4"  opacity="0.85" />
      <polygon points="11,22 20,22 17,32 8,28"  fill="#1670A0"  opacity="0.85" />
    </svg>
  );
}
