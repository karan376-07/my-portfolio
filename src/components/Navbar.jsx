import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../data/portfolioData';

export function Navbar({ activeSection, isScrolled }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuOpen && headerRef.current && !headerRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === 'Escape' && menuOpen) {
                setMenuOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('click', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuOpen]);

    const handleNavClick = (event, href) => {
        setMenuOpen(false);
        const target = document.querySelector(href);
        if (!target) return;

        event.preventDefault();
        const headerHeight = headerRef.current ? headerRef.current.offsetHeight : 70;
        const targetTop =
            href === '#home'
                ? 0
                : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight);

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
            top: targetTop,
            behavior: prefersReduced ? 'auto' : 'smooth',
        });

        if (window.history && window.history.replaceState) {
            window.history.replaceState(null, '', href);
        }
    };

    return (
        <header ref={headerRef} className={`header ${isScrolled ? 'header--scrolled' : ''}`.trim()}>
            <div className="header-inner">
                <a href="#home" className="logo" onClick={(e) => handleNavClick(e, '#home')}>
                    Karan <span>E</span>
                </a>

                <input
                    type="checkbox"
                    id="menu-toggle"
                    checked={menuOpen}
                    onChange={(e) => setMenuOpen(e.target.checked)}
                />
                <label
                    htmlFor="menu-toggle"
                    className="menu-icon"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
                </label>

                <nav className="navbar">
                    {NAV_LINKS.map((item) => {
                        const id = item.href.slice(1);
                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                className={activeSection === id ? 'active' : undefined}
                                onClick={(e) => handleNavClick(e, item.href)}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
