interface ProjectDetailPanelProps {
  label: string
  text: string
  className?: string
}

export default function ProjectDetailPanel({
  label,
  text,
  className = '',
}: ProjectDetailPanelProps) {
  return (
    <div
      className={`flex flex-col justify-end rounded-[40px] border border-[var(--color-border-on-dark)] bg-[var(--color-paper)] p-5 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8 ${className}`}
    >
      <p className="mb-2 text-xs font-medium uppercase tracking-widest text-[var(--color-muted-subtle)]">
        {label}
      </p>
      <p className="text-[length:var(--text-item-body)] font-light leading-relaxed text-[var(--color-muted)]">
        {text}
      </p>
    </div>
  )
}
