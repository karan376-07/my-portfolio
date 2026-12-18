import { PROJECTS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { handleCardMouseLeave, handleCardMouseMove } from '../utils/spotlight';

function ProjectCard({ project, index, onSelectProject }) {
    const { ref, revealClass, revealStyle } = useScrollReveal(
        Math.min(index * 70, 200),
        index % 2 === 0 ? 'left' : 'right'
    );

    return (
        <article
            ref={ref}
            className={`project-card tilt-card ${revealClass}`}
            style={revealStyle}
            onMouseMove={(e) => handleCardMouseMove(e, 5)}
            onMouseLeave={handleCardMouseLeave}
        >
            <div className="project-icon">
                <i className={project.iconClass}></i>
            </div>

            <div className="project-content">
                <span className="project-number">{project.number}</span>

                <h3>{project.title}</h3>

                <p>{project.summary}</p>

                <div className="project-tech">
                    {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                    ))}
                </div>

                <a
                    href={`#${project.id}`}
                    className="project-link"
                    onClick={(event) => {
                        event.preventDefault();
                        onSelectProject(project, event.currentTarget);
                    }}
                >
                    View Project <i className="fa-solid fa-arrow-right"></i>
                </a>
            </div>
        </article>
    );
}

export function Projects({ onSelectProject }) {
    const titleReveal = useScrollReveal(0, 'up');

    return (
        <section className="section projects" id="projects">
            <div className="section-inner">
                <div ref={titleReveal.ref} className={`section-title ${titleReveal.revealClass}`}>
                    <p>WHAT I HAVE BUILT</p>
                    <h2>
                        My <span className="gradient-shimmer">Projects</span>
                    </h2>
                </div>

                <div className="projects-container">
                    {PROJECTS.map((project, index) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            index={index}
                            onSelectProject={onSelectProject}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
