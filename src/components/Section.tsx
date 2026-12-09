import type { ReactNode } from 'react'
import './Section.css'

type SectionProps = {
    id: string
    label: string
    title?: string
    children: ReactNode
}

function Section({ id, label, title, children }: SectionProps) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`}>
            <h2 id={`${id}-heading`} className="section-label">
                {label}
            </h2>

            {title && <p className="section-title">{title}</p>}

            <div className="section-content">
                {children}
            </div>
        </section>
    )
}

export default Section