import { useEffect, useState } from 'react';
import { HERO_ROLES, SOCIAL_LINKS } from '../data/portfolioData';
import { handleCardMouseLeave, handleCardMouseMove } from '../utils/spotlight';

export function Hero({ onOpenResume }) {
    const [displayRole, setDisplayRole] = useState(HERO_ROLES[0]);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined;
        }

        let roleIndex = 0;
        let charIndex = HERO_ROLES[0].length;
        let isDeleting = true;
        let timerId;

        const tick = () => {
            const currentRole = HERO_ROLES[roleIndex];

            if (isDeleting) {
                charIndex -= 1;
            } else {
                charIndex += 1;
            }

            setDisplayRole(currentRole.slice(0, charIndex));

            let delay = isDeleting ? 42 : 78;
            if (!isDeleting && charIndex === currentRole.length) {
                delay = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % HERO_ROLES.length;
                delay = 350;
            }

            timerId = window.setTimeout(tick, delay);
        };

        timerId = window.setTimeout(tick, 2200);
        return () => window.clearTimeout(timerId);
    }, []);

    return (
        <section className="home" id="home">
            <div className="home-container">
                <div className="home-content">
                    <p className="welcome hero-stagger" style={{ '--stagger': '0ms' }}>
                        <span className="status-dot" aria-hidden="true"></span>
                        WELCOME TO MY PORTFOLIO
                    </p>

                    <h1 className="hero-stagger" style={{ '--stagger': '90ms' }}>
                        Hi, I&apos;m <span className="gradient-shimmer">Karan E</span>
                    </h1>

                    <h2 className="home-role hero-stagger" style={{ '--stagger': '180ms' }}>
                        <span id="typed-role">{displayRole}</span>
                        <span className="typing-cursor" aria-hidden="true">
                            |
                        </span>
                    </h2>

                    <p className="home-subtitle hero-stagger" style={{ '--stagger': '260ms' }}>
                        Python Developer | AI &amp; Software Enthusiast
                    </p>

                    <p className="home-description hero-stagger" style={{ '--stagger': '340ms' }}>
                        I am passionate about building reliable software applications,
                        exploring modern AI workflows, and solving real-world problems
                        through clean engineering.
                    </p>

                    <div className="buttons hero-stagger" style={{ '--stagger': '420ms' }}>
                        <a href="#projects" className="btn btn-shine">
                            View Projects <i className="fa-solid fa-arrow-right"></i>
                        </a>
                        <button
                            type="button"
                            className="btn btn-outline btn-resume"
                            onClick={(e) => onOpenResume?.(e.currentTarget)}
                        >
                            <i className="fa-regular fa-file-lines"></i> Resume
                        </button>
                        <a href="#contact" className="btn btn-outline">
                            Contact Me
                        </a>
                    </div>

                    <div className="social-icons hero-stagger" style={{ '--stagger': '500ms' }}>
                        {SOCIAL_LINKS.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target={social.href.startsWith('http') ? '_blank' : undefined}
                                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                aria-label={social.label}
                                title={social.label}
                            >
                                <i className={social.iconClass}></i>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="home-image">
                    <div
                        className="avatar-stage avatar-3d"
                        onMouseMove={(e) => handleCardMouseMove(e, 12)}
                        onMouseLeave={handleCardMouseLeave}
                    >
                        <span className="avatar-orbit avatar-orbit--outer" aria-hidden="true"></span>
                        <span className="avatar-orbit avatar-orbit--inner" aria-hidden="true"></span>
                        <span className="avatar-orbit avatar-orbit--tilted" aria-hidden="true"></span>
                        <div className="image-circle">
                            <img src="./IMG_2853.PNG" alt="Karan E" />
                        </div>
                        <span className="orbit-badge orbit-badge--python" aria-hidden="true">
                            <i className="fa-brands fa-python"></i>
                        </span>
                        <span className="orbit-badge orbit-badge--react" aria-hidden="true">
                            <i className="fa-brands fa-react"></i>
                        </span>
                        <span className="orbit-badge orbit-badge--ai" aria-hidden="true">
                            <i className="fa-solid fa-microchip"></i>
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
