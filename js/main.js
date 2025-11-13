// Variables globales
let cart = [];

// Elementos del DOM
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const cartCount = document.getElementById('cartCount');
const addToCartButtons = document.querySelectorAll('.btn-add-cart');
const adoptButtons = document.querySelectorAll('.btn-adopt');

// Menu móvil toggle
menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
const navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// Función para agregar al carrito
function addToCart(productName, productPrice) {
    const product = {
        name: productName,
        price: productPrice
    };
    
    cart.push(product);
    updateCartCount();
    showNotification(`${productName} agregado al carrito! 🛒`);
}

// Actualizar contador del carrito
function updateCartCount() {
    cartCount.textContent = cart.length;
    
    // Animación del contador
    cartCount.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
    }, 200);
}

// Mostrar notificación
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Estilos inline para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #9c27b0, #e91e63);
        color: white;
        padding: 20px 30px;
        border-radius: 50px;
        box-shadow: 0 10px 30px rgba(156, 39, 176, 0.4);
        z-index: 2000;
        font-weight: bold;
        animation: slideIn 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}

// Event listeners para botones "Agregar al Carrito"
addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productName = button.getAttribute('data-name');
        const productPrice = parseInt(button.getAttribute('data-price'));
        
        addToCart(productName, productPrice);
        
        // Animación del botón
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
});

// Event listeners para botones de adopción
adoptButtons.forEach(button => {
    button.addEventListener('click', () => {
        const petCard = button.closest('.adoption-card');
        const petName = petCard.querySelector('h3').textContent;
        
        showAdoptionMessage(petName);
        
        // Animación del botón
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 100);
    });
});

// Mostrar mensaje de adopción
function showAdoptionMessage(petName) {
    const message = `¡Gracias por tu interés en adoptar a ${petName}! ❤️\nPronto nos pondremos en contacto contigo.`;
    alert(message);
}

// Smooth scroll para los enlaces de navegación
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

// Animaciones CSS para las notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .cart-count {
        transition: transform 0.2s ease;
    }
`;
document.head.appendChild(style);

// Efecto parallax suave en el scroll (opcional)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Animación de entrada para las tarjetas de productos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Agregar animación a las tarjetas
const cards = document.querySelectorAll('.product-card, .adoption-card');
cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
});

// Animación fadeInUp
const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = `
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInUpStyle);

// Console log de bienvenida
console.log(`
    🐾 PetCare - Tienda de Mascotas 🐾
    Desarrollado por: Alejandra
    Proyecto: Diseño Gráfico
`);

// Ver carrito (funcionalidad adicional)
document.getElementById('cartBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        showNotification('El carrito está vacío 🛒');
    } else {
        let cartMessage = '🛒 Tu Carrito:\n\n';
        let total = 0;
        
        cart.forEach((item, index) => {
            cartMessage += `${index + 1}. ${item.name} - $${item.price.toLocaleString()}\n`;
            total += item.price;
        });
        
        cartMessage += `\n💰 Total: $${total.toLocaleString()}`;
        alert(cartMessage);
    }
});
