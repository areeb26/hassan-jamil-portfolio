interface TechTileProps {
  label: string
}

export default function TechTile({ label }: TechTileProps) {
  return (
    <div
      className="flex h-[270px] w-[420px] shrink-0 flex-col justify-end rounded-2xl border border-[var(--color-border-on-dark)] bg-[var(--color-paper)] p-8"
      aria-hidden
    >
      <span className="text-[length:var(--text-xl)] font-black uppercase tracking-tight text-[var(--color-muted)]">
        {label}
      </span>
    </div>
  )
}
