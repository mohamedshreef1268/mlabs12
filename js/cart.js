// ========================================
// Elite Fashion - Cart JavaScript
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    updateCartSummary();
});

// تحميل عناصر السلة
function loadCartItems() {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    var cartItemsContainer = document.getElementById('cartItems');
    var cartEmpty = document.getElementById('cartEmpty');
    var cartContent = document.getElementById('cartContent');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }
    
    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartContent) cartContent.style.display = 'grid';
    
    var sizeLabel = currentLang === 'ar' ? 'المقاس' : 'Size';
    var colorLabel = currentLang === 'ar' ? 'اللون' : 'Color';
    
    cartItemsContainer.innerHTML = cart.map(function(item, index) {
        return '<div class="cart-item" data-index="' + index + '">' +
            '<div class="cart-item-image">' +
                '<img src="' + item.image + '" alt="' + item.name + '">' +
            '</div>' +
            '<div class="cart-item-info">' +
                '<h3 class="cart-item-name">' + item.name + '</h3>' +
                '<p class="cart-item-price">' + formatPrice(item.price) + '</p>' +
                '<div class="cart-item-options">' +
                    '<span class="cart-item-option">' + sizeLabel + ': ' + item.size + '</span>' +
                    '<span class="cart-item-option">' + colorLabel + ': ' + item.color + '</span>' +
                '</div>' +
                '<div class="quantity-control">' +
                    '<button class="quantity-btn" onclick="updateQuantity(' + index + ', -1)">-</button>' +
                    '<span class="quantity-value">' + item.quantity + '</span>' +
                    '<button class="quantity-btn" onclick="updateQuantity(' + index + ', 1)">+</button>' +
                '</div>' +
            '</div>' +
            '<button class="cart-item-remove" onclick="removeFromCart(' + index + ')">' +
                '<i class="fas fa-trash"></i>' +
            '</button>' +
        '</div>';
    }).join('');
    
    updateCartCount();
}

// تحديث الكمية
function updateQuantity(index, change) {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (cart[index]) {
        cart[index].quantity += change;
        
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartSummary();
    }
}

// حذف منتج من السلة
function removeFromCart(index) {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (confirm(currentLang === 'ar' ? 'هل أنت متأكد من حذف هذا المنتج؟' : 'Are you sure you want to delete this product?')) {
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartSummary();
    }
}

// تحديث ملخص السلة
function updateCartSummary() {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    var subtotal = cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
    
    var shipping = subtotal > 0 ? 50 : 0;
    var total = subtotal + shipping;
    
    var currency = currentLang === 'ar' ? 'ريال' : 'SAR';
    
    var subtotalEl = document.getElementById('subtotal');
    var shippingEl = document.getElementById('shipping');
    var totalEl = document.getElementById('total');
    var itemCountEl = document.getElementById('itemCount');
    
    if (subtotalEl) subtotalEl.textContent = subtotal.toLocaleString() + ' ' + currency;
    if (shippingEl) shippingEl.textContent = subtotal > 0 ? shipping.toLocaleString() + ' ' + currency : (currentLang === 'ar' ? 'مجاني' : 'Free');
    if (totalEl) totalEl.textContent = total.toLocaleString() + ' ' + currency;
    if (itemCountEl) itemCountEl.textContent = cart.reduce(function(sum, item) {
        return sum + item.quantity;
    }, 0);
}

// إتمام الطلب عبر واتساب مع بيانات العميل
function checkout() {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    if (cart.length === 0) {
        alert(currentLang === 'ar' ? 'السلة فارغة! أضف بعض المنتجات أولاً.' : 'Cart is empty! Add some products first.');
        return;
    }
    
    // التحقق من بيانات العميل
    var customerName = document.getElementById('customerName').value.trim();
    var customerPhone = document.getElementById('customerPhone').value.trim();
    var customerGov = document.getElementById('customerGov').value;
    var customerAddress = document.getElementById('customerAddress').value.trim();
    
    if (!customerName) {
        alert(currentLang === 'ar' ? 'من فضلك أدخل اسمك' : 'Please enter your name');
        document.getElementById('customerName').focus();
        return;
    }
    
    if (!customerPhone) {
        alert(currentLang === 'ar' ? 'من فضلك أدخل رقم التليفون' : 'Please enter your phone number');
        document.getElementById('customerPhone').focus();
        return;
    }
    
    if (!customerGov) {
        alert(currentLang === 'ar' ? 'من فضلك اختر المحافظة' : 'Please select governorate');
        document.getElementById('customerGov').focus();
        return;
    }
    
    if (!customerAddress) {
        alert(currentLang === 'ar' ? 'من فضلك أدخل العنوان' : 'Please enter your address');
        document.getElementById('customerAddress').focus();
        return;
    }
    
    var subtotal = cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
    
    var shipping = subtotal > 0 ? 50 : 0;
    var total = subtotal + shipping;
    var currency = currentLang === 'ar' ? 'ريال' : 'SAR';
    
    // إنشاء رسالة الواتساب مع بيانات العميل
    var message = '';
    
    if (currentLang === 'ar') {
        message = '🛒 *طلب جديد من متجر Elite Fashion* %0A%0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '👤 *بيانات العميل:* %0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '👷 الاسم: ' + customerName + ' %0A';
        message += '📱 التليفون: ' + customerPhone + ' %0A';
        message += '🏙️ المحافظة: ' + customerGov + ' %0A';
        message += '📍 العنوان: ' + customerAddress + ' %0A%0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '🛍️ *المنتجات المطلوبة:* %0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
    } else {
        message = '🛒 *New Order from Elite Fashion* %0A%0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '👤 *Customer Information:* %0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '👷 Name: ' + customerName + ' %0A';
        message += '📱 Phone: ' + customerPhone + ' %0A';
        message += '🏙️ Governorate: ' + customerGov + ' %0A';
        message += '📍 Address: ' + customerAddress + ' %0A%0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '🛍️ *Products:* %0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
    }
    
    cart.forEach(function(item, index) {
        message += '%0A' + (index + 1) + '. ' + item.name + ' %0A';
        message += '   📏 ' + (currentLang === 'ar' ? 'المقاس' : 'Size') + ': ' + item.size + ' %0A';
        message += '   🎨 ' + (currentLang === 'ar' ? 'اللون' : 'Color') + ': ' + item.color + ' %0A';
        message += '   🔢 ' + (currentLang === 'ar' ? 'الكمية' : 'Quantity') + ': ' + item.quantity + ' %0A';
        message += '   💰 ' + (currentLang === 'ar' ? 'السعر' : 'Price') + ': ' + (item.price * item.quantity).toLocaleString() + ' ' + currency + ' %0A';
        message += '   🖼️ ' + (currentLang === 'ar' ? 'الصورة' : 'Image') + ': ' + item.image + ' %0A';
        message += '────────────────────────────────%0A';
    });
    
    message += '%0A';
    if (currentLang === 'ar') {
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '💵 *الإجمالي:* ' + total.toLocaleString() + ' ' + currency + ' %0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += 'شكراً لطلبك من Elite Fashion! 🛍️%0A';
        message += 'سيتواصل معك المندوب قريباً ✅';
    } else {
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += '💵 *Total:* ' + total.toLocaleString() + ' ' + currency + ' %0A';
        message += '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A';
        message += 'Thank you for your order from Elite Fashion! 🛍️%0A';
        message += 'Our representative will contact you soon ✅';
    }
    
    // رقم الواتساب
    var phone = '201018626468';
    var whatsappUrl = 'https://wa.me/' + phone + '?text=' + message;
    
    window.open(whatsappUrl, '_blank');
}

// تنسيق السعر
function formatPrice(price) {
    var currency = currentLang === 'ar' ? 'ريال' : 'SAR';
    return price.toLocaleString() + ' ' + currency;
}

// تحديث عداد السلة
function updateCartCount() {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    var cartCountElements = document.querySelectorAll('.cart-count');
    
    cartCountElements.forEach(function(count) {
        var totalItems = cart.reduce(function(sum, item) {
            return sum + item.quantity;
        }, 0);
        count.textContent = totalItems;
        count.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// البحث في السلة
function searchInCart(query) {
    var cart = JSON.parse(localStorage.getItem('cart') || '[]');
    var filtered = cart.filter(function(item) {
        return item.name.toLowerCase().indexOf(query.toLowerCase()) !== -1;
    });
    
    return filtered;
}

// متغير اللغة
var currentLang = localStorage.getItem('siteLanguage') || 'ar';
