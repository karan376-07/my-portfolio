import { useEffect, useRef } from 'react';

export function ProjectModal({ project, onClose }) {
    const closeBtnRef = useRef(null);

    useEffect(() => {
        if (!project) return undefined;

        document.body.style.overflow = 'hidden';
        closeBtnRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = '';
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [project, onClose]);

    if (!project) return null;

    return (
        <div
            id="project-modal"
            className="modal is-open"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
        >
            <div className="modal-backdrop" onClick={onClose}></div>
            <div className="modal-dialog">
                <button
                    ref={closeBtnRef}
                    type="button"
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close project details"
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <div className="modal-meta">
                    <span className="project-number">{project.number}</span>
                    <span className="modal-category">{project.category}</span>
                </div>

                <h3 id="modal-project-title">{project.title}</h3>
                <p className="modal-description">{project.description}</p>

                <div className="modal-section">
                    <h4>Key Highlights</h4>
                    <ul className="modal-highlights">
                        {project.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                        ))}
                    </ul>
                </div>

                <div className="project-tech modal-tech">
                    {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                    ))}
                </div>

                <div className="modal-actions">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                    >
                        <i className="fa-brands fa-github"></i> View GitHub Profile
                    </a>
                    <button type="button" className="btn btn-outline" onClick={onClose}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
