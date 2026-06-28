/**
 * هذا الملف يحتوي على جميع الوظائف التفاعلية للموقع
 * بما في ذلك التنقل السلس، تغيير اللغات، والاتصال عبر واتساب
 */

// الانتظار حتى يتم تحميل جميع عناصر الصفحة
document.addEventListener('DOMContentLoaded', function() {

    // تفعيل خاصية التمرير السلس (Smooth Scroll) للروابط الداخلية
    // اختيار جميع الروابط التي تبدأ بـ #
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        // إضافة حدث عند الضغط على الرابط
        anchor.addEventListener('click', function (e) {
            // منع التصرف الافتراضي للمتصفح (القفز الفوري للقسم)
            e.preventDefault();

            // جلب القسم المستهدف من خاصية href
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            // التأكد من وجود القسم قبل محاولة التمرير إليه
            if (targetSection) {
                // التمرير بشكل سلس نحو القسم
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    /**
     * وظيفة للاتصال بالمطعم عبر واتساب
     * تقوم بفتح رابط واتساب مع رسالة ترحيبية تلقائية
     */
    window.contactWhatsApp = function() {
        const phoneNumber = "+1234567890"; // استبدل هذا الرقم برقم المطعم الحقيقي
        const message = encodeURIComponent("مرحباً مطعم جدتي، أريد الاستفسار عن القائمة أو حجز طاولة.");
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

        // فتح الرابط في نافذة جديدة
        window.open(whatsappUrl, '_blank');
    };

    /**
     * كائن يحتوي على جميع النصوص المترجمة للموقع
     * يتم استخدامه للتبديل بين العربية والإنجليزية
     */
    const translations = {
        ar: {
            title: "مطعم جدتي | أشهى الأطباق الوهرانية",
            home: "الرئيسية",
            menu: "قائمة الطعام",
            reservation: "حجز طاولة",
            order_now: "اطلب الآن",
            hero_subtitle: "مذاق لا يُنسى، تجربة تقليدية",
            hero_title: "أشهى الأطباق <br> الوهرانية على أصولها <br> <span class='text-transparent bg-clip-text bg-gradient-to-r from-brand to-orange-400'>بلمسة جدتي</span>",
            hero_desc: "نقدم لك تجربة طعام استثنائية تجمع بين عبق الماضي والمكونات الطازجة لنضمن لك طبقاً يحاكي ذكريات الطفولة.",
            browse_menu: "تصفح المنيو",
            book_table: "احجز طاولتك",
            menu_title: "أطباقنا التقليدية",
            menu_subtitle: "الأكثر طلباً لدينا",
            all_menu: "عرض المنيو كاملاً",
            reserve_title: "احجز طاولتك الآن",
            reserve_desc: "نضمن لك أجواءً عائلية دافئة، يرجى ملء البيانات لتأكيد حجزك.",
            name_label: "الاسم الكريم",
            phone_label: "رقم الهاتف",
            date_label: "التاريخ",
            guests_label: "عدد الأشخاص",
            confirm_btn: "تأكيد الحجز",
            lang_btn: "English",
            tag_traditional: "تقليدي",
            item1_title: "حريرة وهرانية",
            item1_desc: "حساء تقليدي غني بالتوابل الوهرانية والأعشاب المنسمة، يقدم ساخناً مع الليمون والكسبر.",
            item2_title: "سمك مشوي على الجمر",
            item2_desc: "سمك طازج من سواحل وهران متبل بخلطة الثوم والكمون، مشوي ببطء على الفحم الطبيعي.",
            item3_title: "سمك مقلي مقرمش",
            item3_desc: "تشكيلة من أجود أنواع السمك المقلي بلمسة جدتي المقرمشة، تقدم مع البطاطس المقلية وصلصة الثوم.",
            add_to_order: "اطلب الآن",
            work_hours_title: "أوقات العمل",
            days_week: "السبت - الأربعاء",
            hours_week: "12:00 م - 11:00 م",
            days_weekend: "الخميس - الجمعة",
            hours_weekend: "01:00 م - 01:00 ص",
            contact_title: "تواصل معنا",
            location: "حي العقيد لطفي، وهران",
            copyright: "&copy; 2024 مطعم جدتي. جميع الحقوق محفوظة."
        },
        en: {
            title: "Jaddati Restaurant | Delicious Oranese Dishes",
            home: "Home",
            menu: "Menu",
            reservation: "Reservation",
            order_now: "Order Now",
            hero_subtitle: "Unforgettable Taste, Traditional Experience",
            hero_title: "Finest Oranese <br> Dishes Prepared <br> <span class='text-transparent bg-clip-text bg-gradient-to-r from-brand to-orange-400'>By Jaddati</span>",
            hero_desc: "We offer an exceptional dining experience that combines the scent of the past with fresh ingredients to ensure a dish that echoes childhood memories.",
            browse_menu: "Browse Menu",
            book_table: "Book Table",
            menu_title: "Our Traditional Dishes",
            menu_subtitle: "Our Bestsellers",
            all_menu: "View Full Menu",
            reserve_title: "Book Your Table Now",
            reserve_desc: "We guarantee a warm family atmosphere, please fill in the details to confirm your reservation.",
            name_label: "Full Name",
            phone_label: "Phone Number",
            date_label: "Date",
            guests_label: "Number of Guests",
            confirm_btn: "Confirm Reservation",
            lang_btn: "العربية",
            tag_traditional: "Traditional",
            item1_title: "Oranese Harira",
            item1_desc: "A traditional soup rich in Oranese spices and herbs, served hot with lemon and coriander.",
            item2_title: "Grilled Fish on Charcoal",
            item2_desc: "Fresh fish from the Oran coast marinated with garlic and cumin, slowly grilled on natural charcoal.",
            item3_title: "Crispy Fried Fish",
            item3_desc: "An assortment of the finest fried fish with grandma's crispy touch, served with fries and garlic sauce.",
            add_to_order: "Order Now",
            work_hours_title: "Opening Hours",
            days_week: "Sat - Wed",
            hours_week: "12:00 PM - 11:00 PM",
            days_weekend: "Thu - Fri",
            hours_weekend: "01:00 PM - 01:00 AM",
            contact_title: "Contact Us",
            location: "Akid Lotfi, Oran",
            copyright: "&copy; 2024 Jaddati Restaurant. All Rights Reserved."
        }
    };

    let currentLang = 'ar';

    /**
     * وظيفة للتبديل بين اللغتين العربية والإنجليزية
     * تقوم بتحديث النصوص واتجاه الصفحة (RTL/LTR)
     */
    window.toggleLanguage = function() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';

        // تحديث اتجاه الصفحة
        document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = currentLang;

        // تحديث النصوص بناءً على معرفاتها (data-i18n)
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[currentLang][key];
                } else {
                    element.innerHTML = translations[currentLang][key];
                }
            }
        });

        // تحديث عنوان الصفحة
        document.title = translations[currentLang].title;
    };

});
