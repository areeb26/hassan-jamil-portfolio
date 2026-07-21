interface TechTileProps {
  label: string
  image: string
  logo?: string
}

export default function TechTile({ label, image, logo }: TechTileProps) {
  return (
    <div
      className="relative flex h-[270px] w-[420px] shrink-0 flex-col justify-end overflow-hidden rounded-2xl border border-[var(--color-border-on-dark)] bg-[var(--color-paper)] p-8"
      aria-hidden
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-paper)] via-[var(--color-paper)]/55 to-[var(--color-paper)]/15" />
      {logo ? (
        <img
          src={logo}
          alt=""
          className="absolute left-1/2 top-1/2 h-16 w-auto max-w-[55%] -translate-x-1/2 -translate-y-[58%] opacity-90"
          loading="lazy"
          draggable={false}
        />
      ) : null}
      <span className="relative z-10 text-[length:var(--text-xl)] font-black uppercase tracking-tight text-[var(--color-muted)]">
        {label}
      </span>
    </div>
  )
}
