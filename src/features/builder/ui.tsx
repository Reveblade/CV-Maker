import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

export function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div className="grid min-w-0 gap-1">
      <span className="text-[11px] font-medium tracking-wide text-muted uppercase">{label}</span>
      {children}
      {hint ? <span className="text-[11px] leading-snug text-muted">{hint}</span> : null}
    </div>
  )
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`h-9 w-full min-w-0 rounded border border-line bg-surface px-2.5 text-[13px] text-ink outline-none placeholder:text-muted/50 focus:border-ink ${props.className ?? ''}`}
    />
  )
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full min-w-0 resize-none rounded border border-line bg-surface px-2.5 py-2 text-[13px] text-ink outline-none placeholder:text-muted/50 focus:border-ink ${props.className ?? ''}`}
    />
  )
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`h-9 w-full min-w-0 rounded border border-line bg-surface px-2.5 text-[13px] text-ink outline-none focus:border-ink ${props.className ?? ''}`}
    />
  )
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'line' }) {
  const look =
    variant === 'primary'
      ? 'bg-ink text-paper hover:bg-ink/90 active:scale-[0.98]'
      : variant === 'line'
        ? 'border border-line bg-surface text-ink hover:border-ink active:scale-[0.98]'
        : 'text-muted hover:text-ink'
  return (
    <button
      type="button"
      {...props}
      className={`inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded px-3 text-[13px] font-medium transition duration-150 disabled:opacity-40 ${look} ${className}`}
    >
      {children}
    </button>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
}) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex items-center gap-2.5 text-left">
      <span className={`relative h-5 w-8 shrink-0 rounded-full transition ${checked ? 'bg-ink' : 'bg-line'}`}>
        <span
          className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white transition ${checked ? 'translate-x-3' : ''}`}
        />
      </span>
      <span className="text-[13px] text-ink">{label}</span>
    </button>
  )
}

export function StepIntro({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="mb-4 shrink-0">
      <h2 className="text-[22px] leading-tight font-medium tracking-tight text-ink">{title}</h2>
      {lead ? <p className="mt-1 text-[13px] text-muted">{lead}</p> : null}
    </header>
  )
}
