// js/scroll-fallback.js

// Fallback logic for browsers that do not support CSS Scroll-Driven Animations
// This applies an IntersectionObserver to mimic the scroll-reveal effect.

document.addEventListener('DOMContentLoaded', () => {
    // Check if the browser supports scroll-timeline
    const supportsScrollTimeline = CSS.supports('animation-timeline: scroll()');
    
    // If it doesn't support it (e.g. Safari), we apply the fallback classes
    if (!supportsScrollTimeline) {
        const revealElements = document.querySelectorAll('.scroll-reveal');
        
        if (revealElements.length > 0) {
            // Respect reduced motion setting
            const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (prefersReducedMotion) return;
            
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.15 // Trigger when 15% visible
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    } else {
                        // Optional: remove class to animate out when scrolling back up
                        entry.target.classList.remove('is-visible');
                    }
                });
            }, observerOptions);
            
            revealElements.forEach(el => observer.observe(el));
        }
    }
});
