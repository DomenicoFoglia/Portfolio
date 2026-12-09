import './Nav.css'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useTranslation } from 'react-i18next'

const items = ['about', 'formazione', 'progetti', 'stack', 'contatti', 'guestbook']

function Nav() {
    const activeId = useScrollSpy(items)
    const { t } = useTranslation()

    return (
        <nav className="nav" aria-label={t('nav.ariaLabel')}>
            <ul>
                {items.map((id) => {
                    const isActive = activeId === id
                    return (
                        <li key={id}>
                            <a
                                href={`#${id}`}
                                className={isActive ? 'active' : undefined}
                                aria-current={isActive ? 'location' : undefined}
                            >
                                {t(`nav.${id}`)}
                            </a>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}

export default Nav