document.addEventListener('DOMContentLoaded', function() {

    const filterButtons = document.querySelectorAll('.filter-btn');
    const roteiros = document.querySelectorAll('.roteiro-detalhado');

    if (filterButtons.length > 0 && roteiros.length > 0) {

        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                roteiros.forEach(roteiro => {
                    if (filter === 'all') {
                        roteiro.style.display = '';
                        return;
                    }

                    const badgeAttr = (roteiro.getAttribute('data-badge') || '').toLowerCase();
                    const hasClass = roteiro.classList.contains(filter);

                    if (badgeAttr === filter || hasClass) {
                        roteiro.style.display = '';
                    } else {
                        roteiro.style.display = 'none';
                    }
                });
            });
        });
    }


    const smoothScrollLinks = document.querySelectorAll('a.footer-link[href^="#"]');

    smoothScrollLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault(); 
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});
