document.addEventListener("DOMContentLoaded", function() {
    console.log("تم تحميل الملف بنجاح!");

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const leftNav = document.querySelector('.left-nav');


    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            console.log("تم النقر على المنيو!");

            if (window.innerWidth <= 992) {
                let extras = navLinks.querySelector('.mobile-extras');
                if (!extras && leftNav) {
                    extras = document.createElement('div');
                    extras.className = 'mobile-extras';
                    extras.innerHTML = leftNav.innerHTML;
                    navLinks.appendChild(extras);
                }
            }
        });
    }

    
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            console.log("تم الضغط على زر تحميل المزيد");
            
        });
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll('.counter');
    const speed = 100; 

    const startCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        
        
        const increment = target / speed;

        if (count < target) {
            
            counter.innerText = Math.ceil(count + increment);
         
            setTimeout(() => startCounter(counter), 20);
        } else {
            
            counter.innerText = target.toLocaleString(); 
        }
    };

    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                startCounter(counter);
                counterObserver.unobserve(counter); 
            }
        });
    }, { threshold: 1.0 }); 

    counters.forEach(counter => counterObserver.observe(counter));
});
document.addEventListener("DOMContentLoaded", function() {
    
    
    const lzObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('lz-show');
                const innerElements = entry.target.querySelectorAll('.lz-slide-in-right, .lz-slide-in-left');
                innerElements.forEach(el => el.classList.add('lz-show'));
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.lz-trigger').forEach(row => {
        lzObserver.observe(row);
    });

    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.lzrd-flip-card').forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = "all 0.6s ease-out";
        cardObserver.observe(card);
    });

    const learningItems = document.querySelectorAll('.lzrd-step-item');
    const showLearning = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateX(0)";
                }, index * 200);
            }
        });
    }, { threshold: 0.2 });

    learningItems.forEach(item => {
        item.style.opacity = "0";
        item.style.transform = "translateX(50px)";
        item.style.transition = "all 0.6s ease-out";
        showLearning.observe(item);
    });
});


function lzrdCalculate() {
    const serviceSelect = document.getElementById('lzrd-service-select');
    const quantityInput = document.getElementById('lzrd-quantity');
    const resultDiv = document.getElementById('lzrd-calc-result');

    if (!serviceSelect || !quantityInput) return; 

    const servicePrice = parseFloat(serviceSelect.value);
    const quantity = parseInt(quantityInput.value);

    if (servicePrice === 0 || isNaN(servicePrice)) {
        resultDiv.innerText = "يرجى اختيار خدمة أولاً!";
        resultDiv.style.color = "#ff6b6b";
        return;
    }

    const total = servicePrice * quantity;
    resultDiv.innerText = `التكلفة التقديرية: ${total}$`;
    resultDiv.style.color = "#ffd700";
}
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.dz-lab-card-item');
    
    
   
    const sortedCards = Array.from(cards).reverse(); 

    sortedCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('dz-lab-reveal');
        }, index * 200); 
    });
});
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const accordionItem = button.parentElement;

        
        document.querySelectorAll('.accordion-item').forEach(item => {
            if (item !== accordionItem) {
                item.classList.remove('active');
            }
        });

        
        accordionItem.classList.toggle('active');
    });
});
document.addEventListener("DOMContentLoaded", function() {
    
   
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const extraFeatures = document.getElementById('extraFeatures');
    const counterText = document.getElementById('counterText');

    if (loadMoreBtn && extraFeatures) {
        loadMoreBtn.addEventListener('click', function() {
            if (extraFeatures.classList.contains('hidden-container')) {
                extraFeatures.classList.remove('hidden-container');
                this.textContent = 'عرض أقل';
                if (counterText) counterText.style.display = 'none';
            } else {
                extraFeatures.classList.add('hidden-container');
                this.textContent = 'عرض جميع المميزات';
                if (counterText) counterText.style.display = 'block';
            }
        });
    }

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navLinks.classList.toggle('active');
        });

        
        document.addEventListener('click', function(e) {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
            }
        });
    }

   
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordionItem = this.parentElement;
            const isOpen = accordionItem.classList.contains('active');

            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });

            
            if (!isOpen) {
                accordionItem.classList.add('active');
            }
        });
    });

});

document.addEventListener("DOMContentLoaded", function() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const leftNav = document.querySelector('.left-nav');

    if (menuToggle && navLinks && leftNav) { 
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            
            navLinks.classList.toggle('active');

            if (window.innerWidth <= 992) {
                let extras = navLinks.querySelector('.mobile-extras');
                if (!extras) {
                    extras = document.createElement('div');
                    extras.className = 'mobile-extras';
                    extras.innerHTML = leftNav.innerHTML; 
                    navLinks.appendChild(extras);
                }
            }
        });
        

        document.addEventListener('click', function(e) {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
            }
        });
    }
});
document.querySelectorAll('.accordion-header').forEach(button => {
    button.addEventListener('click', () => {
        const accordionItem = button.parentElement;

        document.querySelectorAll('.accordion-item').forEach(item => {
            if (item !== accordionItem) {
                item.classList.remove('active');
            }
        });

        
        accordionItem.classList.toggle('active');
    });
});
