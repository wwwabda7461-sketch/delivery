// --- Exhaustive Data: 6 Restaurants and Full Menus ---

// صور الطعام حسب التصنيف
const foodImages = {
    "لحوم": [
        "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1610057099443-fde6c99a7675?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1602253057119-44d745d9b860?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=200&q=80"
    ],
    "دجاج": [
        "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=200&q=80"
    ],
    "بحري": [
        "https://images.unsplash.com/photo-1615141982883-c7da0e698b0b?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?auto=format&fit=crop&w=200&q=80"
    ],
    "بروست": [
        "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1585325701165-351af679e600?auto=format&fit=crop&w=200&q=80"
    ],
    "إيدامات": [
        "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=200&q=80"
    ],
    "يمني": [
        "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=200&q=80"
    ],
    "مشروبات": [
        "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?auto=format&fit=crop&w=200&q=80"
    ],
    "حلويات": [
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=200&q=80"
    ],
    "مقبلات": [
        "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1576506542790-51244b486a6b?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=200&q=80"
    ],
    "أرز": [
        "https://images.unsplash.com/photo-1596560548464-f010549b84d7?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?auto=format&fit=crop&w=200&q=80"
    ],
    "أطباق رئيسية": [
        "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=200&q=80"
    ],
    "خبز": [
        "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=200&q=80",
        "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=200&q=80"
    ]
};

function getFoodImage(category, index) {
    const images = foodImages[category] || foodImages["أطباق رئيسية"];
    return images[index % images.length];
}

let restaurants = JSON.parse(localStorage.getItem('adeneats_restaurants')) || [
    {
        id: 1,
        name: "مطعم المراسيم",
        location: "المنصورة - جولة كالتكس",
        mapsLink: "https://www.google.com/maps/search/?api=1&query=مطعم+المراسيم+عدن+كالتكس",
        rating: "4.8",
        logo: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=150&q=80",
        image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=600&q=80",
        menu: [
            // لحوم
            { id: 101, category: "لحوم", name: "مندي لحم نفر", desc: "لحم مندي طازج مع الرز الحضرمي", price: 4000 },
            { id: 102, category: "لحوم", name: "مندي لحم نصف تيس", desc: "نصف تيس مندي مع الرز", price: 25000 },
            { id: 103, category: "لحوم", name: "حنيذ لحم نفر", desc: "لحم حنيذ بلدي محمر", price: 4500 },
            { id: 104, category: "لحوم", name: "مدفون لحم نفر", desc: "لحم مدفون بالطريقة التقليدية", price: 4500 },
            { id: 105, category: "لحوم", name: "برمة لحم", desc: "لحم مطبوخ في البرمة الحجرية مع المرق", price: 4000 },
            { id: 106, category: "لحوم", name: "مقلقل لحم", desc: "لحم مقطع محمر مع البصل والطماطم", price: 3000 },
            // دجاج
            { id: 107, category: "دجاج", name: "مظبي دجاج", desc: "نصف دجاجة مظبي على الحجر", price: 2500 },
            { id: 108, category: "دجاج", name: "مندي دجاج", desc: "نصف دجاجة مندي مع الرز", price: 2500 },
            { id: 109, category: "دجاج", name: "مضغوط دجاج", desc: "نصف دجاجة مضغوط بالبهارات", price: 2500 },
            { id: 110, category: "دجاج", name: "دجاج شواية", desc: "نصف دجاجة مشوية على الفحم", price: 2500 },
            // بحري
            { id: 111, category: "بحري", name: "سمك ديرك مقلي", desc: "شرائح ديرك طازجة مقلية", price: 3500 },
            { id: 112, category: "بحري", name: "صيد طفاية", desc: "سمك طفاية على الطريقة العدنية", price: 3000 },
            { id: 113, category: "بحري", name: "سمك مشوي", desc: "سمك طازج مشوي على الفحم", price: 3500 },
            // إيدامات
            { id: 114, category: "إيدامات", name: "فحسة لحم", desc: "فحسة لحم في المدرة تفور", price: 2500 },
            { id: 115, category: "إيدامات", name: "سلتة", desc: "سلتة خضار وحلبة يمنية", price: 1500 },
            { id: 116, category: "إيدامات", name: "شفوت", desc: "شفوت يمني باللحوح والزبادي", price: 1000 },
            // مشروبات وعصائر
            { id: 117, category: "مشروبات", name: "لبن بالفستق", desc: "لبن طازج ومبرد بالفستق الحلبي", price: 700 },
            { id: 118, category: "مشروبات", name: "لبن سادة", desc: "لبن طبيعي بارد", price: 400 },
            { id: 119, category: "مشروبات", name: "عصير مانجو", desc: "مانجو طبيعي طازج", price: 800 },
            { id: 120, category: "مشروبات", name: "عصير برتقال", desc: "برتقال طبيعي معصور", price: 700 },
            { id: 121, category: "مشروبات", name: "عصير كوكتيل", desc: "مزيج فواكه طازجة", price: 800 },
            { id: 122, category: "مشروبات", name: "عصير ليمون بالنعناع", desc: "ليمون منعش بالنعناع الطازج", price: 500 },
            { id: 123, category: "مشروبات", name: "عصير جوافة", desc: "جوافة طبيعية بالحليب", price: 700 },
            { id: 124, category: "مشروبات", name: "شاي عدني", desc: "شاي بالحليب والهيل", price: 300 },
            { id: 125, category: "مشروبات", name: "قهوة يمنية", desc: "قهوة بن يمني أصيل", price: 400 },
            { id: 126, category: "مشروبات", name: "مشروب غازي", desc: "بيبسي / كولا / سفن أب", price: 300 },
            { id: 127, category: "مشروبات", name: "ماء معدني", desc: "عبوة ماء بارد", price: 200 },
            // حلويات
            { id: 128, category: "حلويات", name: "كنافة بالقشطة", desc: "كنافة ساخنة مع القشطة", price: 1500 },
            { id: 129, category: "حلويات", name: "آيس كريم", desc: "آيس كريم بنكهات متعددة", price: 500 }
        ]
    },
    {
        id: 2,
        name: "مطاعم شواطئ عدن",
        location: "المنصورة - ريمي",
        mapsLink: "https://www.google.com/maps/search/?api=1&query=مطاعم+شواطئ+عدن+ريمي",
        rating: "4.6",
        logo: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=150&q=80",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
        menu: [
            // بروست
            { id: 201, category: "بروست", name: "بروست عادي 4 قطع", desc: "4 قطع بروست مع البطاطس والمثومة", price: 2500 },
            { id: 202, category: "بروست", name: "بروست حراق 4 قطع", desc: "4 قطع بروست مبهر حار", price: 2700 },
            { id: 203, category: "بروست", name: "بروست 8 قطع عائلي", desc: "وجبة عائلية 8 قطع مع سلطة وبطاطس", price: 4500 },
            { id: 204, category: "بروست", name: "مسحب دجاج", desc: "شرائح دجاج مسحب مقرمشة", price: 2500 },
            { id: 205, category: "بروست", name: "ناجتس دجاج", desc: "10 قطع ناجتس مقرمشة", price: 2000 },
            // يمني
            { id: 206, category: "يمني", name: "عقدة لحم", desc: "عقدة لحم بلدي مع المرق", price: 3000 },
            { id: 207, category: "يمني", name: "عقدة دجاج", desc: "عقدة دجاج مع الخضار والمرق", price: 2000 },
            { id: 208, category: "يمني", name: "فحسة لحم", desc: "فحسة لحم بلدي في المدرة تفور", price: 2500 },
            { id: 209, category: "يمني", name: "سلتة يمنية", desc: "سلتة خضار وحلبة أصلية", price: 1500 },
            { id: 210, category: "يمني", name: "كبدة بلدي", desc: "كبدة لحم مقلية بالبصل والبهارات", price: 2000 },
            // دجاج
            { id: 211, category: "دجاج", name: "دجاج شواية", desc: "نصف دجاجة محمرة في الشواية", price: 2500 },
            { id: 212, category: "دجاج", name: "مندي دجاج", desc: "نصف دجاجة مندي مع الرز", price: 2500 },
            // بحري
            { id: 213, category: "بحري", name: "سمك مشوي", desc: "سمك طازج مشوي على الفحم", price: 3000 },
            { id: 214, category: "بحري", name: "سمك مقلي", desc: "سمك مقرمش مع الرز", price: 3000 },
            { id: 215, category: "بحري", name: "جمبري مقلي", desc: "جمبري مقرمش مع البطاطس", price: 3500 },
            // مشروبات
            { id: 216, category: "مشروبات", name: "عصير ليمون نعناع", desc: "ليمون طازج بالنعناع", price: 500 },
            { id: 217, category: "مشروبات", name: "عصير مانجو", desc: "مانجو طبيعي طازج", price: 800 },
            { id: 218, category: "مشروبات", name: "عصير فراولة", desc: "فراولة طبيعية بالحليب", price: 800 },
            { id: 219, category: "مشروبات", name: "عصير أفوكادو", desc: "أفوكادو كريمي بالحليب والعسل", price: 1000 },
            { id: 220, category: "مشروبات", name: "عصير جوافة", desc: "جوافة طبيعية بالحليب", price: 700 },
            { id: 221, category: "مشروبات", name: "عصير موز بالحليب", desc: "ميلك شيك موز طبيعي", price: 700 },
            { id: 222, category: "مشروبات", name: "شاي عدني", desc: "شاي بالحليب والهيل", price: 300 },
            { id: 223, category: "مشروبات", name: "مشروب غازي", desc: "بيبسي / كولا / ميراندا", price: 300 },
            { id: 224, category: "مشروبات", name: "ماء معدني", desc: "عبوة ماء بارد", price: 200 },
            // حلويات
            { id: 225, category: "حلويات", name: "بسبوسة", desc: "بسبوسة يمنية طازجة", price: 800 },
            { id: 226, category: "حلويات", name: "كنافة", desc: "كنافة بالجبن والقشطة", price: 1500 }
        ]
    },
    {
        id: 3,
        name: "مطعم أمواج الشرق",
        location: "عدن",
        mapsLink: "https://www.google.com/maps/search/?api=1&query=مطعم+امواج+الشرق+عدن",
        rating: "4.5",
        logo: "https://images.unsplash.com/photo-1590846406792-0adc7f928f1e?auto=format&fit=crop&w=150&q=80",
        image: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=600&q=80",
        menu: [
            // لحوم
            { id: 301, category: "لحوم", name: "زربيان لحم", desc: "زربيان عدني أصيل باللحم البلدي", price: 3500 },
            { id: 302, category: "لحوم", name: "مقلقل لحم", desc: "لحم مقطّع ومحمر مع البصل والطماطم", price: 3000 },
            { id: 303, category: "لحوم", name: "مندي لحم", desc: "مندي لحم بلدي مع الرز", price: 4000 },
            { id: 304, category: "لحوم", name: "حنيذ لحم", desc: "حنيذ لحم يمني أصيل", price: 4500 },
            // دجاج
            { id: 305, category: "دجاج", name: "زربيان دجاج", desc: "زربيان دجاج بالطريقة العدنية", price: 2500 },
            { id: 306, category: "دجاج", name: "كبسة دجاج", desc: "كبسة دجاج مع خلطة خاصة", price: 2500 },
            { id: 307, category: "دجاج", name: "مظبي دجاج", desc: "نصف دجاجة مظبي", price: 2500 },
            // بحري
            { id: 308, category: "بحري", name: "جمبري مشوي", desc: "جمبري مشوي على الجريل", price: 4000 },
            { id: 309, category: "بحري", name: "سمك ديرك مقلي", desc: "شريحة سمك ديرك مقلية", price: 3500 },
            { id: 310, category: "بحري", name: "سمك مشوي", desc: "سمك طازج مشوي", price: 3500 },
            { id: 311, category: "بحري", name: "شربة بحرية", desc: "شربة فواكه البحر الساخنة", price: 1500 },
            // مقبلات
            { id: 312, category: "مقبلات", name: "شفوت", desc: "شفوت يمني باللحوح والزبادي", price: 800 },
            { id: 313, category: "مقبلات", name: "سحاوق", desc: "سحاوق يمني حار", price: 300 },
            { id: 314, category: "مقبلات", name: "سحاوق بالجبن", desc: "سحاوق مع جبنة بيضاء", price: 600 },
            { id: 315, category: "مقبلات", name: "سلطة خضراء", desc: "سلطة طازجة مشكلة", price: 500 },
            { id: 316, category: "مقبلات", name: "حمص بالطحينة", desc: "حمص كريمي مع طحينة وزيت زيتون", price: 600 },
            // مشروبات
            { id: 317, category: "مشروبات", name: "عصير مانجو", desc: "مانجو طازج مكثف", price: 800 },
            { id: 318, category: "مشروبات", name: "عصير فراولة بالحليب", desc: "ميلك شيك فراولة", price: 800 },
            { id: 319, category: "مشروبات", name: "عصير برتقال", desc: "برتقال طبيعي معصور", price: 700 },
            { id: 320, category: "مشروبات", name: "عصير تفاح", desc: "تفاح طبيعي طازج", price: 700 },
            { id: 321, category: "مشروبات", name: "عصير كوكتيل", desc: "مزيج فواكه طازجة", price: 800 },
            { id: 322, category: "مشروبات", name: "لبن سادة", desc: "لبن بارد طبيعي", price: 400 },
            { id: 323, category: "مشروبات", name: "شاي عدني", desc: "شاي بالحليب والهيل", price: 300 },
            { id: 324, category: "مشروبات", name: "مشروب غازي", desc: "بيبسي / كولا / سفن أب", price: 300 }
        ]
    },
    {
        id: 4,
        name: "مطعم الشراع",
        location: "كريتر - صيرة",
        mapsLink: "https://www.google.com/maps/search/?api=1&query=مطعم+الشراع+صيرة+عدن",
        rating: "4.9",
        logo: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=150&q=80",
        image: "https://images.unsplash.com/photo-1615141982883-c7da0e698b0b?auto=format&fit=crop&w=600&q=80",
        menu: [
            // بحري (تخصص المطعم الرئيسي)
            { id: 401, category: "بحري", name: "سمك ديرك مقلي", desc: "شرائح ديرك طازج من بحر صيرة", price: 3500 },
            { id: 402, category: "بحري", name: "صيد طفاية", desc: "صيد طفاية بالطماطم والبهارات العدنية", price: 3000 },
            { id: 403, category: "بحري", name: "سمك جحش مشوي", desc: "سمكة كاملة مشوية في التنور", price: 4000 },
            { id: 404, category: "بحري", name: "سمك ثمد مشوي", desc: "سمك ثمد محمر في الجمر", price: 3000 },
            { id: 405, category: "بحري", name: "سمك كنعد مشوي", desc: "شريحة كنعد مشوية فاخرة", price: 5000 },
            { id: 406, category: "بحري", name: "سمك هامور مقلي", desc: "شريحة هامور طازجة مقلية", price: 4000 },
            { id: 407, category: "بحري", name: "جمبري مقلي", desc: "جمبري مقرمش مع البطاطس", price: 3500 },
            { id: 408, category: "بحري", name: "جمبري مشوي", desc: "جمبري مشوي مع التتبيلة الخاصة", price: 4000 },
            { id: 409, category: "بحري", name: "حبّار مقلي", desc: "حلقات حبّار مقرمشة", price: 3000 },
            { id: 410, category: "بحري", name: "مقلاية بحرية مشكلة", desc: "تشكيلة من الجمبري والحبار والسمك", price: 5000 },
            // أرز ومرافقات
            { id: 411, category: "أرز", name: "رز صيادية", desc: "رز صيادية بني متبل بخلاصة السمك", price: 1000 },
            { id: 412, category: "أرز", name: "رز أبيض سادة", desc: "رز أبيض مفلفل", price: 500 },
            { id: 413, category: "مقبلات", name: "شربة جمبري", desc: "شربة بحرية دافئة بالجمبري", price: 1500 },
            { id: 414, category: "مقبلات", name: "سلطة خضراء", desc: "سلطة طازجة مشكلة", price: 500 },
            { id: 415, category: "مقبلات", name: "مثومة", desc: "صوص ثوم كريمي", price: 200 },
            // مشروبات
            { id: 416, category: "مشروبات", name: "عصير ليمون", desc: "ليمون طبيعي طازج ومنعش", price: 500 },
            { id: 417, category: "مشروبات", name: "عصير كوكتيل", desc: "عصير فواكه طازجة مشكل", price: 800 },
            { id: 418, category: "مشروبات", name: "عصير مانجو", desc: "مانجو طبيعي طازج", price: 800 },
            { id: 419, category: "مشروبات", name: "عصير برتقال", desc: "برتقال طبيعي معصور", price: 700 },
            { id: 420, category: "مشروبات", name: "عصير جزر", desc: "جزر طبيعي طازج", price: 600 },
            { id: 421, category: "مشروبات", name: "شاي عدني", desc: "شاي أحمر مع الحليب والهيل", price: 300 },
            { id: 422, category: "مشروبات", name: "مشروب غازي", desc: "بيبسي / كولا / سفن أب", price: 300 },
            { id: 423, category: "مشروبات", name: "ماء معدني", desc: "عبوة ماء بارد", price: 200 }
        ]
    },
    {
        id: 5,
        name: "مطعم سدة",
        location: "عدن",
        mapsLink: "https://www.google.com/maps/search/?api=1&query=مطعم+سدة+عدن",
        rating: "4.7",
        logo: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=150&q=80",
        image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=600&q=80",
        menu: [
            // لحوم
            { id: 501, category: "لحوم", name: "مدفون لحم نفر", desc: "لحم بلدي مدفون يذوب بالفم", price: 4500 },
            { id: 502, category: "لحوم", name: "مندي لحم نفر", desc: "مندي لحم بنكهة السدة الفريدة", price: 4000 },
            { id: 503, category: "لحوم", name: "حنيذ لحم نفر", desc: "حنيذ لحم مميز", price: 4500 },
            { id: 504, category: "لحوم", name: "مقلقل لحم", desc: "قطع لحم محمرة مع الخضار", price: 3000 },
            // دجاج
            { id: 505, category: "دجاج", name: "مندي دجاج", desc: "نصف دجاجة مندي", price: 2500 },
            { id: 506, category: "دجاج", name: "مظبي دجاج", desc: "نصف دجاجة مظبي مقرمش", price: 2500 },
            { id: 507, category: "دجاج", name: "مضغوط دجاج", desc: "نصف دجاجة مضغوط", price: 2500 },
            { id: 508, category: "دجاج", name: "دجاج شواية", desc: "نصف دجاجة مشوية", price: 2500 },
            // إيدامات
            { id: 509, category: "إيدامات", name: "فحسة لحم", desc: "فحسة لحم طازج في المدرة", price: 2500 },
            { id: 510, category: "إيدامات", name: "سلتة يمنية", desc: "سلتة بالخضار والحلبة", price: 1500 },
            { id: 511, category: "إيدامات", name: "عقدة لحم", desc: "عقدة لحم بلدي مع المرق", price: 3000 },
            { id: 512, category: "إيدامات", name: "كبدة بلدي", desc: "كبدة مقلية بالبصل", price: 2000 },
            // أرز
            { id: 513, category: "أرز", name: "رز بخاري", desc: "رز بخاري بالجزر والزبيب", price: 800 },
            { id: 514, category: "أرز", name: "رز شعبي", desc: "رز يمني سادة", price: 500 },
            // حلويات
            { id: 515, category: "حلويات", name: "عريكة ملكي", desc: "عريكة ملكي بالقشطة والعسل والمكسرات", price: 1500 },
            { id: 516, category: "حلويات", name: "معصوب عادي", desc: "معصوب بالموز والقشطة", price: 1200 },
            { id: 517, category: "حلويات", name: "معصوب ملكي", desc: "معصوب فاخر بالعسل والمكسرات", price: 1800 },
            { id: 518, category: "حلويات", name: "بنت الصحن", desc: "بنت الصحن مع العسل والسمن", price: 2000 },
            // مشروبات
            { id: 519, category: "مشروبات", name: "لبن سادة", desc: "لبن طازج ومبرد", price: 400 },
            { id: 520, category: "مشروبات", name: "لبن بالفستق", desc: "لبن بالفستق الحلبي", price: 700 },
            { id: 521, category: "مشروبات", name: "عصير مانجو", desc: "مانجو طبيعي طازج", price: 800 },
            { id: 522, category: "مشروبات", name: "عصير فراولة", desc: "فراولة طبيعية بالحليب", price: 800 },
            { id: 523, category: "مشروبات", name: "عصير موز بالحليب", desc: "ميلك شيك موز", price: 700 },
            { id: 524, category: "مشروبات", name: "عصير أناناس", desc: "أناناس طبيعي طازج", price: 800 },
            { id: 525, category: "مشروبات", name: "شاي عدني", desc: "شاي بالحليب والهيل", price: 300 },
            { id: 526, category: "مشروبات", name: "قهوة يمنية", desc: "قهوة بن يمني أصيل", price: 400 },
            { id: 527, category: "مشروبات", name: "مشروب غازي", desc: "بيبسي / كولا / ميراندا", price: 300 }
        ]
    },
    {
        id: 6,
        name: "المطعم الهندي",
        location: "خورمكسر - الخور",
        mapsLink: "https://www.google.com/maps/search/?api=1&query=المطعم+الهندي+خورمكسر+عدن",
        rating: "4.4",
        logo: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=150&q=80",
        image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
        menu: [
            // أطباق رئيسية
            { id: 601, category: "أطباق رئيسية", name: "برياني دجاج", desc: "برياني هندي بالدجاج والبهارات", price: 2500 },
            { id: 602, category: "أطباق رئيسية", name: "برياني لحم", desc: "برياني هندي باللحم البلدي", price: 3500 },
            { id: 603, category: "أطباق رئيسية", name: "برياني جمبري", desc: "برياني هندي بالجمبري الطازج", price: 4000 },
            { id: 604, category: "أطباق رئيسية", name: "تكا مسالا دجاج", desc: "قطع دجاج بصلصة المسالا الكريمية", price: 3000 },
            { id: 605, category: "أطباق رئيسية", name: "بتر تشيكن", desc: "دجاج بالزبدة والصلصة الهندية الشهيرة", price: 3000 },
            { id: 606, category: "أطباق رئيسية", name: "تندوري دجاج", desc: "نصف دجاجة مشوية تندوري بالبهارات", price: 3000 },
            { id: 607, category: "أطباق رئيسية", name: "كباب لحم", desc: "كباب لحم مشوي على الفحم", price: 2500 },
            { id: 608, category: "أطباق رئيسية", name: "سيخ كباب", desc: "أسياخ لحم مفروم مشوية", price: 2500 },
            { id: 609, category: "أطباق رئيسية", name: "تكا دجاج مشوي", desc: "قطع دجاج متبلة ومشوية على الفحم", price: 2500 },
            { id: 610, category: "أطباق رئيسية", name: "كاري لحم", desc: "لحم بصلصة الكاري الهندية", price: 3000 },
            { id: 611, category: "أطباق رئيسية", name: "كاري دجاج", desc: "دجاج بصلصة الكاري", price: 2500 },
            { id: 612, category: "أطباق رئيسية", name: "كاري جمبري", desc: "جمبري بصلصة الكاري الحارة", price: 4000 },
            // مقبلات
            { id: 613, category: "مقبلات", name: "سمبوسة لحم (5 قطع)", desc: "سمبوسة محشوة لحم مفروم", price: 800 },
            { id: 614, category: "مقبلات", name: "سمبوسة خضار (5 قطع)", desc: "سمبوسة محشوة خضار", price: 600 },
            { id: 615, category: "مقبلات", name: "باكورة بصل", desc: "حلقات بصل مقرمشة هندية", price: 500 },
            { id: 616, category: "مقبلات", name: "دال شوربة", desc: "شوربة عدس هندية بالكمون", price: 800 },
            { id: 617, category: "مقبلات", name: "تشاتني نعناع", desc: "صوص نعناع هندي", price: 200 },
            { id: 618, category: "مقبلات", name: "رايتا", desc: "زبادي بالخيار والنعناع", price: 400 },
            // خبز هندي
            { id: 619, category: "خبز", name: "نان عادي", desc: "خبز نان هندي طازج من التنور", price: 300 },
            { id: 620, category: "خبز", name: "نان بالثوم", desc: "خبز نان بالثوم والزبدة", price: 400 },
            { id: 621, category: "خبز", name: "نان بالجبن", desc: "خبز نان محشو بالجبنة", price: 500 },
            { id: 622, category: "خبز", name: "روتي", desc: "خبز هندي رقيق كامل القمح", price: 200 },
            { id: 623, category: "خبز", name: "براتا", desc: "خبز هندي مقلي مقرمش", price: 300 },
            // أرز
            { id: 624, category: "أرز", name: "رز بسمتي سادة", desc: "رز بسمتي طويل الحبة", price: 500 },
            { id: 625, category: "أرز", name: "رز زعفران", desc: "رز بسمتي بالزعفران والمكسرات", price: 800 },
            // مشروبات
            { id: 626, category: "مشروبات", name: "لسي مانجو", desc: "مشروب هندي بالمانجو والزبادي", price: 800 },
            { id: 627, category: "مشروبات", name: "لسي سادة", desc: "مشروب زبادي هندي منعش", price: 500 },
            { id: 628, category: "مشروبات", name: "شاي كرك", desc: "شاي كرك هندي بالهيل والزعفران", price: 400 },
            { id: 629, category: "مشروبات", name: "شاي ماسالا", desc: "شاي هندي مبهر بالقرفة والزنجبيل", price: 400 },
            { id: 630, category: "مشروبات", name: "عصير ليمون هندي", desc: "ليمون بالنعناع والزنجبيل", price: 500 },
            { id: 631, category: "مشروبات", name: "عصير مانجو", desc: "مانجو طبيعي هندي", price: 800 },
            { id: 632, category: "مشروبات", name: "مشروب غازي", desc: "بيبسي / كولا / سفن أب", price: 300 },
            { id: 633, category: "مشروبات", name: "ماء معدني", desc: "عبوة ماء بارد", price: 200 },
            // حلويات
            { id: 634, category: "حلويات", name: "جلاب جامون", desc: "كرات حلوى هندية بشراب السكر", price: 800 },
            { id: 635, category: "حلويات", name: "خير (أرز بالحليب)", desc: "حلوى أرز هندية بالحليب والهيل", price: 700 },
            { id: 636, category: "حلويات", name: "كولفي", desc: "آيس كريم هندي بالفستق والهيل", price: 600 }
        ]
    }
];

let cart = [];
let currentRestaurant = null;
let currentCategory = 'الكل';
let userLocationLink = '';
let userDevicePreference = 'mobile'; // Default to mobile

// --- DOM Elements ---
const splashScreen = document.getElementById('splashScreen');
const homeView = document.getElementById('homeView');
const menuView = document.getElementById('menuView');
const checkoutView = document.getElementById('checkoutView');
const restaurantsGrid = document.getElementById('restaurantsGrid');
const menuGrid = document.getElementById('menuGrid');
const menuFilters = document.getElementById('menuFilters');
const resHeader = document.getElementById('resHeader');
const goHomeBtn = document.getElementById('goHomeBtn');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const backToCartBtn = document.getElementById('backToCartBtn');
const goToCheckoutBtn = document.getElementById('goToCheckoutBtn');

const themeToggleBtn = document.getElementById('themeToggleBtn');
const timeText = document.getElementById('timeText');
const dateText = document.getElementById('dateText');

const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

const customerNameInput = document.getElementById('customerName');
const customerPhoneInput = document.getElementById('customerPhone');
const customerAddressInput = document.getElementById('customerAddress');
const paymentMethodSelect = document.getElementById('paymentMethod');

const getLocationBtn = document.getElementById('getLocationBtn');
const locationStatus = document.getElementById('locationStatus');

const toast = document.getElementById('toast');
const searchInput = document.getElementById('searchRes');

const selectMobileBtn = document.getElementById('selectMobileBtn');
const selectWebBtn = document.getElementById('selectWebBtn');

// --- Validation Logic ---
function validateCheckoutForm() {
    const name = customerNameInput.value.trim();
    const phone = customerPhoneInput.value.trim();
    const address = customerAddressInput.value.trim();
    const payment = paymentMethodSelect.value;
    
    if (name && phone && address && payment && userLocationLink) {
        checkoutBtn.disabled = false;
        checkoutBtn.style.opacity = '1';
        checkoutBtn.style.cursor = 'pointer';
    } else {
        checkoutBtn.disabled = true;
        checkoutBtn.style.opacity = '0.5';
        checkoutBtn.style.cursor = 'not-allowed';
    }
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Restrict name to Arabic/English letters and spaces only
    customerNameInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^a-zA-Z\u0600-\u06FF\s]/g, '');
        validateCheckoutForm();
    });

    // Restrict phone to numbers only
    customerPhoneInput.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
        validateCheckoutForm();
    });

    [customerAddressInput, paymentMethodSelect].forEach(el => {
        el.addEventListener('input', validateCheckoutForm);
        el.addEventListener('change', validateCheckoutForm);
    });

    const hideSplashScreen = () => {
        splashScreen.style.opacity = '0';
        setTimeout(() => { 
            splashScreen.style.visibility = 'hidden'; 
            document.getElementById('exchangeRatesBanner').style.display = 'block';
            fetchAndDisplayExchangeRates();
        }, 800);
    };

    if (selectMobileBtn && selectWebBtn) {
        selectMobileBtn.addEventListener('click', () => {
            userDevicePreference = 'mobile';
            const grid = document.getElementById('restaurantsGrid');
            if(grid) grid.style.gridTemplateColumns = '1fr';
            hideSplashScreen();
        });
        selectWebBtn.addEventListener('click', () => {
            userDevicePreference = 'web';
            hideSplashScreen();
        });
    } else {
        setTimeout(hideSplashScreen, 2500);
    }

    const savedTheme = localStorage.getItem('adeneats_theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    updateClock();
    setInterval(updateClock, 1000);
    renderRestaurants(restaurants);
});

// --- Theme Toggle ---
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeToggleBtn.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem('adeneats_theme', isDark ? 'dark' : 'light');
});

// --- Live Clock ---
function updateClock() {
    const now = new Date();
    timeText.innerText = now.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    dateText.innerText = now.toLocaleDateString('ar-EG', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

// --- Dynamic Exchange Rates ---
async function fetchAndDisplayExchangeRates() {
    try {
        const response = await fetch('https://api.allorigins.win/get?url=' + encodeURIComponent('https://ye-rial.com/aden/'));
        if (!response.ok) throw new Error('Network response error');
        const data = await response.json();
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(data.contents, 'text/html');
        
        let usdBuy = '1554', usdSell = '1562';
        let sarBuy = '410', sarSell = '413';
        let aedBuy = '...', aedSell = '...';

        const rows = Array.from(doc.querySelectorAll('tr'));
        rows.forEach(row => {
            const text = row.innerText;
            const cells = Array.from(row.querySelectorAll('td, th')).map(td => {
                const val = td.innerText.trim().replace(/[^\d\.]/g, '');
                return val ? Math.floor(parseFloat(val)).toString() : '';
            });
            const numbers = cells.filter(n => n.length >= 3);
            if (numbers.length >= 2) {
                if (text.includes('دولار')) {
                    usdBuy = numbers[0];
                    usdSell = numbers[1];
                }
                if (text.includes('سعودي')) {
                    sarBuy = numbers[0];
                    sarSell = numbers[1];
                }
                if (text.includes('اماراتي') || text.includes('إماراتي')) {
                    aedBuy = numbers[0];
                    aedSell = numbers[1];
                }
            }
        });

        const ticker = document.querySelector('.ticker');
        if (ticker) {
            ticker.innerHTML = `
                <span class="ticker-item"><i class="fa-solid fa-money-bill-wave"></i> السعودي: شراء ${sarBuy} | بيع ${sarSell}</span>
                <span class="ticker-item"><i class="fa-solid fa-dollar-sign"></i> الدولار: شراء ${usdBuy} | بيع ${usdSell}</span>
                <span class="ticker-item"><i class="fa-solid fa-money-bill-wave"></i> السعودي: شراء ${sarBuy} | بيع ${sarSell}</span>
                <span class="ticker-item"><i class="fa-solid fa-dollar-sign"></i> الدولار: شراء ${usdBuy} | بيع ${usdSell}</span>
                <span class="ticker-item"><i class="fa-solid fa-money-bill-wave"></i> السعودي: شراء ${sarBuy} | بيع ${sarSell}</span>
                <span class="ticker-item"><i class="fa-solid fa-dollar-sign"></i> الدولار: شراء ${usdBuy} | بيع ${usdSell}</span>
            `;
        }
    } catch (error) {
        console.error('Failed to fetch exchange rates:', error);
    }
}

// --- Location & Time Estimation ---
function estimateDeliveryTime(resLocation, customerArea) {
    if (!resLocation || !customerArea) return "حدد منطقتك لحساب الوقت";
    
    let resArea = "";
    if (resLocation.includes("المنصورة") || resLocation.includes("ريمي") || resLocation.includes("كالتكس")) resArea = "المنصورة";
    else if (resLocation.includes("خورمكسر") || resLocation.includes("العريش") || resLocation.includes("اكتوبر")) resArea = "خورمكسر";
    else if (resLocation.includes("كريتر") || resLocation.includes("الطويلة")) resArea = "كريتر";
    else if (resLocation.includes("المعلا")) resArea = "المعلا";
    else if (resLocation.includes("التواهي")) resArea = "التواهي";
    else if (resLocation.includes("الشيخ عثمان") || resLocation.includes("الممدارة")) resArea = "الشيخ عثمان";
    else if (resLocation.includes("إنماء")) resArea = "إنماء";
    else if (resLocation.includes("الشعب")) resArea = "الشعب";
    else if (resLocation.includes("البريقة") || resLocation.includes("صلاح الدين")) resArea = "البريقة";
    else if (resLocation.includes("دار سعد")) resArea = "دار سعد";
    else return "30 - 45 دقيقة"; 

    if (resArea === customerArea) return "15 - 25 دقيقة";
    
    const map = {
        "المنصورة": {"الشيخ عثمان": "20-30", "إنماء": "20-30", "خورمكسر": "30-40", "كريتر": "40-50", "المعلا": "35-45", "التواهي": "40-50", "الشعب": "35-45", "البريقة": "45-60"},
        "خورمكسر": {"كريتر": "20-30", "المعلا": "20-30", "المنصورة": "30-40", "الشيخ عثمان": "35-45", "التواهي": "25-35", "إنماء": "40-50", "الشعب": "50-60", "البريقة": "60-70"},
        "كريتر": {"المعلا": "15-25", "التواهي": "25-35", "خورمكسر": "20-30", "المنصورة": "40-50", "الشيخ عثمان": "45-55"},
        "المعلا": {"كريتر": "15-25", "التواهي": "15-25", "خورمكسر": "20-30", "المنصورة": "35-45", "الشيخ عثمان": "40-50"}
    };

    if (map[resArea] && map[resArea][customerArea]) return map[resArea][customerArea] + " دقيقة";
    if (map[customerArea] && map[customerArea][resArea]) return map[customerArea][resArea] + " دقيقة";

    return "30 - 50 دقيقة";
}

if(document.getElementById('userAreaSelect')) {
    const userAreaSelect = document.getElementById('userAreaSelect');
    localStorage.removeItem('adeneats_userArea');
    userAreaSelect.value = '';
    userAreaSelect.addEventListener('change', (e) => {
        localStorage.setItem('adeneats_userArea', e.target.value);
        if(window.restaurants) renderRestaurants(restaurants);
    });
}

// --- Render Functions ---
function renderRestaurants(data) {
    restaurantsGrid.innerHTML = '';
    if (data.length === 0) {
        restaurantsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-size: 1.2rem; padding: 60px 0;">لم يتم العثور على مطاعم مطابقة.</p>';
        return;
    }
    data.forEach(res => {
        const estTime = estimateDeliveryTime(res.location, localStorage.getItem('adeneats_userArea') || '');
        const card = document.createElement('div');
        card.className = 'restaurant-card';
        card.innerHTML = `
            <img src="${res.image}" class="res-img" alt="${res.name}">
            <div class="res-overlay">
                <div class="res-logo-floating">
                    <img src="${res.logo}" alt="شعار ${res.name}">
                </div>
                <div class="res-info">
                    <h3>${res.name}</h3>
                    <div class="res-meta">
                        <p><i class="fa-solid fa-location-dot"></i> ${res.location}</p>
                        <p><i class="fa-solid fa-clock"></i> ${estTime}</p>
                        <p><i class="fa-solid fa-star"></i> ${res.rating}</p>
                    </div>
                </div>
            </div>
        `;
        card.addEventListener('click', () => openRestaurantMenu(res));
        restaurantsGrid.appendChild(card);
    });
}

function openRestaurantMenu(res) {
    currentRestaurant = res;
    currentCategory = 'الكل';
    homeView.classList.remove('active');
    checkoutView.classList.remove('active');
    menuView.classList.add('active');
    window.scrollTo(0, 0);

    resHeader.style.background = `url('${res.image}') center/cover no-repeat`;

    resHeader.innerHTML = `
        <img src="${res.logo}" class="res-header-img" alt="شعار ${res.name}">
        <div class="res-header-info">
            <h2>${res.name}</h2>
            <p><i class="fa-solid fa-star" style="color:#eab308"></i> ${res.rating} • ${res.location}</p>
            <a href="${res.mapsLink}" target="_blank" class="location-btn-header">
                <i class="fa-solid fa-map-location-dot"></i> موقع المطعم
            </a>
        </div>
    `;
    renderMenuFilters(res);
    renderMenuGrid(res.menu);
}

function renderMenuFilters(res) {
    const categories = ['الكل', ...new Set(res.menu.map(item => item.category))];
    menuFilters.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat === currentCategory ? 'active' : ''}`;
        btn.innerText = cat;
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = cat;
            const filteredItems = cat === 'الكل' ? res.menu : res.menu.filter(i => i.category === cat);
            renderMenuGrid(filteredItems);
        });
        menuFilters.appendChild(btn);
    });
}

function renderMenuGrid(items) {
    menuGrid.innerHTML = '';
    if (items.length === 0) {
        menuGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">لا توجد وجبات في هذا التصنيف.</p>';
        return;
    }
    // حساب ترتيب الصور داخل كل تصنيف
    const categoryCounters = {};
    items.forEach(item => {
        const cartItem = cart.find(c => c.itemId === item.id && c.resId === currentRestaurant.id);
        const qty = cartItem ? cartItem.qty : 0;
        
        // حساب رقم الصورة حسب التصنيف
        if (!categoryCounters[item.category]) categoryCounters[item.category] = 0;
        const imgIndex = categoryCounters[item.category];
        categoryCounters[item.category]++;
        const foodImg = getFoodImage(item.category, imgIndex);
        
        const div = document.createElement('div');
        div.className = 'menu-item';
        div.style.display = 'flex';
        div.style.alignItems = 'center';
        div.style.gap = '15px';
        div.innerHTML = `
            <img src="${foodImg}" alt="${item.name}" class="menu-item-img">
            <div class="item-details" style="flex: 1;">
                <h4>${item.name}</h4>
                <p class="item-desc">${item.desc}</p>
                <div class="item-price">${item.price.toLocaleString()} ريال</div>
            </div>
            ${qty > 0 ? `
                <div class="cart-item-controls" style="flex-shrink: 0;">
                    <button class="qty-btn" onclick="updateQtyFromMenu(${currentRestaurant.id}, ${item.id}, -1)">-</button>
                    <span class="item-qty">${qty}</span>
                    <button class="qty-btn" onclick="updateQtyFromMenu(${currentRestaurant.id}, ${item.id}, 1)">+</button>
                </div>
            ` : `
                <div style="display:flex; flex-direction:column; gap:5px; flex-shrink:0;">
                    <button class="add-to-cart-btn" onclick="addToCartFromMenu(${currentRestaurant.id}, ${item.id})" title="إضافة للسلة">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                    <button class="fav-btn" onclick="toggleFavorite(${currentRestaurant.id}, ${item.id})" title="إضافة للمفضلة" style="background:var(--surface-color); color:var(--secondary); border:1px solid var(--border-color); border-radius:50%; width:40px; height:40px; cursor:pointer;">
                        <i class="fa-regular fa-heart" id="fav-icon-${item.id}"></i>
                    </button>
                </div>
            `}
        `;
        menuGrid.appendChild(div);
    });
}

// --- Navigation ---
backToHomeBtn.addEventListener('click', goHome);
goHomeBtn.addEventListener('click', goHome);
function goHome() {
    menuView.classList.remove('active');
    checkoutView.classList.remove('active');
    homeView.classList.add('active');
    resHeader.style.background = '';
    window.scrollTo(0, 0);
    
    if(document.getElementById('userAreaSelect')) {
        document.getElementById('userAreaSelect').value = '';
        localStorage.removeItem('adeneats_userArea');
        renderRestaurants(restaurants);
    }
}

// --- Checkout Navigation ---
goToCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) { alert('السلة فارغة! يرجى إضافة وجبات أولاً.'); return; }
    closeCart();
    homeView.classList.remove('active');
    menuView.classList.remove('active');
    checkoutView.classList.add('active');
    window.scrollTo(0, 0);
});

backToCartBtn.addEventListener('click', () => {
    checkoutView.classList.remove('active');
    if (currentRestaurant) {
        menuView.classList.add('active');
    } else {
        homeView.classList.add('active');
    }
    cartOverlay.classList.add('show'); 
    cartSidebar.classList.add('open');
});

// Back to Restaurants button for admin
const backToRestaurantsBtn = document.getElementById('backToRestaurantsBtn');
backToRestaurantsBtn.addEventListener('click', goHome);

// --- Search ---
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = restaurants.filter(r => r.name.toLowerCase().includes(term));
    renderRestaurants(filtered);
});

// --- Cart Logic ---
window.addToCart = function(resId, itemId) {
    const res = restaurants.find(r => r.id === resId);
    const item = res.menu.find(i => i.id === itemId);
    if (cart.length > 0 && cart[0].resId !== resId) {
        alert('لا يمكنك طلب وجبات من مطعمين مختلفين في نفس السلة. يرجى إفراغ السلة أو إتمام الطلب الحالي.');
        return;
    }
    const existing = cart.find(c => c.itemId === itemId);
    if (existing) { existing.qty += 1; }
    else { cart.push({ resId: res.id, resName: res.name, itemId: item.id, name: item.name, price: item.price, qty: 1 }); }
    updateCartUI();
    showToast(`تمت إضافة ${item.name} للسلة ✓`);
};

window.addToCartFromMenu = function(resId, itemId) {
    addToCart(resId, itemId);
    if (menuView.classList.contains('active')) {
        renderMenuGrid(currentCategory === 'الكل' ? currentRestaurant.menu : currentRestaurant.menu.filter(i => i.category === currentCategory));
    }
};

window.updateQtyFromMenu = function(resId, itemId, change) {
    const existingIndex = cart.findIndex(c => c.itemId === itemId && c.resId === resId);
    if (existingIndex !== -1) {
        if (cart[existingIndex].qty + change > 0) {
            cart[existingIndex].qty += change;
        } else {
            cart.splice(existingIndex, 1);
        }
        updateCartUI();
        if (menuView.classList.contains('active')) {
            renderMenuGrid(currentCategory === 'الكل' ? currentRestaurant.menu : currentRestaurant.menu.filter(i => i.category === currentCategory));
        }
    }
};

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalItems;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div class="empty-cart"><i class="fa-solid fa-bag-shopping"></i><p>سلتك فارغة، أضف وجباتك المفضلة!</p></div>`;
        cartTotal.innerText = '0 ريال';
        return;
    }
    cartItemsContainer.innerHTML = '';
    let totalAmount = 0;
    cart.forEach((item, index) => {
        totalAmount += item.price * item.qty;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info"><h5>${item.name}</h5><div class="cart-item-price">${(item.price * item.qty).toLocaleString()} ريال</div></div>
            <div class="cart-item-controls">
                <button class="remove-btn" onclick="removeItem(${index})"><i class="fa-solid fa-trash-can"></i></button>
                <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                <span class="item-qty">${item.qty}</span>
                <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
            </div>
        `;
        cartItemsContainer.appendChild(div);
    });
    cartTotal.innerText = `${totalAmount.toLocaleString()} ريال`;
}

window.updateQty = function(index, change) {
    if (cart[index].qty + change > 0) { cart[index].qty += change; } else { cart.splice(index, 1); }
    updateCartUI();
    if (menuView.classList.contains('active') && currentRestaurant) {
        renderMenuGrid(currentCategory === 'الكل' ? currentRestaurant.menu : currentRestaurant.menu.filter(i => i.category === currentCategory));
    }
};
window.removeItem = function(index) { 
    cart.splice(index, 1); 
    updateCartUI(); 
    if (menuView.classList.contains('active') && currentRestaurant) {
        renderMenuGrid(currentCategory === 'الكل' ? currentRestaurant.menu : currentRestaurant.menu.filter(i => i.category === currentCategory));
    }
};

// --- Cart UI Toggles ---
cartBtn.addEventListener('click', () => { cartOverlay.classList.add('show'); cartSidebar.classList.add('open'); });
function closeCart() { cartOverlay.classList.remove('show'); cartSidebar.classList.remove('open'); }
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// --- Geolocation ---
getLocationBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        locationStatus.innerText = "عذراً، متصفحك لا يدعم تحديد الموقع.";
        locationStatus.className = "location-status error";
        return;
    }
    locationStatus.innerText = "جاري تحديد موقعك بدقة...";
    locationStatus.className = "location-status";
    getLocationBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري التحديد...';

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;
            userLocationLink = `https://www.google.com/maps?q=${lat},${lng}`;
            locationStatus.innerText = "✅ تم تحديد موقعك بنجاح! سيتم إرفاقه مع الطلب.";
            locationStatus.className = "location-status success";
            getLocationBtn.innerHTML = '<i class="fa-solid fa-check"></i> تم التحديد';
            getLocationBtn.style.background = 'rgba(16, 185, 129, 0.1)';
            getLocationBtn.style.color = '#10b981';
            getLocationBtn.style.borderColor = '#10b981';
            validateCheckoutForm();
        },
        (error) => {
            locationStatus.innerText = "❌ تعذر تحديد الموقع. يرجى تشغيل GPS من إعدادات جهازك.";
            locationStatus.className = "location-status error";
            getLocationBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> تحديد موقعي الحالي تلقائياً';
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
});

// --- Toast ---
function showToast(msg) {
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

// --- Checkout via WhatsApp ---
checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) { alert('السلة فارغة! يرجى إضافة وجبات أولاً.'); return; }

    const name = customerNameInput.value.trim();
    const phone = customerPhoneInput.value.trim();
    const address = customerAddressInput.value.trim();
    const paymentMethod = paymentMethodSelect.value;
    const notesInput = document.getElementById('customerNotes');
    const notes = notesInput ? notesInput.value.trim() : '';

    if (!name || !phone || !address || !paymentMethod || !userLocationLink) {
        return;
    }

    const restaurantName = cart[0].resName;
    let orderText = `*طلب جديد من تطبيق عدن إيتس* 🍔\n`;
    orderText += `*المطعم:* ${restaurantName}\n`;
    orderText += `━━━━━━━━━━━━━━━━━━━\n`;

    let total = 0;
    cart.forEach(item => {
        orderText += `🔸 ${item.name} × ${item.qty} = ${(item.price * item.qty).toLocaleString()} ريال\n`;
        total += item.price * item.qty;
    });

    orderText += `━━━━━━━━━━━━━━━━━━━\n`;
    orderText += `💰 *الإجمالي:* ${total.toLocaleString()} ريال\n`;
    orderText += `💳 *طريقة الدفع:* ${paymentMethod}\n\n`;
    orderText += `👤 *الاسم:* ${name}\n`;
    orderText += `📞 *رقم التواصل:* ${phone}\n`;
    orderText += `📍 *العنوان:* ${address}\n`;
    if (notes) {
        orderText += `📝 *ملاحظات:* ${notes}\n`;
    }
    orderText += `\n🗺️ *موقع الزبون:*\n${userLocationLink}\n`;

    // Generate Invoice HTML
    const invoiceContent = document.getElementById('invoiceContent');
    let invoiceHtml = `<strong>المطعم:</strong> ${restaurantName}<br><br>`;
    cart.forEach(item => {
        invoiceHtml += `🔸 ${item.name} × ${item.qty} = ${(item.price * item.qty).toLocaleString()} ريال<br>`;
    });
    invoiceHtml += `<hr><strong>الإجمالي:</strong> ${total.toLocaleString()} ريال<br>`;
    invoiceHtml += `<strong>طريقة الدفع:</strong> ${paymentMethod}<br>`;
    invoiceHtml += `<strong>الاسم:</strong> ${name}<br>`;
    invoiceHtml += `<strong>العنوان:</strong> ${address}`;
    invoiceContent.innerHTML = invoiceHtml;

    // Show modal
    document.getElementById('invoiceModal').style.display = 'flex';
    
    // Store orderText globally for confirmation button
    window.currentOrderText = orderText;
    window.currentTotal = total;
    window.currentRestaurantName = restaurantName;
    window.currentCustomerName = name;
    window.currentCart = cart.slice();
    window.currentOrderNumber = Date.now();
    
    // Reset stars
    document.querySelectorAll('#ratingStars i').forEach(star => {
        star.classList.remove('fa-solid');
        star.classList.add('fa-regular');
        star.style.color = 'var(--text-muted)';
    });
    window.currentRating = null;
});

// Rating logic
document.querySelectorAll('#ratingStars i').forEach(star => {
    star.addEventListener('click', function() {
        const val = parseInt(this.getAttribute('data-val'));
        window.currentRating = val;
        document.querySelectorAll('#ratingStars i').forEach(s => {
            if (parseInt(s.getAttribute('data-val')) <= val) {
                s.classList.remove('fa-regular');
                s.classList.add('fa-solid');
                s.style.color = '#fbbf24';
            } else {
                s.classList.remove('fa-solid');
                s.classList.add('fa-regular');
                s.style.color = 'var(--text-muted)';
            }
        });
    });
});

document.getElementById('confirmInvoiceBtn').addEventListener('click', () => {
    let finalOrderText = window.currentOrderText;
    if (window.currentRating) {
        finalOrderText += `\n⭐ *تقييم الزبون للخدمة:* ${window.currentRating} نجوم\n`;
    }
    
    // Save to admin local storage
    let adminData = JSON.parse(localStorage.getItem('adeneats_admin')) || {
        dailyOrders: 0, dailyIncome: 0, monthlyOrders: 0, monthlyIncome: 0, ordersHistory: []
    };
    adminData.dailyOrders++;
    adminData.dailyIncome += window.currentTotal;
    adminData.monthlyOrders++;
    adminData.monthlyIncome += window.currentTotal;
    adminData.ordersHistory.push({
        id: window.currentOrderNumber, date: new Date().toLocaleString('ar-EG'),
        restaurant: window.currentRestaurantName, customerName: window.currentCustomerName, total: window.currentTotal, status: 'مكتمل', items: window.currentCart
    });
    localStorage.setItem('adeneats_admin', JSON.stringify(adminData));

    // Send WhatsApp
    const encodedText = encodeURIComponent(finalOrderText);
    const whatsappNumber = "967778933892";
    if (userDevicePreference === 'mobile') {
        window.location.href = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;
    } else {
        window.open(`https://web.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`, '_blank');
    }
    document.getElementById('invoiceModal').style.display = 'none';
    
    // Clear cart
    cart = [];
    updateCartUI();
    goHome();
});


// --- Out of Hours Logic ---
function checkOperatingHours() {
    if (localStorage.getItem('isAdminLoggedIn') === 'true') return;
    if (document.getElementById('adminView').classList.contains('active')) return;
    if (document.getElementById('adminLoginForm').style.display === 'flex') return;

    const now = new Date();
    const hour = now.getHours();
    
    // من 12 منتصف الليل حتى 5 فجراً (0, 1, 2, 3, 4)
    if (hour >= 0 && hour < 5) {
        if (document.getElementById('homeView').classList.contains('active')) {
            const grid = document.getElementById('restaurantsGrid');
            if (grid) grid.style.display = ''; // Keep grid visible
            
            // Add lock class to all restaurant cards
            document.querySelectorAll('.restaurant-card').forEach(card => card.classList.add('locked'));
            
            if (!document.getElementById('nightShiftBanner')) {
                const banner = document.createElement('div');
                banner.id = 'nightShiftBanner';
                banner.style.cssText = 'background: var(--surface-color); padding: 40px 20px; text-align: center; border-radius: 20px; box-shadow: var(--shadow-soft); margin: 20px; border: 2px dashed var(--primary); grid-column: 1/-1;';
                banner.innerHTML = `
                    <i class="fa-solid fa-moon" style="font-size: 4rem; color: var(--primary); margin-bottom: 20px;"></i>
                    <h2 style="font-size: 2rem; margin-bottom: 15px; color: var(--text-main);">خدمة الطلبات الليلية</h2>
                    <p style="font-size: 1.2rem; margin-bottom: 25px; color: var(--text-muted);">المطاعم مغلقة الآن. لكننا جاهزون لتوصيل طلباتكم الضرورية من أي صيدلية أو كافتيريا أو بقالة مفتوحة.</p>
                    <button onclick="window.location.href='https://api.whatsapp.com/send?phone=967778933892&text=' + encodeURIComponent('مرحباً، أريد طلب بعض الأغراض (الطلبات الليلية): ')" style="background: #25D366; color: white; border: none; padding: 15px 30px; border-radius: 50px; font-size: 1.2rem; cursor: pointer; font-weight: bold; box-shadow: 0 5px 15px rgba(37, 211, 102, 0.3);">
                        <i class="fa-brands fa-whatsapp"></i> أرسل طلبك الآن عبر الواتساب
                    </button>
                `;
                const section = document.querySelector('.restaurants-section');
                if (section) section.insertBefore(banner, document.getElementById('restaurantsGrid'));
            } else {
                document.getElementById('nightShiftBanner').style.display = 'block';
            }
        }
        
        const closedView = document.getElementById('closedView');
        if(closedView && closedView.classList.contains('active')) {
            closedView.classList.remove('active');
            document.getElementById('homeView').classList.add('active');
        }
    }
    // من 5 فجراً حتى 6 صباحاً
    else if (hour >= 5 && hour < 6) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        const closedView = document.getElementById('closedView');
        if (closedView) {
            closedView.innerHTML = `
                <i class="fa-solid fa-bed" style="font-size: 5rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                <h2 style="font-size: 2.5rem; margin-bottom: 15px;">التطبيق مغلق حالياً</h2>
                <p style="font-size: 1.5rem; margin-bottom: 30px;">نعتذر منكم، أوقات العمل الرسمية تبدأ من الساعة 6 صباحاً وحتى 12 منتصف الليل. (الطلبات الليلية تتوفر حتى 5 فجراً). نتمنى لكم وقتاً سعيداً!</p>
                <div style="margin-top:40px;">
                    <button onclick="document.getElementById('closedView').classList.remove('active'); document.getElementById('splashScreen').style.display='flex'; document.getElementById('loginSelection').style.display='none'; document.getElementById('adminLoginForm').style.display='flex';" style="background: transparent; color: var(--text-muted); border: none; cursor: pointer; text-decoration: underline;">دخول كمسؤول</button>
                </div>
            `;
            closedView.classList.add('active');
        }
        const splash = document.getElementById('splashScreen');
        if (splash) splash.style.display = 'none';
    } 
    // الأوقات العادية
    else {
        const grid = document.getElementById('restaurantsGrid');
        if (grid) grid.style.display = ''; // Reset display
        
        // Remove lock class from all restaurant cards
        document.querySelectorAll('.restaurant-card').forEach(card => card.classList.remove('locked'));

        const nightBanner = document.getElementById('nightShiftBanner');
        if (nightBanner) nightBanner.style.display = 'none';
    }
}
setInterval(checkOperatingHours, 60000);
setTimeout(checkOperatingHours, 500);

// --- Login Logic ---
if (document.getElementById('customerLoginBtn')) {
    document.getElementById('customerLoginBtn').addEventListener('click', () => {
        document.getElementById('loginSelection').style.display = 'none';
        document.getElementById('deviceSelection').style.display = 'flex';
    });

    document.getElementById('adminLoginBtn').addEventListener('click', () => {
        document.getElementById('loginSelection').style.display = 'none';
        document.getElementById('adminLoginForm').style.display = 'flex';
    });

    document.getElementById('backToLoginSelection').addEventListener('click', () => {
        document.getElementById('adminLoginForm').style.display = 'none';
        document.getElementById('loginSelection').style.display = 'flex';
    });

    document.getElementById('adminSubmitBtn').addEventListener('click', () => {
        const user = document.getElementById('adminUsername').value;
        const pass = document.getElementById('adminPassword').value;
        if (user === 'عبدالله' && pass === '778933892aa') {
            document.getElementById('splashScreen').style.opacity = '0';
            setTimeout(() => { 
                document.getElementById('splashScreen').style.display = 'none'; 
                document.getElementById('exchangeRatesBanner').style.display = 'block';
            }, 800);
            document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
            document.getElementById('adminView').classList.add('active');
            localStorage.setItem('isAdminLoggedIn', 'true');
            renderAdminDashboard();
        } else {
            alert('بيانات الدخول خاطئة!');
        }
    });

    document.getElementById('logoutAdminBtn').addEventListener('click', () => {
        localStorage.removeItem('isAdminLoggedIn');
        location.reload();
    });
}

// --- Admin Dashboard Logic ---
function renderAdminDashboard() {
    let adminData = JSON.parse(localStorage.getItem('adeneats_admin')) || {
        dailyOrders: 0,
        dailyIncome: 0,
        monthlyOrders: 0,
        monthlyIncome: 0,
        ordersHistory: [],
        trash: []
    };
    if(!adminData.trash) adminData.trash = [];

    document.getElementById('adminTotalOrdersDaily').innerText = adminData.dailyOrders;
    document.getElementById('adminTotalIncomeDaily').innerText = adminData.dailyIncome.toLocaleString() + ' ريال';
    document.getElementById('adminTotalOrdersMonthly').innerText = adminData.monthlyOrders;
    document.getElementById('adminTotalIncomeMonthly').innerText = adminData.monthlyIncome.toLocaleString() + ' ريال';

    const historyContainer = document.getElementById('adminOrdersHistory');
    historyContainer.innerHTML = '';
    
    if (adminData.ordersHistory.length === 0) {
        historyContainer.innerHTML = '<p>لا توجد طلبات سابقة.</p>';
    } else {
        // Reverse to show newest first
        [...adminData.ordersHistory].reverse().forEach(order => {
            const div = document.createElement('div');
            div.style.background = 'var(--surface-color)';
            div.style.padding = '15px';
            div.style.borderRadius = '10px';
            div.style.border = '1px solid var(--border-color)';
            
            div.innerHTML = `
                <div style='display:flex; justify-content:space-between; margin-bottom:10px;'>
                    <strong>${order.customerName} - ${order.restaurant}</strong>
                    <span style='color: var(--primary)'>${order.total.toLocaleString()} ريال</span>
                </div>
                <p style='font-size:0.9rem; color:var(--text-muted)'>${order.date}</p>
                <div style='margin-top:10px;'>
                    ${order.status === 'مكتمل' ? 
                        `<button onclick='cancelOrder("${order.id}")' style='background: var(--secondary); color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer;'>إلغاء الطلب (مرتجع)</button>` : 
                        `<span style='color: var(--secondary); font-weight:bold;'>تم إلغاء الطلب</span> <button onclick='deleteOrder("${order.id}")' style='background: #e74c3c; color:white; border:none; padding:5px 10px; border-radius:5px; cursor:pointer; margin-right:10px;'><i class="fa-solid fa-trash"></i> حذف نهائي</button>`
                    }
                </div>
            `;
            historyContainer.appendChild(div);
        });
    }
}

window.cancelOrder = function(orderId) {
    if(!confirm('هل تريد الحذف من القائمه؟ (نعم/لا)')) return;
    
    let adminData = JSON.parse(localStorage.getItem('adeneats_admin'));
    if(!adminData) return;
    
    const orderIndex = adminData.ordersHistory.findIndex(o => o.id.toString() === orderId.toString());
    if(orderIndex > -1 && adminData.ordersHistory[orderIndex].status === 'مكتمل') {
        const order = adminData.ordersHistory[orderIndex];
        order.status = 'ملغي';
        
        // Deduct from stats
        adminData.dailyOrders = Math.max(0, adminData.dailyOrders - 1);
        adminData.dailyIncome = Math.max(0, adminData.dailyIncome - order.total);
        adminData.monthlyOrders = Math.max(0, adminData.monthlyOrders - 1);
        adminData.monthlyIncome = Math.max(0, adminData.monthlyIncome - order.total);
        
        localStorage.setItem('adeneats_admin', JSON.stringify(adminData));
        renderAdminDashboard();
        alert('تم إلغاء الطلب وتصحيح الحسابات بنجاح.');
    }
};

window.deleteOrder = function(orderId) {
    if(!confirm('هل أنت متأكد من نقل هذا الطلب إلى سلة المحذوفات؟')) return;
    let adminData = JSON.parse(localStorage.getItem('adeneats_admin'));
    if(!adminData) return;
    if(!adminData.trash) adminData.trash = [];
    
    const orderToTrash = adminData.ordersHistory.find(o => o.id.toString() === orderId.toString());
    if(orderToTrash) {
        adminData.trash.push(orderToTrash);
    }
    
    adminData.ordersHistory = adminData.ordersHistory.filter(o => o.id.toString() !== orderId.toString());
    localStorage.setItem('adeneats_admin', JSON.stringify(adminData));
    renderAdminDashboard();
    renderTrash();
};

if (document.getElementById('deleteAllCancelledBtn')) {
    document.getElementById('deleteAllCancelledBtn').addEventListener('click', () => {
        if(!confirm('هل أنت متأكد من نقل جميع الطلبات الملغية إلى سلة المحذوفات؟')) return;
        let adminData = JSON.parse(localStorage.getItem('adeneats_admin'));
        if(!adminData || !adminData.ordersHistory) return;
        if(!adminData.trash) adminData.trash = [];
        
        const initialLength = adminData.ordersHistory.length;
        const cancelledOrders = adminData.ordersHistory.filter(o => o.status === 'ملغي');
        adminData.trash.push(...cancelledOrders);
        
        adminData.ordersHistory = adminData.ordersHistory.filter(o => o.status !== 'ملغي');
        
        if (adminData.ordersHistory.length === initialLength) {
            alert('لا توجد طلبات ملغية لنقلها.');
            return;
        }
        
        localStorage.setItem('adeneats_admin', JSON.stringify(adminData));
        renderAdminDashboard();
        renderTrash();
        alert('تم نقل جميع الطلبات الملغية إلى السلة بنجاح.');
    });
}

if (document.getElementById('closeMonthBtn')) {
    document.getElementById('closeMonthBtn').addEventListener('click', () => {
        if(!confirm('هل أنت متأكد من إقفال الشهر؟ سيتم تصفير العدادات اليومية والشهرية.')) return;
        let adminData = JSON.parse(localStorage.getItem('adeneats_admin'));
        if(adminData) {
            adminData.dailyOrders = 0;
            adminData.dailyIncome = 0;
            adminData.monthlyOrders = 0;
            adminData.monthlyIncome = 0;
            // Optionally we can save to an archive array here
            localStorage.setItem('adeneats_admin', JSON.stringify(adminData));
            renderAdminDashboard();
            alert('تم تصفير العدادات وإقفال الشهر بنجاح.');
        }
    });
}

// ---------------- Favorites Logic Global ----------------
window.toggleFavorite = function(resId, itemId) {
    let favs = JSON.parse(localStorage.getItem('adeneats_favs')) || [];
    const favId = resId + '-' + itemId;
    const index = favs.indexOf(favId);
    if(index > -1) {
        favs.splice(index, 1);
        showToast('تمت الإزالة من المفضلة');
    } else {
        favs.push(favId);
        showToast('تمت الإضافة للمفضلة ❤️');
    }
    localStorage.setItem('adeneats_favs', JSON.stringify(favs));
    
    // Update icon if visible
    const icon = document.getElementById('fav-icon-' + itemId);
    if(icon) {
        if(index > -1) {
            icon.classList.remove('fa-solid');
            icon.classList.add('fa-regular');
        } else {
            icon.classList.remove('fa-regular');
            icon.classList.add('fa-solid');
        }
    }
};

const originalRenderMenuFilters = renderMenuFilters;
renderMenuFilters = function(res) {
    originalRenderMenuFilters(res);
    const favBtn = document.createElement('button');
    favBtn.className = 'filter-btn';
    favBtn.innerText = '❤️ المفضلة';
    favBtn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        favBtn.classList.add('active');
        currentCategory = 'المفضلة';
        
        let favs = JSON.parse(localStorage.getItem('adeneats_favs')) || [];
        const filteredItems = res.menu.filter(i => favs.includes(res.id + '-' + i.id));
        renderMenuGrid(filteredItems);
    });
    document.getElementById('menuFilters').appendChild(favBtn);
};


// ---------------- Admin Menu Editor Logic ----------------
function initAdminMenuEditor() {
    const select = document.getElementById('adminRestaurantSelect');
    const container = document.getElementById('adminMenuEditorContainer');
    const addBtn = document.getElementById('adminAddNewMealBtn');
    if(!select || !container || !addBtn) return;

    // Populate select
    select.innerHTML = '<option value="">اختر المطعم للتعديل...</option>';
    restaurants.forEach(res => {
        const opt = document.createElement('option');
        opt.value = res.id;
        opt.innerText = res.name;
        select.appendChild(opt);
    });

    select.addEventListener('change', (e) => {
        const resId = parseInt(e.target.value);
        if(!resId) {
            container.innerHTML = '';
            addBtn.style.display = 'none';
            return;
        }
        addBtn.style.display = 'block';
        renderAdminMenuEditor(resId);
    });

    addBtn.addEventListener('click', () => {
        const resId = parseInt(select.value);
        if(!resId) return;
        
        const name = prompt('اسم الوجبة الجديدة:');
        if(!name) return;
        const category = prompt('تصنيف الوجبة (مثلاً: دجاج، لحوم، مشروبات):', 'أطباق رئيسية');
        if(!category) return;
        const price = prompt('سعر الوجبة (بالريال):', '1000');
        if(!price || isNaN(price)) return;
        const desc = prompt('وصف للوجبة (اختياري):', '');

        const res = restaurants.find(r => r.id === resId);
        const newMeal = {
            id: Date.now(),
            category: category,
            name: name,
            desc: desc || '',
            price: parseInt(price)
        };
        res.menu.push(newMeal);
        saveRestaurants();
        renderAdminMenuEditor(resId);
        alert('تمت الإضافة بنجاح!');
    });
}

function renderAdminMenuEditor(resId) {
    const container = document.getElementById('adminMenuEditorContainer');
    const res = restaurants.find(r => r.id === resId);
    if(!res) return;

    container.innerHTML = '';
    res.menu.forEach((item, index) => {
        const div = document.createElement('div');
        div.style.background = 'var(--surface-color)';
        div.style.padding = '15px';
        div.style.borderRadius = '10px';
        div.style.border = '1px solid var(--border-color)';
        div.style.display = 'flex';
        div.style.justifyContent = 'space-between';
        div.style.alignItems = 'center';

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong> <span style="color:var(--text-muted); font-size:0.9rem;">(${item.category})</span>
                <div style="color:var(--primary); font-weight:bold;">${item.price} ريال</div>
            </div>
            <div style="display:flex; gap:10px;">
                <button onclick="editMeal(${resId}, ${item.id})" style="background:var(--primary); color:white; border:none; padding:5px 15px; border-radius:5px; cursor:pointer;">تعديل</button>
                <button onclick="deleteMeal(${resId}, ${item.id})" style="background:var(--secondary); color:white; border:none; padding:5px 15px; border-radius:5px; cursor:pointer;">حذف</button>
            </div>
        `;
        container.appendChild(div);
    });
}

window.editMeal = function(resId, mealId) {
    const res = restaurants.find(r => r.id === resId);
    if(!res) return;
    const meal = res.menu.find(m => m.id === mealId);
    if(!meal) return;

    const newPrice = prompt(`تعديل سعر (${meal.name}):`, meal.price);
    if(newPrice && !isNaN(newPrice)) {
        meal.price = parseInt(newPrice);
        saveRestaurants();
        renderAdminMenuEditor(resId);
    }
};

window.deleteMeal = function(resId, mealId) {
    if(!confirm('هل أنت متأكد من حذف هذه الوجبة نهائياً؟')) return;
    const res = restaurants.find(r => r.id === resId);
    if(!res) return;
    res.menu = res.menu.filter(m => m.id !== mealId);
    saveRestaurants();
    renderAdminMenuEditor(resId);
};

function saveRestaurants() {
    localStorage.setItem('adeneats_restaurants', JSON.stringify(restaurants));
}

// Hook initAdminMenuEditor into the admin login success
const oldRenderAdminDashboard = renderAdminDashboard;
renderAdminDashboard = function() {
    oldRenderAdminDashboard();
    initAdminMenuEditor();
};

// Force update logos to local images
const localLogos = ['images (12).jpeg', 'تنزيل (9).png', 'images (13).jpeg', 'images (14).jpeg', 'images (15).jpeg', 'تنزيل (10).png'];
restaurants.forEach((res, index) => { res.logo = localLogos[index % localLogos.length]; });
localStorage.setItem('adeneats_restaurants', JSON.stringify(restaurants));
// --- Detailed Stats ---
window.showDetailedStats = function() {
    let adminData = JSON.parse(localStorage.getItem('adeneats_admin'));
    if (!adminData || !adminData.ordersHistory) {
        alert("لا توجد بيانات متاحة حالياً.");
        return;
    }

    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    const oneWeek = 7 * oneDay;
    const oneMonth = 30 * oneDay;

    let stats = {
        day: { orders: 0, income: 0 },
        week: { orders: 0, income: 0 },
        month: { orders: 0, income: 0 },
        restaurants: {}
    };

    adminData.ordersHistory.forEach(order => {
        if (order.status !== 'مكتمل') return;
        const orderTime = parseInt(order.id); 
        if (isNaN(orderTime)) return;

        const total = parseFloat(order.total) || 0;
        
        if (now - orderTime <= oneDay) {
            stats.day.orders++;
            stats.day.income += total;
        }
        if (now - orderTime <= oneWeek) {
            stats.week.orders++;
            stats.week.income += total;
        }
        if (now - orderTime <= oneMonth) {
            stats.month.orders++;
            stats.month.income += total;
        }

        if (!stats.restaurants[order.restaurant]) {
            stats.restaurants[order.restaurant] = { name: order.restaurant, ordersCount: 0, totalIncome: 0 };
        }
        stats.restaurants[order.restaurant].ordersCount++;
        stats.restaurants[order.restaurant].totalIncome += total;
    });

    const sortedRestaurants = Object.values(stats.restaurants).sort((a, b) => b.ordersCount - a.ordersCount);

    let html = `
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-bottom:20px; text-align:center;">
            <div style="background:var(--surface-color); padding:15px; border-radius:10px; border:1px solid var(--border-color);">
                <h4 style="margin-bottom:10px;">اليوم (آخر 24 ساعة)</h4>
                <p style="color:var(--primary); font-weight:bold; font-size:1.2rem;">${stats.day.orders} طلب</p>
                <p style="color:#25D366; font-weight:bold; font-size:1.1rem;">${stats.day.income.toLocaleString()} ريال</p>
            </div>
            <div style="background:var(--surface-color); padding:15px; border-radius:10px; border:1px solid var(--border-color);">
                <h4 style="margin-bottom:10px;">هذا الأسبوع (آخر 7 أيام)</h4>
                <p style="color:var(--primary); font-weight:bold; font-size:1.2rem;">${stats.week.orders} طلب</p>
                <p style="color:#25D366; font-weight:bold; font-size:1.1rem;">${stats.week.income.toLocaleString()} ريال</p>
            </div>
            <div style="background:var(--surface-color); padding:15px; border-radius:10px; border:1px solid var(--border-color);">
                <h4 style="margin-bottom:10px;">هذا الشهر (آخر 30 يوم)</h4>
                <p style="color:var(--primary); font-weight:bold; font-size:1.2rem;">${stats.month.orders} طلب</p>
                <p style="color:#25D366; font-weight:bold; font-size:1.1rem;">${stats.month.income.toLocaleString()} ريال</p>
            </div>
        </div>
        
        <h3 style="margin-bottom:15px; color:var(--text-main);"><i class="fa-solid fa-ranking-star"></i> المطاعم الأكثر طلباً (خلال هذه الفترة):</h3>
        <div style="display:flex; flex-direction:column; gap:10px;">
    `;

    if (sortedRestaurants.length === 0) {
        html += `<p style="text-align:center; color:var(--text-muted);">لا توجد طلبات مكتملة لعرض تفاصيلها.</p>`;
    } else {
        sortedRestaurants.forEach((r, idx) => {
            html += `
                <div style="background:var(--surface-color); padding:15px; border-radius:10px; display:flex; justify-content:space-between; align-items:center; border:1px solid var(--border-color);">
                    <div>
                        <strong style="color:var(--text-main); font-size:1.1rem;">${idx + 1}. ${r.name}</strong>
                    </div>
                    <div style="text-align:left;">
                        <span style="display:block; color:var(--primary); font-weight:bold; margin-bottom:5px;">${r.ordersCount} طلبات</span>
                        <span style="display:block; color:#25D366; font-size:1rem; font-weight:bold;">${r.totalIncome.toLocaleString()} ريال</span>
                    </div>
                </div>
            `;
        });
    }

    html += `</div>`;
    document.getElementById('detailedStatsContent').innerHTML = html;
    document.getElementById('detailedStatsModal').style.display = 'flex';
};

