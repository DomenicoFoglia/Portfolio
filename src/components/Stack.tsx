import Section from "./Section"
import './Stack.css'
import { useTranslation } from 'react-i18next'

type CategoriaStack = {
    id: string;
    items: string[];
}

const categories: CategoriaStack[] = [
    {
        id: 'frontend',
        items: ['JavaScript', 'TypeScript', 'React',  'Vite', 'Bootstrap', 'HTML', 'CSS']
    },

    {
        id: 'backend',
        items: ['PHP', 'Laravel', 'REST API', 'MySQL', 'SQL']
    },

    {
        id: 'tools',
        items: ['Git', 'GitHub', 'VS Code']
    },

    {
        id: 'other',
        items: ['C#', 'C++', 'Dart', 'WordPress', 'Agile/Scrum', 'AI']
    }
]

function Stack(){
    const { t } = useTranslation();

    return (
        <Section
            id='stack'
            label={t('nav.stack')}
            title={t('stack.title')}
        >
            <div className="stack-list">
                {categories.map(category => (
                    <div key={category.id} className="stack-row">
                        <h3 className="stack-label">{t(`stack.categories.${category.id}`)}</h3>
                        <ul className="stack-items">
                            {category.items.map(item => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    )
    
}

export default Stack