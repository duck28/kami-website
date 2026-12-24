export function KamiMark({ size = 24 }: { size?: number }) {
  return (
    <img
      src="/kami-icon.png"
      alt=""
      width={size}
      height={size}
      className="kami-mark"
    />
  );
}
