import { EDUCATION } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { handleCardMouseLeave, handleCardMouseMove } from '../utils/spotlight';

function TimelineItem({ item, index }) {
    const { ref, revealClass, revealStyle } = useScrollReveal(Math.min(index * 70, 200), 'left');

    return (
        <div ref={ref} className={`timeline-item ${revealClass}`} style={revealStyle}>
            <div className="timeline-dot"></div>

            <div
                className="timeline-content tilt-card"
                onMouseMove={(e) => handleCardMouseMove(e, 4)}
                onMouseLeave={handleCardMouseLeave}
            >
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                <p className="timeline-score">
                    <strong>{item.scoreLabel}</strong> {item.scoreValue}
                </p>
            </div>
        </div>
    );
}

export function Education() {
    const titleReveal = useScrollReveal();

    return (
        <section className="section education" id="education">
            <div className="section-inner">
                <div ref={titleReveal.ref} className={`section-title ${titleReveal.revealClass}`}>
                    <p>MY ACADEMIC JOURNEY</p>
                    <h2>
                        My <span className="gradient-shimmer">Education</span>
                    </h2>
                </div>

                <div className="timeline">
                    {EDUCATION.map((item, index) => (
                        <TimelineItem key={item.period} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
