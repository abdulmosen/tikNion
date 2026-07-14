/* --------------------------------------------------
   رؤية تك للذكاء الاصطناعي - ملف البرمجة والتفاعل JS
   -------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. تأثير شريط التنقل العلوي وتحديد القسم النشط
    // ==========================================
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // تأثير صغر حجم الهيدر عند التمرير
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // تحديد الرابط النشط بناءً على مكان التمرير
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);


    // ==========================================
    // 2. قائمة الموبايل (Mobile Navigation Menu)
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', isOpen);
        });

        // إغلاق القائمة عند الضغط على أي رابط
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }


    // ==========================================
    // 3. زر العودة لأعلى الصفحة (Back to Top)
    // ==========================================
    const backToTopBtn = document.getElementById('back-to-top');

    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }


    // ==========================================
    // 4. عدادات الأرقام المتحركة (Animated Counter Stats)
    // ==========================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // مدة الحركة بالملي ثانية
        const stepTime = Math.max(Math.floor(duration / target), 15);
        let current = 0;

        const timer = setInterval(() => {
            current += Math.ceil(target / (duration / stepTime));
            if (current >= target) {
                counter.innerText = target;
                clearInterval(timer);
            } else {
                counter.innerText = current;
            }
        }, stepTime);
    };

    // استخدام Intersection Observer لتشغيل العداد بمجرد ظهوره للمستخدم
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(num => animateCounter(num));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(statsSection);
    }


    // ==========================================
    // 5. محاكي لوحة التحكم (Live Dashboard Counters & Live Chatbot)
    // ==========================================
    const docsCountEl = document.getElementById('dash-docs-count');
    const queriesCountEl = document.getElementById('dash-queries-count');
    const timeCountEl = document.getElementById('dash-time-count');

    // جعل لوحة التحكم حية عبر زيادة طفيفة مستمرة للأرقام
    if (docsCountEl && queriesCountEl && timeCountEl) {
        let docs = 1248;
        let queries = 8642;
        let hoursSaved = 142;

        setInterval(() => {
            // زيادة عشوائية خفيفة لمحاكاة نشاط النظام
            if (Math.random() > 0.7) {
                docs += 1;
                docsCountEl.innerText = docs.toLocaleString('ar-EG');
            }
            if (Math.random() > 0.4) {
                queries += Math.floor(Math.random() * 3) + 1;
                queriesCountEl.innerText = queries.toLocaleString('ar-EG');
            }
            if (Math.random() > 0.95) {
                hoursSaved += 1;
                timeCountEl.innerText = `${hoursSaved} ساعة`;
            }
        }, 4000);
    }

    // محاكي الشات بوت
    const chatMessages = document.getElementById('chatbot-messages');
    const chatForm = document.getElementById('chatbot-form');
    const chatInput = document.getElementById('chatbot-input');
    const presetChips = document.querySelectorAll('.preset-chip');

    // إجابات البوت المعدة مسبقاً
    const botReplies = {
        'كيف يعمل نظام البحث داخل المستندات؟': 'يعمل نظام البحث الذكي لدينا بتقنية RAG (Retrieval-Augmented Generation)، حيث يقوم بفهرسة ملفات شركتك أولاً وتشفيرها محلياً. عندما تسأل سؤالاً، يبحث النظام عن الفقرات الأكثر صلة بالمعنى والسياق (وليس فقط مطابقة الكلمات)، ثم يصيغ لك إجابة دقيقة مباشرة مع توثيق المصدر والصفحة.',
        'هل بياناتنا آمنة مع نموذج الذكاء الاصطناعي المحلي؟': 'بالتأكيد! حلولنا المحلية (On-Premises AI) تعمل بالكامل داخل الخوادم الخاصة بشركتك أو سحابتك الخاصة المعزولة. لا يتم إرسال أي بيانات أو مستندات أو استفسارات للمزودين الخارجيين، مما يضمن توافقاً تاماً مع معايير الأمن السيبراني السعودية مثل NCA.',
        'ما هي تكلفة تطبيق الحلول لديكم؟': 'تكلفة الأنظمة تعتمد على حجم البيانات المراد معالجتها ونوع الربط (مثلاً بوت واتساب أو نظام بحث داخلي). نبدأ عادةً ببناء نموذج تجريبي (PoC) خلال أسبوعين وبتكلفة مرنة، لكي تشاهد العائد الفعلي قبل الإطلاق الواسع. يسعدنا ترتيب جلسة استشارية قصيرة لتزويدك بتقدير دقيق.',
        'مرحباً': 'أهلاً بك! كيف يمكنني مساعدتك اليوم في تسيير أو أتمتة أعمال شركتك؟',
        'السلام عليكم': 'وعليكم السلام ورحمة الله وبركاته! مرحباً بك في مساعد رؤية تك الذكي. كيف يمكنني خدمتك اليوم؟'
    };

    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
        msgDiv.innerText = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const showTypingIndicator = () => {
        const indicator = document.createElement('div');
        indicator.classList.add('message', 'bot-message', 'typing-indicator');
        indicator.id = 'typing-indicator';
        indicator.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        chatMessages.appendChild(indicator);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return indicator;
    };

    const handleBotResponse = (userText) => {
        const indicator = showTypingIndicator();
        
        // محاكاة تأخير الرد التلقائي
        setTimeout(() => {
            indicator.remove();
            
            // محاولة البحث عن إجابة مطابقة
            let replyText = '';
            const normalizedText = userText.trim().replace(/[؟?]/g, '');
            
            // البحث الذكي البسيط في الكلمات المفتاحية
            if (botReplies[userText]) {
                replyText = botReplies[userText];
            } else if (botReplies[normalizedText]) {
                replyText = botReplies[normalizedText];
            } else if (userText.includes('مرحبا') || userText.includes('اهلين') || userText.includes('أهلاً')) {
                replyText = botReplies['مرحباً'];
            } else if (userText.includes('سلام') || userText.includes('السلام')) {
                replyText = botReplies['السلام عليكم'];
            } else if (userText.includes('واتساب') || userText.includes('تليجرام') || userText.includes('شات بوت') || userText.includes('روبوت')) {
                replyText = 'نقوم ببناء روبوتات محادثة ذكية متصلة بقواعد بياناتك وأنظمة إدارة علاقات العملاء (CRM). يمكن للروبوت الرد على استفسارات العملاء بدقة، جدولة المواعيد، وتتبع الشحنات بالكامل عبر الواتساب أو التليجرام.';
            } else if (userText.includes('أتمتة') || userText.includes('اتمته') || userText.includes('تكرار') || userText.includes('ربط')) {
                replyText = 'نستخدم أدوات متقدمة لربط الأنظمة المختلفة وأتمتة المهام اليومية المتكررة (مثل إدخال البيانات، استخراج الفواتير، ونقل التقارير)، مما يقلل نسبة الخطأ البشري إلى 0% ويوفر 40% من وقت فريق العمل.';
            } else if (userText.includes('خصوصية') || userText.includes('أمان') || userText.includes('امان') || userText.includes('حماية') || userText.includes('سيرفر')) {
                replyText = botReplies['هل بياناتنا آمنة مع نموذج الذكاء الاصطناعي المحلي؟'];
            } else {
                replyText = `سؤال رائع! في "رؤية تك" نقوم بتخصيص الحلول بدقة لتناسب هذا النوع من الاستفسارات. هل ترغب في حجز تجربة مجانية أو استشارة تقنية لكي نوضح لك كيف يمكننا تطبيق ذلك في شركتك؟`;
            }
            
            appendMessage(replyText, 'bot');
        }, 1200);
    };

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;
            
            appendMessage(text, 'user');
            chatInput.value = '';
            handleBotResponse(text);
        });
    }

    // تفعيل الأسئلة السريعة (Chips)
    presetChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const question = chip.getAttribute('data-question');
            appendMessage(question, 'user');
            handleBotResponse(question);
        });
    });


    // ==========================================
    // 6. حركات الدخول التدريجي عند التمرير (AOS Scroll Animations)
    // ==========================================
    const animatedElements = document.querySelectorAll('[data-aos]');

    const checkAosElements = () => {
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('aos-animate');
            }
        });
    };

    // تشغيل الفحص عند التحميل وعند التمرير
    window.addEventListener('scroll', checkAosElements);
    // تأخير طفيف عند التشغيل الأول لضمان ثبات التخطيط
    setTimeout(checkAosElements, 200);


    // ==========================================
    // 7. معالجة نموذج التواصل والنافذة المنبثقة للنجاح
    // ==========================================
    const contactForm = document.getElementById('main-contact-form');
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal');

    if (contactForm && successModal && closeModalBtn) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // الحصول على القيم والتحقق الأساسي
            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const email = document.getElementById('form-email').value.trim();
            
            if (!name || !phone || !email) {
                alert('يرجى ملء جميع الحقول المطلوبة المميزة بنجمة (*)');
                return;
            }

            // محاكاة إرسال للـ Backend
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = 'جاري الإرسال...';
            submitBtn.disabled = true;

            setTimeout(() => {
                // إظهار نافذة النجاح
                successModal.classList.add('active');
                
                // إعادة تعيين النموذج وزر الإرسال
                contactForm.reset();
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            }, 1200);
        });

        // إغلاق النافذة المنبثقة
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });

        // إغلاق النافذة عند الضغط خارج كرت المحتوى
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

});
