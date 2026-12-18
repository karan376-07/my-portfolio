import { ABOUT_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { handleCardMouseLeave, handleCardMouseMove } from '../utils/spotlight';

export function About() {
    const titleReveal = useScrollReveal(0, 'up');
    const imageReveal = useScrollReveal(60, 'left');
    const textReveal = useScrollReveal(140, 'right');

    return (
        <section className="section about" id="about">
            <div className="section-inner">
                <div ref={titleReveal.ref} className={`section-title ${titleReveal.revealClass}`}>
                    <p>GET TO KNOW ME</p>
                    <h2>
                        About <span className="gradient-shimmer">Me</span>
                    </h2>
                </div>

                <div className="about-content">
                    <div
                        ref={imageReveal.ref}
                        className={`about-image ${imageReveal.revealClass}`}
                        style={imageReveal.revealStyle}
                    >
                        <div
                            className="about-box tilt-card"
                            onMouseMove={(e) => handleCardMouseMove(e, 11)}
                            onMouseLeave={handleCardMouseLeave}
                        >
                            <span className="about-box-frame" aria-hidden="true"></span>
                            <i className="fa-solid fa-code"></i>
                        </div>
                    </div>

                    <div
                        ref={textReveal.ref}
                        className={`about-text ${textReveal.revealClass}`}
                        style={textReveal.revealStyle}
                    >
                        <h3>Information Technology Student &amp; Developer</h3>

                        <p>
                            I am an Information Technology student focused on Python
                            development, artificial intelligence, and fullstack software
                            engineering.
                        </p>

                        <p>
                            I enjoy learning modern technologies and building practical
                            projects that solve real-world problems while strengthening
                            my analytical and problem-solving skills.
                        </p>

                        <div className="about-info">
                            {ABOUT_INFO.map((item) => (
                                <div key={item.label} className="about-info-item">
                                    <strong>{item.label}</strong>
                                    <span>{item.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
