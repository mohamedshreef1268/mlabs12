// ========================================
// Elite Fashion - Main JavaScript (Optimized)
// ========================================

// Faster DOM ready
document.addEventListener('DOMContentLoaded',function(){initHeader();initMobileMenu();initScrollAnimations();initContactForm();updateCartCount();});

// Header scroll effect
function initHeader(){var h=document.querySelector('.header');if(h){window.addEventListener('scroll',function(){h.classList.toggle('scrolled',window.scrollY>50);});}}

// Mobile menu
function initMobileMenu(){var t=document.querySelector('.menu-toggle'),n=document.querySelector('.nav-menu');if(t&&n){t.addEventListener('click',function(){n.classList.toggle('active');t.classList.toggle('active');});}}

// Scroll animations (optimized)
function initScrollAnimations(){var o={threshold:0.1,rootMargin:'0px 0px -50px 0px'};var s=new IntersectionObserver(function(e){e.forEach(function(t){if(t.isIntersecting){t.target.classList.add('animate-in');s.unobserve(t.target);}});o},o);document.querySelectorAll('.category-card, .product-card, .feature-box, .contact-item').forEach(function(el){el.style.opacity='0';el.style.transform='translateY(30px)';el.style.transition='opacity 0.4s ease, transform 0.4s ease';s.observe(el);});}

// Contact form
function initContactForm(){var f=document.getElementById('contactForm');if(f){f.addEventListener('submit',function(e){e.preventDefault();var d={name:document.getElementById('name').value,email:document.getElementById('email').value,phone:document.getElementById('phone').value,message:document.getElementById('message').value,date:new Date().toISOString()};var m=JSON.parse(localStorage.getItem('contactMessages')||'[]');m.push(d);localStorage.setItem('contactMessages',JSON.stringify(m));alert('شكراً لك! تم إرسال رسالتك بنجاح.');f.reset();});}}

// Add to cart
function addToCart(id,name,price,img,size,color,qty){qty=qty||1;var c=JSON.parse(localStorage.getItem('cart')||'[]');var i=c.find(function(x){return x.id===id&&x.size===size&&x.color===color});if(i){i.quantity+=qty;}else{c.push({id:id,name:name,price:price,image:img,size:size,color:color,quantity:qty});}localStorage.setItem('cart',JSON.stringify(c));updateCartCount();showNotification('تم إضافة المنتج للسلة!');}

// Update cart count
function updateCartCount(){var c=JSON.parse(localStorage.getItem('cart')||'[]');document.querySelectorAll('.cart-count').forEach(function(el){var t=c.reduce(function(s,x){return s+x.quantity},0);el.textContent=t;el.style.display=t>0?'flex':'none';});}

// Notification
function showNotification(msg){var n=document.createElement('div');n.innerHTML='<div style="position:fixed;top:100px;left:50%;transform:translateX(-50%);background:#ff6b35;color:#fff;padding:15px 30px;border-radius:10px;z-index:10000;font-weight:600;animation:slideIn 0.3s ease forwards;"><i class="fas fa-check-circle" style="margin-left:10px;"></i> '+msg+'</div>';document.body.appendChild(n);setTimeout(function(){n.remove();},2500);}

// Filter products
function filterProducts(cat){var ps=document.querySelectorAll('.product-card');document.querySelectorAll('.tab-btn').forEach(function(b){b.classList.toggle('active',b.dataset.category===cat);});ps.forEach(function(p){p.style.display=cat==='all'||p.dataset.category===cat?'block':'none';});}

// Wishlist
function addToWishlist(id){var w=JSON.parse(localStorage.getItem('wishlist')||'[]');if(w.indexOf(id)===-1){w.push(id);localStorage.setItem('wishlist',JSON.stringify(w));showNotification('تمت الإضافة للمفضلة!');}else{showNotification('موجود في المفضلة');}}

// Add CSS animations
var s=document.createElement('style');s.textContent='@keyframes fadeInUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}@keyframes slideIn{from{opacity:0;transform:translateX(-50%)translateY(-20px)}to{opacity:1;transform:translateX(-50%)translateY(0)}}.animate-in{animation:fadeInUp 0.5s ease forwards}.product-card{opacity:0;transform:translateY(30px)}.product-card.animate-in{opacity:1;transform:translateY(0)}';document.head.appendChild(s);
