import { useState } from 'react';
import { CONTACT_INFO } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { handleCardMouseLeave, handleCardMouseMove } from '../utils/spotlight';

const FORMSPREE_URL_PATTERN = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/;

async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // Fall through to execCommand fallback
        }
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = text;
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();

    let success = false;
    try {
        success = document.execCommand('copy');
    } catch {
        success = false;
    }

    document.body.removeChild(tempInput);
    return success;
}

export function Contact({ onShowToast }) {
    const titleReveal = useScrollReveal(0, 'up');
    const infoReveal = useScrollReveal(60, 'left');
    const boxReveal = useScrollReveal(140, 'right');

    const [copied, setCopied] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        _gotcha: '',
    });
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [status, setStatus] = useState({ message: '', type: '' });

    const formspreeEndpoint = (
        import.meta.env.VITE_FORMSPREE_ENDPOINT ||
        CONTACT_INFO.formspreeEndpoint ||
        ''
    ).trim();

    const handleCopyEmail = async () => {
        const success = await copyTextToClipboard(CONTACT_INFO.email);
        if (success) {
            setCopied(true);
            onShowToast(`Copied ${CONTACT_INFO.email} to clipboard`);
            window.setTimeout(() => setCopied(false), 1800);
        } else {
            onShowToast('Could not copy automatically — please select and copy.', true);
        }
    };

    const handleChange = (field) => (event) => {
        const value = event.target.value;
        setFormData((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: '' }));
        }
        if (status.message) {
            setStatus({ message: '', type: '' });
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (isSending) return;

        const name = formData.name.trim();
        const email = formData.email.trim();
        const subject = formData.subject.trim();
        const message = formData.message.trim();
        const nextErrors = { name: '', email: '', subject: '', message: '' };

        if (name.length < 2) {
            nextErrors.name = 'Please enter your name (at least 2 characters).';
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nextErrors.email = 'Please enter a valid email address.';
        }
        if (subject.length < 3) {
            nextErrors.subject = 'Please enter a subject (at least 3 characters).';
        }
        if (message.length < 10) {
            nextErrors.message = 'Please enter a message (at least 10 characters).';
        }

        if (nextErrors.name || nextErrors.email || nextErrors.subject || nextErrors.message) {
            setErrors(nextErrors);
            onShowToast('Please fix the highlighted fields.', true);
            return;
        }

        if (!FORMSPREE_URL_PATTERN.test(formspreeEndpoint)) {
            setStatus({
                message:
                    'Formspree endpoint is not configured yet. Add your Formspree URL (https://formspree.io/f/your-id) in src/data/portfolioData.js or .env.',
                type: 'error',
            });
            onShowToast('Configure your Formspree endpoint URL first.', true);
            return;
        }

        setIsSending(true);
        setStatus({ message: '', type: '' });

        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 12000);

        try {
            const response = await fetch(formspreeEndpoint, {
                method: 'POST',
                signal: controller.signal,
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    name,
                    email,
                    subject,
                    _subject: subject,
                    _replyto: email,
                    message,
                    _gotcha: formData._gotcha,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (!response.ok || data.ok === false) {
                const apiError = Array.isArray(data.errors)
                    ? data.errors.map((err) => err.message).filter(Boolean).join(', ')
                    : data.error;
                throw new Error(apiError || `Formspree error (HTTP ${response.status}).`);
            }

            setStatus({
                message: `Thank you, ${name}! Your message has been sent successfully.`,
                type: 'success',
            });
            onShowToast('Message sent successfully!');
            setFormData({ name: '', email: '', subject: '', message: '', _gotcha: '' });
        } catch (err) {
            const errorMsg =
                err?.name === 'AbortError'
                    ? 'Request timed out while contacting Formspree. Please try again.'
                    : err?.message && err.message !== 'Failed to fetch'
                      ? err.message
                      : 'Network error while sending message. Please check your connection and try again.';

            setStatus({ message: errorMsg, type: 'error' });
            onShowToast('Failed to send message.', true);
        } finally {
            window.clearTimeout(timeoutId);
            setIsSending(false);
        }
    };

    return (
        <section className="section contact" id="contact">
            <div className="section-inner">
                <div ref={titleReveal.ref} className={`section-title ${titleReveal.revealClass}`}>
                    <p>LET&apos;S CONNECT</p>
                    <h2>
                        Contact <span className="gradient-shimmer">Me</span>
                    </h2>
                </div>

                <div className="contact-container">
                    <div
                        ref={infoReveal.ref}
                        className={`contact-info ${infoReveal.revealClass}`}
                        style={infoReveal.revealStyle}
                    >
                        <h3>Let&apos;s work together</h3>

                        <p>
                            Feel free to reach out for software development opportunities,
                            collaborations, or project discussions.
                        </p>

                        <div className="contact-items">
                            <div className="contact-item">
                                <i className="fa-solid fa-envelope"></i>
                                <div className="contact-item-body">
                                    <h4>Email</h4>
                                    <div className="contact-copy-row">
                                        <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                                        <button
                                            type="button"
                                            className="copy-btn"
                                            onClick={handleCopyEmail}
                                            aria-label="Copy email address"
                                            title="Copy email"
                                        >
                                            <i className={copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'}></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-item">
                                <i className="fa-brands fa-linkedin-in"></i>
                                <div className="contact-item-body">
                                    <h4>LinkedIn</h4>
                                    <p>
                                        <a
                                            href={CONTACT_INFO.linkedinUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {CONTACT_INFO.linkedinLabel}
                                        </a>
                                    </p>
                                </div>
                            </div>

                            <div className="contact-item">
                                <i className="fa-brands fa-github"></i>
                                <div className="contact-item-body">
                                    <h4>GitHub</h4>
                                    <p>
                                        <a
                                            href={CONTACT_INFO.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {CONTACT_INFO.githubLabel}
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        ref={boxReveal.ref}
                        className={`contact-box tilt-card ${boxReveal.revealClass}`}
                        style={boxReveal.revealStyle}
                        onMouseMove={(e) => handleCardMouseMove(e, 4)}
                        onMouseLeave={handleCardMouseLeave}
                    >
                        <h3>Have a project in mind?</h3>

                        <p>
                            Send a message below and it will be delivered straight to my Gmail inbox.
                        </p>

                        <form id="contact-form" className="contact-form" onSubmit={handleSubmit} noValidate>
                            <input
                                type="text"
                                name="_gotcha"
                                value={formData._gotcha}
                                onChange={handleChange('_gotcha')}
                                className="hp-field"
                                tabIndex={-1}
                                autoComplete="off"
                                aria-hidden="true"
                            />

                            <div className="form-row">
                                <div className={`form-group ${errors.name ? 'has-error' : ''}`.trim()}>
                                    <label htmlFor="contact-name">Your Name</label>
                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange('name')}
                                        required
                                    />
                                    {errors.name && (
                                        <span className="field-error" aria-live="polite">
                                            {errors.name}
                                        </span>
                                    )}
                                </div>

                                <div className={`form-group ${errors.email ? 'has-error' : ''}`.trim()}>
                                    <label htmlFor="contact-email">Your Email</label>
                                    <input
                                        type="email"
                                        id="contact-email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange('email')}
                                        required
                                    />
                                    {errors.email && (
                                        <span className="field-error" aria-live="polite">
                                            {errors.email}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className={`form-group ${errors.subject ? 'has-error' : ''}`.trim()}>
                                <label htmlFor="contact-subject">Subject</label>
                                <input
                                    type="text"
                                    id="contact-subject"
                                    name="subject"
                                    placeholder="What is this regarding?"
                                    value={formData.subject}
                                    onChange={handleChange('subject')}
                                    required
                                />
                                {errors.subject && (
                                    <span className="field-error" aria-live="polite">
                                        {errors.subject}
                                    </span>
                                )}
                            </div>

                            <div className={`form-group ${errors.message ? 'has-error' : ''}`.trim()}>
                                <label htmlFor="contact-message">Message</label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows="2"
                                    placeholder="Tell me about your project or idea..."
                                    value={formData.message}
                                    onChange={handleChange('message')}
                                    required
                                ></textarea>
                                {errors.message && (
                                    <span className="field-error" aria-live="polite">
                                        {errors.message}
                                    </span>
                                )}
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn" disabled={isSending}>
                                    {isSending ? (
                                        <>
                                            Sending... <i className="fa-solid fa-spinner fa-spin"></i>
                                        </>
                                    ) : (
                                        <>
                                            Send Message <i className="fa-solid fa-paper-plane"></i>
                                        </>
                                    )}
                                </button>
                                <a href={`mailto:${CONTACT_INFO.email}`} className="btn btn-outline">
                                    Direct Email
                                </a>
                            </div>

                            {status.message && (
                                <p
                                    id="form-status"
                                    className={`form-status ${status.type ? `is-${status.type}` : ''}`.trim()}
                                    aria-live="polite"
                                >
                                    {status.message}
                                </p>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
