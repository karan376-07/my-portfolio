import { useEffect, useRef, useState } from 'react';
import {
    CERTIFICATIONS,
    CONTACT_INFO,
    EDUCATION,
    PROJECTS,
    SKILLS,
} from '../data/portfolioData';

const RESUME_CANDIDATES = ['./resume.png', './resume.jpg', './resume.jpeg', './resume.webp'];

export function ResumeModal({ isOpen, onClose }) {
    const closeBtnRef = useRef(null);
    const fileInputRef = useRef(null);
    const objectUrlRef = useRef(null);

    const [viewMode, setViewMode] = useState('details'); // 'details' | 'image'
    const [candidateIndex, setCandidateIndex] = useState(0);
    const [customImageUrl, setCustomImageUrl] = useState('');
    const [imageLoaded, setImageLoaded] = useState(false);
    const [allCandidatesFailed, setAllCandidatesFailed] = useState(false);
    const [isZoomed, setIsZoomed] = useState(false);

    const activeSrc = customImageUrl || (!allCandidatesFailed ? RESUME_CANDIDATES[candidateIndex] : '');

    useEffect(() => {
        if (!isOpen) return undefined;

        setViewMode('details');
        setIsZoomed(false);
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
    }, [isOpen, onClose]);

    useEffect(() => {
        return () => {
            if (objectUrlRef.current) {
                URL.revokeObjectURL(objectUrlRef.current);
            }
        };
    }, []);

    const handleImageError = () => {
        if (customImageUrl) {
            setCustomImageUrl('');
            setImageLoaded(false);
            return;
        }
        if (candidateIndex + 1 < RESUME_CANDIDATES.length) {
            setCandidateIndex((prev) => prev + 1);
        } else {
            setAllCandidatesFailed(true);
            setImageLoaded(false);
        }
    };

    const handleUploadResume = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        if (objectUrlRef.current) {
            URL.revokeObjectURL(objectUrlRef.current);
        }
        const url = URL.createObjectURL(file);
        objectUrlRef.current = url;
        setCustomImageUrl(url);
        setAllCandidatesFailed(false);
        setImageLoaded(false);
        setViewMode('image');
    };

    const handleToggleImageMode = () => {
        if (viewMode === 'details') {
            setViewMode('image');
            setIsZoomed(false);
        } else {
            setViewMode('details');
            setIsZoomed(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div
            id="resume-modal"
            className="modal is-open"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
        >
            <div className="modal-backdrop" onClick={onClose}></div>
            <div className="modal-dialog resume-modal-dialog">
                <button
                    ref={closeBtnRef}
                    type="button"
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close resume"
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <div className="resume-modal-header">
                    <div>
                        <span className="project-number">CURRICULUM VITAE</span>
                        <h3 id="resume-modal-title">Karan E — Resume</h3>
                    </div>

                    <div className="resume-toolbar">
                        <button
                            type="button"
                            className={`resume-ctrl-btn ${viewMode === 'image' ? '' : 'resume-ctrl-btn--accent'}`.trim()}
                            onClick={handleToggleImageMode}
                        >
                            <i className={`fa-solid ${viewMode === 'image' ? 'fa-file-lines' : 'fa-image'}`}></i>
                            <span>{viewMode === 'image' ? 'Resume Details' : 'Resume Image'}</span>
                        </button>

                        {viewMode === 'image' && activeSrc && imageLoaded && (
                            <>
                                <button
                                    type="button"
                                    className="resume-ctrl-btn"
                                    onClick={() => setIsZoomed((prev) => !prev)}
                                >
                                    <i className={`fa-solid ${isZoomed ? 'fa-magnifying-glass-minus' : 'fa-magnifying-glass-plus'}`}></i>
                                    <span>{isZoomed ? 'Fit' : 'Zoom'}</span>
                                </button>
                                <a
                                    href={activeSrc}
                                    download="Karan_E_Resume.png"
                                    className="resume-ctrl-btn"
                                >
                                    <i className="fa-solid fa-download"></i>
                                    <span>Download</span>
                                </a>
                            </>
                        )}

                        {viewMode === 'image' && (
                            <button
                                type="button"
                                className="resume-ctrl-btn resume-ctrl-btn--accent"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                <i className="fa-solid fa-upload"></i>
                                <span>Change Image</span>
                            </button>
                        )}

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleUploadResume}
                            hidden
                        />
                    </div>
                </div>

                {viewMode === 'image' && activeSrc ? (
                    <div
                        className={`resume-image-frame ${isZoomed ? 'is-zoomed' : ''}`.trim()}
                        hidden={!imageLoaded}
                    >
                        <img
                            src={activeSrc}
                            alt="Karan E Resume"
                            title={isZoomed ? 'Click to fit screen' : 'Click to zoom'}
                            onClick={() => setIsZoomed((prev) => !prev)}
                            onLoad={() => setImageLoaded(true)}
                            onError={handleImageError}
                        />
                    </div>
                ) : null}

                {(viewMode === 'details' || (viewMode === 'image' && !imageLoaded)) && (
                    <div className="resume-fallback-card">
                        <div className="resume-fallback-banner">
                            <div>
                                <h4>Karan E</h4>
                                <p>Python Fullstack Developer | B.Tech Information Technology</p>
                            </div>
                            <div className="resume-fallback-links">
                                <span>{CONTACT_INFO.email}</span>
                                <span>{CONTACT_INFO.githubLabel}</span>
                                <span>{CONTACT_INFO.linkedinLabel}</span>
                            </div>
                        </div>

                        <div className="resume-fallback-grid">
                            <div>
                                <h5>Technical Skills</h5>
                                <div className="project-tech">
                                    {SKILLS.map((skill) => (
                                        <span key={skill.name}>{skill.name}</span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h5>Education</h5>
                                {EDUCATION.map((edu) => (
                                    <p key={edu.period} className="resume-line">
                                        <strong>{edu.title}</strong> — {edu.institution} ({edu.period}, {edu.scoreLabel} {edu.scoreValue})
                                    </p>
                                ))}
                            </div>

                            <div>
                                <h5>Projects</h5>
                                {PROJECTS.map((proj) => (
                                    <p key={proj.id} className="resume-line">
                                        <strong>{proj.title}</strong> — {proj.summary}
                                    </p>
                                ))}
                            </div>

                            <div>
                                <h5>Certifications &amp; Experience</h5>
                                {CERTIFICATIONS.map((cert) => (
                                    <p key={cert.title} className="resume-line">
                                        <strong>{cert.title}</strong> — {cert.provider}
                                    </p>
                                ))}
                            </div>
                        </div>

                        {viewMode === 'details' && (
                            <p className="resume-hint">
                                Click <strong>Resume Image</strong> above to view your uploaded resume sheet.
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
