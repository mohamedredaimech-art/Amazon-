// بيانات المنتجات
const products = [
    {
        id: 1,
        name: "هاتف ذكي - أحدث موديل",
        price: 2499,
        image: "phone.jpg",
        category: "إلكترونيات"
    },
    {
        id: 2,
        name: "سماعات لاسلكية",
        price: 599,
        image: "headphones.jpg",
        category: "إلكترونيات"
    },
    {
        id: 3,
        name: "ساعة ذكية",
        price: 899,
        image: "smartwatch.jpg",
        category: "إلكترونيات"
    },
    {
        id: 4,
        name: "حقيبة ظهر",
        price: 199,
        image: "backpack.jpg",
        category: "موضة"
    },
    {
        id: 5,
        name: "لعبة أطفال تعليمية",
        price: 149,
        image: "toy.jpg",
        category: "ألعاب"
    },
    {
        id: 6,
        name: "جهاز لابتوب",
        price: 3499,
        image: "laptop.jpg",
        category: "إلكترونيات"
    },
    {
        id: 7,
        name: "مكنسة كهربائية",
        price: 799,
        image: "vacuum.jpg",
        category: "منزل"
    },
    {
        id: 8,
        name: "أحذية رياضية",
        price: 299,
        image: "shoes.jpg",
        category: "موضة"
    }
];

// عرض المنتجات في الصفحة
function displayProducts() {
    const productContainer = document.querySelector('.product-container');
    productContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <div class="price">${product.price} ر.س</div>
            <button onclick="addToCart(${product.id})">أضف إلى السلة</button>
        `;
        
        productContainer.appendChild(productCard);
    });
}

// إضافة منتج إلى السلة
let cartItems = [];
let cartCount = 0;

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cartItems.push(product);
        cartCount++;
        updateCartCount();
        alert(`تم إضافة ${product.name} إلى السلة`);
    }
}

// تحديث عدد العناصر في السلة
function updateCartCount() {
    const cartCountElement = document.querySelector('.cart-count');
    cartCountElement.textContent = cartCount;
}

// شريط التمرير للهيرو
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slider img');

function showSlide(n) {
    slides.forEach(slide => {
        slide.style.display = 'none';
    });
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].style.display = 'block';
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
    updateCartCount();
    
    // تهيئة شريط التمرير
    if (slides.length > 0) {
        showSlide(0);
        
        // الأزرار
        document.querySelector('.slider-next').addEventListener('click', nextSlide);
        document.querySelector('.slider-prev').addEventListener('click', prevSlide);
        
        // التمرير التلقائي كل 5 ثواني
        setInterval(nextSlide, 5000);
    }
});