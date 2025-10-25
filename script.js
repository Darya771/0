document.addEventListener('DOMContentLoaded', function() {
    
    // Burger Menu
    const burgerBtn = document.getElementById('burgerBtn');
    const nav = document.querySelector('.nav');
    
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Dropdown Menu
    const dropdownTrigger = document.querySelector('.nav__link-with-arrow');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    dropdownTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownMenu.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav__item-with-dropdown')) {
            dropdownMenu.classList.remove('active');
        }
    });

    // Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Accordion
    const accordionBtns = document.querySelectorAll('.accordion-btn');
    
    accordionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const isActive = item.classList.contains('active');

            document.querySelectorAll('.accordion-item').forEach(el => {
                el.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Swiper
    const swiper = new Swiper('.swiper', {
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // Modal
    const modal = document.getElementById('modal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    openModalBtn.addEventListener('click', () => {
        modal.style.display = 'flex';
        document.body.classList.add('no-scroll');
    });
    
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.classList.remove('no-scroll');
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.classList.remove('no-scroll');
        }
    });

    // Cart Functionality
    let cart = [];
    const cartWidget = document.getElementById('cartWidget');
    const cartCount = document.querySelector('.cart-count');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');

    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Add animation
        cartWidget.style.transform = 'scale(1.1)';
        setTimeout(() => {
            cartWidget.style.transform = 'scale(1)';
        }, 300);
    }

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));
            
            // Add to cart
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });
            }
            
            updateCartCount();
            
            // Show confirmation
            btn.textContent = 'Добавлено!';
            btn.style.background = '#28a745';
            setTimeout(() => {
                btn.textContent = 'В корзину';
                btn.style.background = '';
            }, 2000);
        });
    });

    // Cart Widget Click (you can expand this to show cart modal)
    cartWidget.addEventListener('click', () => {
        if (cart.length > 0) {
            alert(`В корзине ${cart.reduce((sum, item) => sum + item.quantity, 0)} товаров на сумму ${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)} ₽`);
        } else {
            alert('Корзина пуста');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Отключаем все интерактивные элементы
    const interactiveElements = [
        '.nav-link', '.dropdown-toggle', '[data-bs-toggle="tab"]',
        '[data-bs-toggle="collapse"]', '[data-bs-toggle="modal"]',
        '.carousel-control-prev', '.carousel-control-next',
        '.carousel-indicators button', '.btn'
    ];
    
    interactiveElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
            });
        });
    });
});
