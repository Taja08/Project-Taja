import type { ReactNode } from 'react'
import { CollapsibleHeader } from '../components/OneUI'

export function OneUILayout({ title, eyebrow, description, headerActions, children }: { title: string; eyebrow?: string; description?: string; headerActions?: ReactNode; children: ReactNode }) {
  return (
    <>
      <CollapsibleHeader title={title} eyebrow={eyebrow} description={description}>{headerActions}</CollapsibleHeader>
      <main className="page-content">{children}</main>
    </>
  )
}

export function SplitPaneLayout({ sidebar, children }: { sidebar: ReactNode; children: ReactNode }) {
  return <div className="split-pane"><aside className="split-sidebar">{sidebar}</aside><div className="split-detail">{children}</div></div>
}
