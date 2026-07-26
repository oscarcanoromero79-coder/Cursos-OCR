export default function DimLine({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`dim-line text-line ${className}`}>
      <div className="tick" />
      <div className="rule" />
      <span className="font-mono text-[11px] tracking-wide whitespace-nowrap">{label}</span>
      <div className="rule" />
      <div className="tick" />
    </div>
  );
}
