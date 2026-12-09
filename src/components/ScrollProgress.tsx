import { useScrollProgress } from '../hooks/useScrollProgress'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useTranslation } from 'react-i18next'
import './ScrollProgress.css'

const items = ['about', 'formazione', 'progetti', 'stack', 'contatti', 'guestbook']

function ScrollProgress() {
    const progress = useScrollProgress()
    const { t } = useTranslation()
    const activeId = useScrollSpy(items)

    return (
        <div className="scroll-progress">
            <div
                className="scroll-progress-bar"
                style={{ width: `${progress}%` }}
                aria-hidden="true"
            />

            <nav className="scroll-progress-nav" aria-label={t('nav.ariaLabel')}>
                {items.map(id => {
                    const isActive = activeId === id
                    return (
                        <a
                            key={id}
                            href={`#${id}`}
                            className={isActive ? 'active' : undefined}
                            aria-current={isActive ? 'location' : undefined}
                        >
                            {t(`nav.${id}`)}
                        </a>
                    )
                })}
            </nav>
        </div>
    )
}

export default ScrollProgress