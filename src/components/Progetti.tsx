import { projects } from "../content/projects";
import Section from "./Section";
import LikeButton from "./LikeButton";
import { useLikes } from "../hooks/useLikes";
import './Progetti.css'
import { useTranslation } from 'react-i18next'


function Progetti(){
    const { t } = useTranslation();
    const { counts, likedByMe, toggle } = useLikes();

    return (
        <Section id="progetti" label={t('nav.progetti')} title={t('progetti.title')}>
            <div className="projects">
                {projects.map(project => (
                    <article key={project.id} className="project">
                        <div className="project-content">
                            <p className="project-kicker">{t(`progetti.items.${project.id}.kicker`)}</p>
                            <h3>
                                <a
                                    href={project.url}
                                    className="project-link"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {project.name}
                                </a>
                            </h3>
                            <p className="project-description">{t(`progetti.items.${project.id}.description`)}</p>
                            <div className="project-meta">
                                <p className="project-tags">{project.tags.join(', ')}</p>
                                <LikeButton
                                    name={project.name}
                                    liked={likedByMe.has(project.id)}
                                    count={counts[project.id] || 0}
                                    onToggle={() => toggle(project.id)}
                                />
                            </div>
                        </div>

                        <div className="project-image">
                            <img
                                src={project.image}
                                alt={t('progetti.imageAlt', { name: project.name })}
                                width={640}
                                height={400}
                                loading="lazy"
                            />
                        </div>
                    </article>
                ))}
            </div>
        </Section>
    )
}

export default Progetti