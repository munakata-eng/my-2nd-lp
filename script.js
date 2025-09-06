document.addEventListener('DOMContentLoaded', function() {
    // スムーススクロール
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // ヘッダーの高さ分を考慮
                    behavior: 'smooth'
                });
                
                // モバイルメニューを閉じる
                const mobileMenu = document.querySelector('.mobile-menu-btn');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
    
    // スクロール時のヘッダースタイル変更
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
                header.style.padding = '0.5rem 0';
            } else {
                header.style.background = '#fff';
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
                header.style.padding = '1rem 0';
            }
        });
    }
    
    // モバイルメニューボタン
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<span></span><span></span><span></span>';
    mobileMenuBtn.setAttribute('aria-label', 'メニューを開く');
    
    const headerInner = document.querySelector('.header-inner');
    if (headerInner) {
        headerInner.appendChild(mobileMenuBtn);
        
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // モバイルメニューの表示/非表示を切り替える関数
    function toggleMobileMenu() {
        const nav = document.querySelector('.nav');
        if (!nav) return;
        
        mobileMenuBtn.classList.toggle('active');
        nav.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // スクロールの制御
        if (mobileMenuBtn.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
            mobileMenuBtn.setAttribute('aria-label', 'メニューを閉じる');
            mobileMenuBtn.setAttribute('aria-expanded', 'true');
        } else {
            document.body.style.overflow = '';
            mobileMenuBtn.setAttribute('aria-label', 'メニューを開く');
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
    }
    
    // フォーム送信処理
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // フォームデータを取得
            const formData = new FormData(contactForm);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // ここでフォームデータを送信する処理を実装
            console.log('フォームが送信されました:', formObject);
            
            // 送信後の処理（例：サンクスメッセージ表示）
            contactForm.innerHTML = `
                <div class="form-success">
                    <i class="fas fa-check-circle"></i>
                    <h3>お問い合わせありがとうございます！</h3>
                    <p>3営業日以内にご登録いただいたメールアドレスへご連絡いたします。</p>
                </div>
            `;
        });
    }
    
    // アニメーション用のクラスを追加
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .course-card, .testimonial-card, .community-image, .community-content');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.classList.add('animate');
            }
        });
    };
    
    // スクロールイベントでアニメーションを発火
    window.addEventListener('scroll', animateOnScroll);
    
    // 初期表示時にもアニメーションをチェック
    animateOnScroll();
    
    // ローディングアニメーション
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// アコーディオン機能（必要に応じて追加）
function initAccordion() {
    const accordionTitles = document.querySelectorAll('.accordion-title');
    
    accordionTitles.forEach(title => {
        title.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

// タブ機能（必要に応じて追加）
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // すべてのタブボタンとコンテンツからactiveクラスを削除
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // クリックされたタブと対応するコンテンツにactiveクラスを追加
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// モーダルウィンドウ（必要に応じて追加）
function initModal() {
    const modalTriggers = document.querySelectorAll('.modal-trigger');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-modal');
    
    // モーダルを開く
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // モーダルを閉じる
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }
        });
    });
    
    // モーダルの外側をクリックして閉じる
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
            document.body.style.overflow = '';
        }
    });
}

// 必要な機能を初期化
document.addEventListener('DOMContentLoaded', function() {
    initAccordion();
    initTabs();
    initModal();
});
