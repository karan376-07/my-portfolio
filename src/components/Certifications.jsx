import { CERTIFICATIONS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { handleCardMouseLeave, handleCardMouseMove } from '../utils/spotlight';

function CertCard({ cert, index }) {
    const { ref, revealClass, revealStyle } = useScrollReveal(Math.min(index * 70, 200), 'scale');

    return (
        <div
            ref={ref}
            className={`cert-card tilt-card ${revealClass}`}
            style={revealStyle}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
        >
            <div className="cert-icon-wrap">
                <i className={cert.iconClass || 'fa-solid fa-certificate'}></i>
            </div>
            {cert.badge && <span className="cert-badge">{cert.badge}</span>}
            <h3>{cert.title}</h3>
            <p>{cert.provider}</p>
        </div>
    );
}

export function Certifications() {
    const titleReveal = useScrollReveal(0, 'up');

    return (
        <section className="section certifications" id="certifications">
            <div className="section-inner">
                <div ref={titleReveal.ref} className={`section-title ${titleReveal.revealClass}`}>
                    <p>MY ACHIEVEMENTS</p>
                    <h2>
                        My <span className="gradient-shimmer">Certifications</span>
                    </h2>
                </div>

                <div className="certification-container">
                    {CERTIFICATIONS.map((cert, index) => (
                        <CertCard key={cert.title} cert={cert} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
