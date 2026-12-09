import './LikeButton.css'
import { useTranslation } from 'react-i18next'

type Props = {
    name: string
    liked: boolean
    count: number
    onToggle: () => void
}

function LikeButton({ name, liked, count, onToggle }: Props) {
    const { t } = useTranslation()

    return (
        <button
            type="button"
            className={`like-button ${liked ? 'liked' : ''}`}
            onClick={onToggle}
            aria-pressed={liked}
        >
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path
                    d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"
                    fill={liked ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                />
            </svg>
            <span className="visually-hidden">{t('progetti.like', { name })}</span>
            <span className="like-count">{count}</span>
        </button>
    )
}

export default LikeButton