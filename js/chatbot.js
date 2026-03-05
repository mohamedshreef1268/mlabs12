// ========================================
// Elite Fashion - Smart Chatbot AI with Voice
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initChatbot();
});

// متغيرات الدردشة
var chatToggle = null;
var chatWindow = null;
var chatMessages = null;
var chatInput = null;
var chatSend = null;
var isChatOpen = false;
var currentLanguage = 'ar'; // اللغة الافتراضية عربية
var voiceEnabled = true; // الصوت مفعل افتراضياً

// تهيئة الدردشة
function initChatbot() {
    chatToggle = document.getElementById('chatToggle');
    chatWindow = document.getElementById('chatWindow');
    chatMessages = document.getElementById('chatMessages');
    chatInput = document.getElementById('chatInput');
    chatSend = document.getElementById('chatSend');
    
    // تحميل اللغة المحفوظة
    var savedLang = localStorage.getItem('chatbotLanguage');
    if (savedLang) {
        currentLanguage = savedLang;
    }
    
    // تحميل إعداد الصوت
    var savedVoice = localStorage.getItem('chatbotVoice');
    if (savedVoice !== null) {
        voiceEnabled = savedVoice === 'true';
    }
    
    if (!chatToggle || !chatWindow) return;
    
    // فتح/إغلاق الدردشة
    chatToggle.addEventListener('click', toggleChat);
    
    var chatClose = document.getElementById('chatClose');
    if (chatClose) {
        chatClose.addEventListener('click', toggleChat);
    }
    
    // إرسال الرسالة
    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // رسالة الترحيب
    setTimeout(function() {
        var welcomeMsg = getWelcomeMessage();
        addBotMessage(welcomeMsg);
        showQuickActions();
        speak(welcomeMsg);
    }, 1500);
}

// الحصول على رسالة الترحيب حسب اللغة
function getWelcomeMessage() {
    if (currentLanguage === 'en') {
        return 'Welcome to Elite Fashion! I am Elite, your smart assistant. How can I help you today?';
    }
    return 'مرحباً بك في متجر Elite Fashion! انا إيليت مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟';
}

// تبديل حالة الدردشة
function toggleChat() {
    isChatOpen = !isChatOpen;
    
    if (chatWindow) {
        chatWindow.classList.toggle('active', isChatOpen);
    }
    
    if (chatToggle) {
        chatToggle.classList.toggle('active', isChatOpen);
    }
    
    if (isChatOpen && chatInput) {
        setTimeout(function() {
            chatInput.focus();
        }, 300);
    }
}

// إرسال رسالة
function sendMessage() {
    if (!chatInput || !chatMessages) return;
    
    var message = chatInput.value.trim();
    if (!message) return;
    
    // إضافة رسالة المستخدم
    addUserMessage(message);
    chatInput.value = '';
    
    // إظهار مؤشر الكتابة
    showTypingIndicator();
    
    // معالجة الرسالة والإجابة
    setTimeout(function() {
        removeTypingIndicator();
        var response = processMessage(message);
        addBotMessage(response);
        speak(response);
    }, 1500);
}

// إضافة رسالة المستخدم
function addUserMessage(message) {
    if (!chatMessages) return;
    
    var messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.innerHTML = '<p>' + message + '</p><span class="message-time">' + getTime() + '</span>';
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// إضافة رسالة البوت
function addBotMessage(message) {
    if (!chatMessages) return;
    
    var messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = '<p>' + message.replace(/\n/g, '<br>') + '</p><span class="message-time">' + getTime() + '</span>';
    
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// إظهار مؤشر الكتابة
function showTypingIndicator() {
    if (!chatMessages) return;
    
    var typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
}

// إزالة مؤشر الكتابة
function removeTypingIndicator() {
    var typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// إظهار الإجراءات السريعة
function showQuickActions() {
    if (!chatMessages) return;
    
    var actionsDiv = document.createElement('div');
    actionsDiv.className = 'quick-actions';
    
    if (currentLanguage === 'en') {
        actionsDiv.innerHTML = 
            '<button class="quick-btn" onclick="quickReply(\'products\')">Products</button>' +
            '<button class="quick-btn" onclick="quickReply(\'prices\')">Prices</button>' +
            '<button class="quick-btn" onclick="quickReply(\'delivery\')">Delivery</button>' +
            '<button class="quick-btn" onclick="quickReply(\'buy\')">How to Buy</button>';
    } else {
        actionsDiv.innerHTML = 
            '<button class="quick-btn" onclick="quickReply(\'منتجات\')">المنتجات</button>' +
            '<button class="quick-btn" onclick="quickReply(\'اسعار\')">الأسعار</button>' +
            '<button class="quick-btn" onclick="quickReply(\'توصيل\')">التوصيل</button>' +
            '<button class="quick-btn" onclick="quickReply(\'شراء\')">الشراء</button>';
    }
    
    chatMessages.appendChild(actionsDiv);
    scrollToBottom();
}

// رد سريع
function quickReply(topic) {
    var response = processMessage(topic);
    addBotMessage(response);
    speak(response);
}

// التحدث بالصوت
function speak(text) {
    if (!voiceEnabled) return;
    
    // إيقاف أي كلام سابق
    window.speechSynthesis.cancel();
    
    var utterance = new SpeechSynthesisUtterance();
    
    // إزالة الرموز من النص
    var cleanText = text.replace(/[^\w\s]/g, '');
    utterance.text = cleanText;
    
    // اختيار اللغة
    if (currentLanguage === 'en') {
        utterance.lang = 'en-US';
    } else {
        utterance.lang = 'ar-SA';
    }
    
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    window.speechSynthesis.speak(utterance);
}

// معالجة الرسالة
function processMessage(message) {
    var lowerMessage = message.toLowerCase();
    var response = '';
    
    // ترحيب
    if (lowerMessage.indexOf('مرحبا') !== -1 || lowerMessage.indexOf('اهلا') !== -1 || lowerMessage.indexOf('hello') !== -1 || lowerMessage.indexOf('hi') !== -1) {
        if (currentLanguage === 'en') {
            response = 'Welcome! We are happy to have you at Elite Fashion. How can I help you?';
        } else {
            response = 'أهلاً وسهلاً بك! يسعدنا تواجدك في متجر Elite Fashion. كيف يمكنني مساعدتك؟';
        }
    }
    // منتجات
    else if (lowerMessage.indexOf('product') !== -1 || lowerMessage.indexOf('منتج') !== -1 || lowerMessage.indexOf('ملابس') !== -1) {
        if (currentLanguage === 'en') {
            response = 'We offer: For Men - Suits, Shirts, Pants. For Women - Dresses, Blouses, Abayas. For Kids - Baby clothes, Kids wear.';
        } else {
            response = 'نقدم: للرجال - بدلات، قمصان، بناطيل. للنساء - فساتين، بلايز، عبايات. للأطفال - ملابس رضع، ملابس أطفال.';
        }
    }
    // أسعار
    else if (lowerMessage.indexOf('سعر') !== -1 || lowerMessage.indexOf('price') !== -1 || lowerMessage.indexOf('اسعار') !== -1) {
        if (currentLanguage === 'en') {
            response = 'Our prices: Men Suits 1500-3000 SAR, Men Shirts 150-400 SAR, Women Dresses 300-1200 SAR, Kids 50-450 SAR.';
        } else {
            response = 'أسعارنا: البدلات الرجالية 1500-3000 ريال، القمصان 150-400 ريال، الفساتين 300-1200 ريال، أطفال 50-450 ريال.';
        }
    }
    // توصيل
    else if (lowerMessage.indexOf('توصيل') !== -1 || lowerMessage.indexOf('delivery') !== -1) {
        if (currentLanguage === 'en') {
            response = 'Free delivery for orders over 500 SAR. Regular delivery 50 SAR. Time 3-7 days.';
        } else {
            response = 'توصيل مجاني للطلبات فوق 500 ريال. التوصيل العادي 50 ريال. الوقت 3-7 أيام.';
        }
    }
    // شراء
    else if (lowerMessage.indexOf('شراء') !== -1 || lowerMessage.indexOf('buy') !== -1 || lowerMessage.indexOf('طلب') !== -1) {
        if (currentLanguage === 'en') {
            response = 'How to buy: 1-Browse products 2-Add to cart 3-Enter details 4-Confirm via WhatsApp.';
        } else {
            response = 'طريقة الشراء: 1-تصفح المنتجات 2-أضف للسلة 3-أدخل البيانات 4-أكد عبر الواتساب.';
        }
    }
    // إرجاع
    else if (lowerMessage.indexOf('ارجاع') !== -1 || lowerMessage.indexOf('return') !== -1) {
        if (currentLanguage === 'en') {
            response = 'Free return within 14 days. Products must be unused.';
        } else {
            response = 'إرجاع مجاني خلال 14 يوم. يجب أن تكون المنتجات غير مستخدمة.';
        }
    }
    // تواصل
    else if (lowerMessage.indexOf('تواصل') !== -1 || lowerMessage.indexOf('contact') !== -1 || lowerMessage.indexOf('whatsapp') !== -1) {
        if (currentLanguage === 'en') {
            response = 'WhatsApp: +966 55 000 0000. Phone: 920000000. We are available 24/7.';
        } else {
            response = 'واتساب: +966 55 000 0000. هاتف: 920000000. نحن متاحون 24/7.';
        }
    }
    // تغيير اللغة للعربي
    else if (lowerMessage.indexOf('عربي') !== -1 || lowerMessage.indexOf('arabic') !== -1) {
        currentLanguage = 'ar';
        localStorage.setItem('chatbotLanguage', 'ar');
        response = 'تم تغيير اللغة للعربية!';
    }
    // تغيير اللغة للأنجليزي
    else if (lowerMessage.indexOf('english') !== -1 || lowerMessage.indexOf('انجليزي') !== -1) {
        currentLanguage = 'en';
        localStorage.setItem('chatbotLanguage', 'en');
        response = 'Language changed to English!';
    }
    // إيقاف الصوت
    else if (lowerMessage.indexOf('stop') !== -1 || lowerMessage.indexOf('صمت') !== -1 || lowerMessage.indexOf('كتم') !== -1) {
        voiceEnabled = false;
        localStorage.setItem('chatbotVoice', 'false');
        window.speechSynthesis.cancel();
        response = currentLanguage === 'en' ? 'Voice disabled.' : 'تم إيقاف الصوت.';
    }
    // تشغيل الصوت
    else if (lowerMessage.indexOf('voice') !== -1 || lowerMessage.indexOf('صوت') !== -1) {
        voiceEnabled = true;
        localStorage.setItem('chatbotVoice', 'true');
        response = currentLanguage === 'en' ? 'Voice enabled!' : 'تم تفعيل الصوت!';
    }
    // رسالة افتراضية
    else {
        if (currentLanguage === 'en') {
            response = 'I can help you with: Products, Prices, Delivery, How to Buy, Returns. What would you like to know?';
        } else {
            response = 'يمكنني مساعدتك في: المنتجات، الأسعار، التوصيل، طريقة الشراء، الإرجاع. ماذا تريد أن تعرف؟';
        }
    }
    
    return response;
}

// التمرير للأسفل
function scrollToBottom() {
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// الحصول على الوقت
function getTime() {
    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var ampm = hours >= 12 ? 'م' : 'ص';
    hours = hours % 12;
    hours = hours ? hours : 12;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    return hours + ':' + minutes + ' ' + ampm;
}

// دوال عامة
window.quickReply = quickReply;
