export default function CornerMarks({
  inset = 8,
  size = 14,
  color = "#8FB8D8",
}: {
  inset?: number;
  size?: number;
  color?: string;
}) {
  const arm = (style: React.CSSProperties): React.CSSProperties => ({
    position: "absolute",
    background: color,
    opacity: 0.7,
    ...style,
  });
  return (
    <>
      <div style={arm({ top: inset, left: inset, width: size, height: 1 })} />
      <div style={arm({ top: inset, left: inset, width: 1, height: size })} />
      <div style={arm({ top: inset, right: inset, width: size, height: 1 })} />
      <div style={arm({ top: inset, right: inset, width: 1, height: size })} />
      <div style={arm({ bottom: inset, left: inset, width: size, height: 1 })} />
      <div style={arm({ bottom: inset, left: inset, width: 1, height: size })} />
      <div style={arm({ bottom: inset, right: inset, width: size, height: 1 })} />
      <div style={arm({ bottom: inset, right: inset, width: 1, height: size })} />
    </>
  );
}
