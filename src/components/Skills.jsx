import { SKILLS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { handleCardMouseLeave, handleCardMouseMove } from '../utils/spotlight';

function SkillCard({ skill, index }) {
    const { ref, revealClass, revealStyle } = useScrollReveal(Math.min(index * 50, 200), 'scale');

    return (
        <div
            ref={ref}
            className={`skill-card tilt-card ${revealClass}`}
            style={revealStyle}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
        >
            <div className="skill-icon-wrap" style={skill.color ? { color: skill.color } : undefined}>
                {skill.monogram ? (
                    <span className="skill-monogram" aria-hidden="true">
                        {skill.monogram}
                    </span>
                ) : (
                    <i className={skill.iconClass}></i>
                )}
            </div>
            <h3>{skill.name}</h3>
            <p>{skill.subtitle}</p>
        </div>
    );
}

export function Skills() {
    const titleReveal = useScrollReveal(0, 'up');

    return (
        <section className="section skills" id="skills">
            <div className="section-inner">
                <div ref={titleReveal.ref} className={`section-title ${titleReveal.revealClass}`}>
                    <p>MY TECHNICAL KNOWLEDGE</p>
                    <h2>
                        My <span className="gradient-shimmer">Skills</span>
                    </h2>
                </div>

                <div className="skills-container">
                    {SKILLS.map((skill, index) => (
                        <SkillCard key={skill.name} skill={skill} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
