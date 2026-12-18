import { SOCIAL_LINKS } from '../data/portfolioData';

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-inner">
                <p>
                    © <span id="current-year">{year}</span> <span>Karan E</span>. All Rights Reserved.
                </p>

                <div className="footer-links">
                    {SOCIAL_LINKS.map((item) => (
                        <a
                            key={item.label}
                            href={item.href}
                            target={item.href.startsWith('http') ? '_blank' : undefined}
                            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            aria-label={item.label}
                            title={item.label}
                        >
                            <i className={item.iconClass}></i>
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
