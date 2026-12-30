interface BrandMarkProps {
  compact?: boolean
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2">
      <img src="/kubo.svg" alt="" width={compact ? 32 : 40} height={compact ? 32 : 40} />
      <span className={`font-display leading-none font-extrabold tracking-[-0.065em] ${compact ? 'text-[22px]' : 'text-[28px]'}`}>
        kubo<span className="text-accent">.</span>
      </span>
    </span>
  )
}
