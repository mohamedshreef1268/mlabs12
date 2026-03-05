// ========================================
// بيانات المنتجات - Elite Fashion
// ========================================

// الطريقة الأولى: استخدام بيانات مباشرة (الحالية)
// لو حابب تعدل المنتجات، غير البيانات في下面的

const products = {
    men: [
        {
            id: 1,
            name: "بدلة رجالية فاخرة",
            price: 2500,
            image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
            category: "men",
            description: "بدلة رجالية فاخرة عالية الجودة",
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: ["أسود", "كحلي", "رمادي"]
        },
        {
            id: 2,
            name: "قميص رجالي قطن",
            price: 280,
            image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400",
            category: "men",
            description: "قميص رجالي 100% قطن",
            sizes: ["S", "M", "L", "XL"],
            colors: ["أبيض", "أزرق", "بيج"]
        },
        {
            id: 3,
            name: "بنطال رجالي كلاسيك",
            price: 380,
            image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400",
            category: "men",
            description: "بنطال رجالي كلاسيك أنيق",
            sizes: ["30", "32", "34", "36"],
            colors: ["أسود", "كحلي", "رمادي"]
        },
        {
            id: 4,
            name: "جاكيت جينز رجالي",
            price: 650,
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
            category: "men",
            description: "جاكيت جينز رجالي عصري",
            sizes: ["S", "M", "L", "XL"],
            colors: ["أزرق داكن", "أزرق فاتح"]
        },
        {
            id: 5,
            name: "معطف رجالي شتوي",
            price: 1200,
            image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400",
            category: "men",
            description: "معطف رجالي شتوي دافئ",
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: ["أسود", "بني", "رمادي"]
        },
        {
            id: 6,
            name: "حزام جلدي رجالي",
            price: 180,
            image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=400",
            category: "men",
            description: "حزام جلدي طبيعي فاخر",
            sizes: ["S", "M", "L", "XL"],
            colors: ["أسود", "بني", "كحلي"]
        }
    ],
    women: [
        {
            id: 7,
            name: "فستان سهرة فاخر",
            price: 980,
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
            category: "women",
            description: "فستان سهرة فاخر للمناسبات",
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: ["أحمر", "أسود", "ذهبي", "فضي"]
        },
        {
            id: 8,
            name: "بلايز حرير نسائية",
            price: 320,
            image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400",
            category: "women",
            description: "بلايز حرير طبيعي أنيقة",
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: ["أبيض", "وردي", "أزرق", "بيج"]
        },
        {
            id: 9,
            name: "تنورة شياويه",
            price: 250,
            image: "https://images.unsplash.com/photo-1583496661160-fb5886a0edd8?w=400",
            category: "women",
            description: "تنورة شياويه أنيقة للعيد",
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: ["وردي", "أزرق", "بني", "أسود"]
        },
        {
            id: 10,
            name: "عباية فاخرة",
            price: 580,
            image: "https://images.unsplash.com/photo-1589363360147-4eb2503fb429?w=400",
            category: "women",
            description: "عباية فاخرة بأشكال متنوعة",
            sizes: ["S", "M", "L", "XL"],
            colors: ["أسود", "كحلي", "بني", "رمادي"]
        },
        {
            id: 11,
            name: "حجاب حرير",
            price: 120,
            image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=400",
            category: "women",
            description: "حجاب حرير طبيعي ناعم",
            sizes: ["ONE SIZE"],
            colors: ["أسود", "بني", "رمادي", "أزرق", "وردي"]
        },
        {
            id: 12,
            name: "فستان كاجوال",
            price: 420,
            image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
            category: "women",
            description: "فستان كاجوال أنيق للاستخدام اليومي",
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: ["أزرق", "بني", "أخضر", "أسود"]
        }
    ],
    kids: [
        {
            id: 13,
            name: "ملابس رضيع قطيفة",
            price: 150,
            image: "https://images.unsplash.com/photo-1522771753035-0a1524aaad94?w=400",
            category: "kids",
            description: "طقم ملابس رضيع قطيفة ناعمة",
            sizes: ["0-3M", "3-6M", "6-12M"],
            colors: ["أصفر", "وردي", "أزرق", "أخضر"]
        },
        {
            id: 14,
            name: "ملابس طفل صيفي",
            price: 180,
            image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=400",
            category: "kids",
            description: "طقم ملابس صيفي للأطفال",
            sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
            colors: ["أحمر", "أزرق", "أخضر", "برتقالي"]
        },
        {
            id: 15,
            name: "جاكيت أطفال شتوي",
            price: 350,
            image: "https://images.unsplash.com/photo-1519238360175-92440156d10f?w=400",
            category: "kids",
            description: "جاكيت أطفال شتوي دافئ",
            sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
            colors: ["أحمر", "أزرق", "أسود", "بني"]
        },
        {
            id: 16,
            name: "حذاء أطفال رياضي",
            price: 220,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
            category: "kids",
            description: "حذاء أطفال رياضي مريح",
            sizes: ["28", "29", "30", "31", "32", "33", "34"],
            colors: ["أحمر", "أزرق", "أسود", "أبيض"]
        },
        {
            id: 17,
            name: "فستان طفل",
            price: 200,
            image: "https://images.unsplash.com/photo-1619085093907-4c53f5bc8883?w=400",
            category: "kids",
            description: "فستان أطفال أنيق للعيد",
            sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
            colors: ["وردي", "أحمر", "بنفسجي", "أبيض"]
        },
        {
            id: 18,
            name: "بدلة طفل كلاسيك",
            price: 450,
            image: "https://images.unsplash.com/photo-1507680434567-5739c80be1ac?w=400",
            category: "kids",
            description: "بدلة أطفال كلاسيكية للأناقة",
            sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-12Y"],
            colors: ["أسود", "كحلي", "رمادي"]
        }
    ]
};

// ========================================
// طريقة إضافة منتج جديد:
// ========================================
//
// في قسم men أو women أو kids:
// أضف:
// {
//     id: 19,           ← رقم جديد
//     name: "اسم المنتج",
//     price: 500,       ← السعر
//     image: "رابط الصورة",
//     category: "men",  ← أو women أو kids
//     description: "وصف المنتج",
//     sizes: ["S", "M", "L"],
//     colors: ["أحمر", "أزرق"]
// }
//

if (typeof module !== 'undefined' && module.exports) {
    module.exports = products;
}
