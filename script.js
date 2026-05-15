// Floating CTA - show after scrolling past hero
document.addEventListener('DOMContentLoaded', function() {
    var floatingCta = document.querySelector('.floating-cta');
    var hero = document.querySelector('.hero');

    if (floatingCta && hero) {
        window.addEventListener('scroll', function() {
            var heroBottom = hero.offsetTop + hero.offsetHeight;
            if (window.scrollY > heroBottom) {
                floatingCta.style.display = 'block';
            } else {
                floatingCta.style.display = 'none';
            }
        });
    }

    // Countdown timer in urgency bar
    var urgencyBar = document.querySelector('.urgency-bar p');
    if (urgencyBar) {
        var minutes = 14;
        var seconds = 59;

        setInterval(function() {
            seconds--;
            if (seconds < 0) {
                seconds = 59;
                minutes--;
            }
            if (minutes < 0) {
                minutes = 14;
                seconds = 59;
            }

            var timeStr = (minutes < 10 ? '0' : '') + minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
            urgencyBar.innerHTML = '🔥 <strong>OFERTA ENCERRA EM ' + timeStr + '</strong> — De R$97 por apenas <strong>R$19,90</strong>';
        }, 1000);
    }

    // Smooth scroll for anchor links
    var links = document.querySelectorAll('a[href^="#"]');
    links.forEach(function(link) {
        link.addEventListener('click', function(e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var offset = target.offsetTop - 60;
                window.scrollTo({ top: offset, behavior: 'smooth' });
            }
        });
    });

    // Fade-in animation on scroll
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    var animatedElements = document.querySelectorAll('.offer-card, .testimonial-card, .objection');
    animatedElements.forEach(function(el) {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});
