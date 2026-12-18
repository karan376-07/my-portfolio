import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

const Scene3D = lazy(() =>
    import('./components/Scene3D').then((module) => ({ default: module.Scene3D }))
);

export function App() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [selectedProject, setSelectedProject] = useState(null);
    const [isResumeOpen, setIsResumeOpen] = useState(false);
    const [toast, setToast] = useState({ message: '', isError: false, visible: false });

    const lastTriggerRef = useRef(null);
    const toastTimerRef = useRef(null);
    const cursorGlowRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
        if (window.matchMedia('(pointer: coarse)').matches) return undefined;

        const handlePointerMove = (event) => {
            if (!cursorGlowRef.current) return;
            cursorGlowRef.current.style.setProperty('--cursor-x', `${event.clientX}px`);
            cursorGlowRef.current.style.setProperty('--cursor-y', `${event.clientY}px`);
            cursorGlowRef.current.classList.add('is-active');
        };

        const handlePointerLeave = () => {
            cursorGlowRef.current?.classList.remove('is-active');
        };

        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        document.addEventListener('mouseleave', handlePointerLeave);
        return () => {
            window.removeEventListener('pointermove', handlePointerMove);
            document.removeEventListener('mouseleave', handlePointerLeave);
        };
    }, []);

    useEffect(() => {
        let ticking = false;

        const updateOnScroll = () => {
            const scrollY = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;

            setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0);
            setIsScrolled(scrollY > 20);
            setShowBackToTop(scrollY > 400);

            const header = document.querySelector('.header');
            const headerOffset = (header ? header.offsetHeight : 75) + 90;
            const atBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 15;

            const sections = NAV_LINKS.map((item) => document.querySelector(item.href)).filter(Boolean);
            let currentId = sections[0]?.id || 'home';

            if (atBottom && sections.length > 0) {
                currentId = sections[sections.length - 1].id;
            } else {
                for (const section of sections) {
                    if (scrollY + headerOffset >= section.offsetTop) {
                        currentId = section.id;
                    }
                }
            }

            setActiveSection(currentId);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateOnScroll);
                ticking = true;
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        updateOnScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const showToast = useCallback((message, isError = false) => {
        setToast({ message, isError, visible: true });
        if (toastTimerRef.current) {
            window.clearTimeout(toastTimerRef.current);
        }
        toastTimerRef.current = window.setTimeout(() => {
            setToast((prev) => ({ ...prev, visible: false }));
        }, 3000);
    }, []);

    useEffect(() => {
        return () => {
            if (toastTimerRef.current) {
                window.clearTimeout(toastTimerRef.current);
            }
        };
    }, []);

    const handleSelectProject = useCallback((project, triggerElement) => {
        lastTriggerRef.current = triggerElement || null;
        setSelectedProject(project);
    }, []);

    const handleCloseModal = useCallback(() => {
        setSelectedProject(null);
        if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
            window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
        }
    }, []);

    const handleOpenResume = useCallback((triggerElement) => {
        lastTriggerRef.current = triggerElement || null;
        setIsResumeOpen(true);
    }, []);

    const handleCloseResume = useCallback(() => {
        setIsResumeOpen(false);
        if (lastTriggerRef.current && typeof lastTriggerRef.current.focus === 'function') {
            window.requestAnimationFrame(() => lastTriggerRef.current?.focus());
        }
    }, []);

    return (
        <>
            <div className="ambient-backdrop" aria-hidden="true">
                <span className="bg-orb bg-orb--1"></span>
                <span className="bg-orb bg-orb--2"></span>
                <span className="bg-orb bg-orb--3"></span>
            </div>
            <Suspense fallback={null}>
                <Scene3D />
            </Suspense>
            <div ref={cursorGlowRef} className="cursor-glow" aria-hidden="true"></div>

            <div
                className="scroll-progress"
                id="scroll-progress"
                style={{ width: `${scrollProgress}%` }}
                aria-hidden="true"
            ></div>

            <Navbar activeSection={activeSection} isScrolled={isScrolled} />

            <main>
                <Hero onOpenResume={handleOpenResume} />
                <About />
                <Skills />
                <Projects onSelectProject={handleSelectProject} />
                <Education />
                <Certifications />
                <Contact onShowToast={showToast} />
            </main>

            <Footer />

            <ProjectModal project={selectedProject} onClose={handleCloseModal} />
            <ResumeModal isOpen={isResumeOpen} onClose={handleCloseResume} onShowToast={showToast} />

            <a
                href="#home"
                id="back-to-top"
                className={`back-to-top ${showBackToTop ? 'is-visible' : ''}`.trim()}
                aria-label="Back to top"
            >
                <i className="fa-solid fa-arrow-up"></i>
            </a>

            <div
                id="toast"
                className={`toast ${toast.visible ? 'is-visible' : ''} ${toast.isError ? 'is-error' : ''}`.trim()}
                role="status"
                aria-live="polite"
            >
                {toast.message}
            </div>
        </>
    );
}

export default App;
