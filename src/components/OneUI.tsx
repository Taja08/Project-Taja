import { useEffect, useRef, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react'

type IconName = 'arrow' | 'bell' | 'chevron' | 'close' | 'display' | 'home' | 'moon' | 'more' | 'palette' | 'search' | 'settings' | 'sun' | 'wifi'

const iconPaths: Record<IconName, ReactNode> = {
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  chevron: <path d="m9 18 6-6-6-6" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  display: <><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 22h8m-4-4v4" /></>,
  home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9M9 21v-7h6v7" /></>,
  moon: <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />,
  more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.5-3.3 1.6 1.6 0 0 1 1.2-2.7H18a3 3 0 0 0 3-3c0-5-4-9-9-9Z" /><path d="M7.5 10h.01M10 7h.01M15 7h.01M17.5 10h.01" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1a1.7 1.7 0 1 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 1 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 1 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 1 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 1 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 1 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 1 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 1 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  wifi: <><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" /></>,
}

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[name]}
    </svg>
  )
}

export function CollapsibleHeader({ title, eyebrow, description, children }: { title: string; eyebrow?: string; description?: string; children?: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false)

  useEffect(() => {
    const update = () => setCollapsed(window.scrollY > 96)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={`page-header ${collapsed ? 'is-collapsed' : ''}`}>
      <div className="header-inner">
        <div className="header-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {description && <p className="header-description">{description}</p>}
        </div>
        <div className="header-actions">{children}</div>
      </div>
    </header>
  )
}

export function FocusCard({ title, description, action, children, className = '' }: { title?: string; description?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`focus-card ${className}`}>
      {(title || description || action) && (
        <div className="card-heading">
          <div>
            {title && <h2>{title}</h2>}
            {description && <p>{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function GroupedList({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`grouped-list ${className}`}>{children}</div>
}

export function GroupedListRow({ icon, title, subtitle, trailing, onClick, className = '' }: { icon?: ReactNode; title: string; subtitle?: string; trailing?: ReactNode; onClick?: () => void; className?: string }) {
  const content = (
    <>
      {icon && <span className="row-icon">{icon}</span>}
      <span className="row-copy"><span className="row-title">{title}</span>{subtitle && <span className="row-subtitle">{subtitle}</span>}</span>
      {trailing ?? <Icon name="chevron" size={18} />}
    </>
  )
  return onClick ? <button className={`grouped-row ${className}`} onClick={onClick}>{content}</button> : <div className={`grouped-row ${className}`}>{content}</div>
}

type ButtonVariant = 'primary' | 'tonal' | 'ghost'

export function OneButton({ variant = 'primary', className = '', children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return <button className={`one-button ${variant} ${className}`} {...props}>{children}</button>
}

export function OneSwitch({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return <button type="button" className={`one-switch ${checked ? 'checked' : ''}`} role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}><span /></button>
}

export function OneSlider({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="slider-control">
      <span className="slider-label"><span>{label}</span><output>{value}%</output></span>
      <input aria-label={label} type="range" min="0" max="100" value={value} style={{ '--slider-value': `${value}%` } as CSSProperties} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  )
}

const navItems: { label: string; icon: IconName }[] = [
  { label: 'Showcase', icon: 'home' },
  { label: 'Components', icon: 'display' },
  { label: 'Settings', icon: 'settings' },
]

export function FloatingNavBar({ active = 'Showcase', onChange }: { active?: string; onChange?: (value: string) => void }) {
  return (
    <nav className="floating-nav" aria-label="Main navigation">
      {navItems.map(({ label, icon }) => (
        <button key={label} type="button" className={`nav-item ${active === label ? 'active' : ''}`} aria-current={active === label ? 'page' : undefined} onClick={() => onChange?.(label)}>
          <Icon name={icon} size={20} /><span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

export function BottomDialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog className="bottom-dialog" ref={dialogRef} aria-labelledby="dialog-title" onClose={onClose}>
      <div className="dialog-handle" />
      <div className="dialog-heading"><h2 id="dialog-title">{title}</h2><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><Icon name="close" /></button></div>
      {children}
    </dialog>
  )
}
