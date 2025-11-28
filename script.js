document.addEventListener('DOMContentLoaded', () => {
    smoothScrollSetup();
    colorMoodSlider();
    faqAccordion();
});

function smoothScrollSetup() {
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            
            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    const navbarHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    const ctaButtons = document.querySelectorAll('.cta-button, .pricing-cta');
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            const pricingSection = document.querySelector('#pricing');
            if (pricingSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = pricingSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function colorMoodSlider() {
    const colorButtons = document.querySelectorAll('.color-btn');
    const lampLight = document.querySelector('#lampLight');
    const colorName = document.querySelector('#colorName');
    const colorDesc = document.querySelector('#colorDesc');
    const lampSvg = document.querySelector('#lampSvg');
    
    const colorMap = {
        lavender: {
            gradient: 'linear-gradient(135deg, #c9a9e9, #d4b5f0)',
            svgGradient: ['#c9a9e9', '#e8d5f2']
        },
        peach: {
            gradient: 'linear-gradient(135deg, #ffcccb, #ffd4d4)',
            svgGradient: ['#ffcccb', '#ffe0df']
        },
        mint: {
            gradient: 'linear-gradient(135deg, #b8e6e1, #c4f0eb)',
            svgGradient: ['#b8e6e1', '#d0f5f0']
        },
        rose: {
            gradient: 'linear-gradient(135deg, #ffb6c1, #ffc7cc)',
            svgGradient: ['#ffb6c1', '#ffd6da']
        },
        sky: {
            gradient: 'linear-gradient(135deg, #a8d8ea, #b8e2f2)',
            svgGradient: ['#a8d8ea', '#c8ecf7']
        },
        honey: {
            gradient: 'linear-gradient(135deg, #ffd4a3, #ffddb3)',
            svgGradient: ['#ffd4a3', '#ffe6c3']
        },
        cream: {
            gradient: 'linear-gradient(135deg, #fff8e7, #fffbf0)',
            svgGradient: ['#fff8e7', '#fffef8']
        }
    };
    
    colorButtons.forEach(button => {
        button.addEventListener('click', () => {
            colorButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const color = button.getAttribute('data-color');
            const name = button.getAttribute('data-name');
            const desc = button.getAttribute('data-desc');
            
            lampLight.style.opacity = '0';
            
            setTimeout(() => {
                lampLight.style.background = colorMap[color].gradient;
                lampLight.style.boxShadow = `0 0 60px ${colorMap[color].svgGradient[0]}80`;
                
                if (lampSvg) {
                    const gradient = lampSvg.querySelector('#lampGradient');
                    if (gradient) {
                        const stops = gradient.querySelectorAll('stop');
                        if (stops.length >= 2) {
                            stops[0].setAttribute('style', `stop-color:${colorMap[color].svgGradient[0]};stop-opacity:1`);
                            stops[1].setAttribute('style', `stop-color:${colorMap[color].svgGradient[1]};stop-opacity:1`);
                        }
                    }
                }
                
                lampLight.style.opacity = '1';
            }, 400);
            
            colorName.style.opacity = '0';
            colorDesc.style.opacity = '0';
            
            setTimeout(() => {
                colorName.textContent = name;
                colorDesc.textContent = desc;
                colorName.style.opacity = '1';
                colorDesc.style.opacity = '1';
            }, 300);
        });
    });
}

function faqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}
