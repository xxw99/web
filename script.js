// 页面加载完成后直接显示内容
document.addEventListener('DOMContentLoaded', function() {
    // 不需要加载动画，直接显示内容
});

// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
    }
});

// 卡片悬停效果增强
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 隐藏模块功能
const hiddenNav = document.querySelector('.hidden-nav');
let hintTimeout;

hiddenNav.addEventListener('mouseenter', function() {
    hintTimeout = setTimeout(() => {
        const hint = document.createElement('div');
        hint.textContent = '隐藏内容';
        hint.style.cssText = `
            position: absolute;
            top: 100%;
            left: 50%;
            transform: translateX(-50%);
            background: var(--primary-color);
            color: white;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 0.9rem;
            white-space: nowrap;
            z-index: 1001;
            animation: fadeIn 0.3s ease;
        `;
        this.appendChild(hint);
    }, 2000); // 改为2秒，与CSS保持一致
});

hiddenNav.addEventListener('mouseleave', function() {
    clearTimeout(hintTimeout);
    const hint = hiddenNav.querySelector('div');
    if (hint) {
        hint.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            if (hint.parentNode) {
                hint.parentNode.removeChild(hint);
            }
        }, 300);
    }
});

// 隐藏模块点击效果
hiddenNav.addEventListener('click', function(e) {
    e.preventDefault();
    window.location.href = 'subpage/other/hidden.html';
});
