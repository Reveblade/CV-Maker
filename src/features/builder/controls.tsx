import { CaretDown, CaretLeft, CaretRight } from '@phosphor-icons/react'
import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react'
import type { Locale } from '@/types/cv'

function useDismiss(open: boolean, onClose: () => void, ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return
    const onPointer = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) onClose()
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, ref])
}

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  columns,
}: {
  value: T
  onChange: (value: T) => void
  options: Array<{ value: T; label: string; muted?: boolean }>
  columns?: number
}) {
  return (
    <div
      role="tablist"
      className="grid w-full min-w-0 gap-0.5 rounded border border-line bg-surface p-0.5"
      style={{ gridTemplateColumns: `repeat(${columns ?? options.length}, minmax(0, 1fr))` }}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={`flex h-8 min-w-0 items-center justify-center truncate rounded px-1.5 text-[11px] font-medium tracking-wide transition ${
              active ? 'bg-ink text-paper' : option.muted ? 'text-muted/60 hover:text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export function SelectMenu({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string
  onChange: (value: string) => void
  options: Array<{ value: string; label: string }>
  placeholder: string
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const selected = options.find((option) => option.value === value)
  useDismiss(open, () => setOpen(false), rootRef)

  return (
    <div ref={rootRef} className="relative min-w-0">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded border border-line bg-surface px-2.5 text-left text-[13px] text-ink outline-none focus:border-ink"
      >
        <span className={`min-w-0 truncate ${selected ? '' : 'text-muted/50'}`}>{selected?.label ?? placeholder}</span>
        <CaretDown size={12} className={`shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          className="absolute top-[calc(100%+4px)] right-0 left-0 z-30 max-h-52 overflow-auto rounded border border-line bg-surface py-1 shadow-[0_12px_32px_rgba(24,24,27,0.12)]"
        >
          {options.map((option) => {
            const active = option.value === value
            return (
              <li key={option.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                  className={`flex h-8 w-full items-center px-2.5 text-left text-[13px] ${
                    active ? 'bg-ink text-paper' : 'text-ink hover:bg-paper'
                  }`}
                >
                  {option.label}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

function monthNames(locale: Locale) {
  return Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', { month: 'short' }).format(new Date(2020, index, 1)),
  )
}

function parseMonth(value: string) {
  const match = /^(\d{4})-(\d{2})$/.exec(value)
  if (!match) return null
  return { year: Number(match[1]), month: Number(match[2]) }
}

export function MonthPicker({
  value,
  onChange,
  locale,
  placeholder,
  disabled,
}: {
  value: string
  onChange: (value: string) => void
  locale: Locale
  placeholder: string
  disabled?: boolean
}) {
  const parsed = parseMonth(value)
  const [open, setOpen] = useState(false)
  const [year, setYear] = useState(() => parsed?.year ?? new Date().getFullYear())
  const rootRef = useRef<HTMLDivElement>(null)
  const names = monthNames(locale)
  useDismiss(open, () => setOpen(false), rootRef)

  useEffect(() => {
    const next = parseMonth(value)
    if (next) setYear(next.year)
  }, [value])

  const label = parsed ? `${names[parsed.month - 1]} ${parsed.year}` : placeholder

  return (
    <div ref={rootRef} className="relative min-w-0">
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className="flex h-9 w-full min-w-0 items-center justify-between gap-2 rounded border border-line bg-surface px-2.5 text-left text-[13px] text-ink outline-none focus:border-ink disabled:opacity-40"
      >
        <span className={`min-w-0 truncate ${parsed ? '' : 'text-muted/50'}`}>{label}</span>
        <CaretDown size={12} className={`shrink-0 text-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && !disabled ? (
        <div className="absolute top-[calc(100%+4px)] right-0 left-0 z-30 rounded border border-line bg-surface p-2 shadow-[0_12px_32px_rgba(24,24,27,0.12)]">
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded text-muted hover:bg-paper hover:text-ink"
              onClick={() => setYear((prev) => prev - 1)}
              aria-label={String(year - 1)}
            >
              <CaretLeft size={14} />
            </button>
            <span className="font-mono text-[12px] text-ink">{year}</span>
            <button
              type="button"
              className="flex h-7 w-7 items-center justify-center rounded text-muted hover:bg-paper hover:text-ink"
              onClick={() => setYear((prev) => prev + 1)}
              aria-label={String(year + 1)}
            >
              <CaretRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {names.map((name, index) => {
              const month = index + 1
              const next = `${year}-${String(month).padStart(2, '0')}`
              const active = value === next
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    onChange(next)
                    setOpen(false)
                  }}
                  className={`h-8 rounded text-[12px] ${active ? 'bg-ink text-paper' : 'text-ink hover:bg-paper'}`}
                >
                  {name}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export function Overlay({
  children,
  onClose,
}: {
  children: ReactNode
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4" onClick={onClose}>
      <div
        className="flex h-full max-h-[860px] w-full max-w-3xl flex-col overflow-hidden rounded border border-line bg-paper shadow-[0_24px_64px_rgba(24,24,27,0.2)]"
        onClick={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}
