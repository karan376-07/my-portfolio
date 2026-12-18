import { useEffect, useRef, useState } from 'react';

export function useScrollReveal(delay = 0, variant = 'up') {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(() => {
        if (typeof window === 'undefined') return true;
        return (
            window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            !('IntersectionObserver' in window)
        );
    });

    useEffect(() => {
        if (isVisible || !ref.current) return undefined;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
        );

        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [isVisible]);

    const variantClass = variant ? `reveal--${variant}` : '';

    return {
        ref,
        revealClass: `reveal ${variantClass} ${isVisible ? 'is-visible' : ''}`.trim(),
        revealStyle: delay ? { '--reveal-delay': `${delay}ms` } : undefined,
    };
}
