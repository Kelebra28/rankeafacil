// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Kinetic Word-by-Word Animation for Hero Title
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) {
        // Prevent animation if user prefers reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (!prefersReducedMotion) {
            // Recursive function to wrap text nodes in spans while preserving HTML structure
            function splitTextNodes(el) {
                const childNodes = Array.from(el.childNodes);
                let result = '';
                childNodes.forEach(node => {
                    if (node.nodeType === Node.TEXT_NODE) {
                        const text = node.textContent;
                        // Split by spaces but preserve them via spacing in HTML
                        const words = text.split(/(\s+)/);
                        words.forEach(word => {
                            if (word.trim() === '') {
                                result += word; // Keep original spaces
                            } else {
                                result += `<span class="word-anim">${word}</span>`;
                            }
                        });
                    } else if (node.nodeType === Node.ELEMENT_NODE) {
                        const tag = node.tagName.toLowerCase();
                        const cls = node.className ? ` class="${node.className}"` : '';
                        const id = node.id ? ` id="${node.id}"` : '';
                        
                        // Si es el text-gradient, no dividimos sus palabras para no romper el clip de fondo de CSS
                        if (node.classList.contains('text-gradient')) {
                            const newCls = ` class="${node.className} word-anim"`;
                            result += `<${tag}${newCls}${id}>${node.innerHTML}</${tag}>`;
                        } else {
                            const inner = splitTextNodes(node);
                            result += `<${tag}${cls}${id}>${inner}</${tag}>`;
                        }
                    }
                });
                return result;
            }
            
            heroTitle.innerHTML = splitTextNodes(heroTitle);
            
            // Apply stagger delays
            const wordAnims = heroTitle.querySelectorAll('.word-anim');
            wordAnims.forEach((word, index) => {
                word.style.animationDelay = `${index * 0.1}s`;
            });
        }
    }

    // 2. Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.btn-primary');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (!prefersReducedMotion) {
        magneticBtns.forEach(btn => {
            btn.classList.add('magnetic');
            
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Move button slightly towards cursor (30% pull)
                btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            
            btn.addEventListener('mouseleave', () => {
                // Reset to default smoothly
                btn.style.transform = `translate(0px, 0px)`;
            });
        });
    }

    // 3. Form Submission Logic
    const form = document.getElementById('lead-form');
    const successMsg = document.querySelector('.form-success');
    const submitBtn = document.querySelector('.submit-btn');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simulate form processing
            submitBtn.innerHTML = '<i data-lucide="loader" class="lucide-spin" style="animation: spin 2s linear infinite;"></i> Procesando...';
            submitBtn.disabled = true;
            if (typeof lucide !== 'undefined') lucide.createIcons();
            
            // Add spin animation dynamically if it doesn't exist
            if (!document.getElementById('spin-style')) {
                const style = document.createElement('style');
                style.id = 'spin-style';
                style.innerHTML = '@keyframes spin { 100% { transform: rotate(360deg); } }';
                document.head.appendChild(style);
            }
            
            setTimeout(() => {
                form.reset();
                submitBtn.style.display = 'none';
                successMsg.style.display = 'flex';
                // Hide form inputs for cleaner success state
                document.querySelectorAll('.form-group').forEach(el => el.style.display = 'none');
            }, 1500);
        });
    }
});
