// 其他内容数据
const otherData = [
    {
        id: 1,
        title: "摄影作品集",
        summary: "记录生活中的美好瞬间，用镜头捕捉光影的艺术。",
        publishDate: "2024-02-10",
        link: "other/photography.html"
    },
    {
        id: 2,
        title: "旅行日记",
        summary: "分享旅途中的见闻与感悟，探索世界的每一个角落。",
        publishDate: "2024-02-08",
        link: "other/travel.html"
    },
    {
        id: 3,
        title: "美食探索",
        summary: "发现美食的乐趣，分享烹饪心得和餐厅推荐。",
        publishDate: "2024-02-06",
        link: "other/food.html"
    },
    {
        id: 4,
        title: "音乐推荐",
        summary: "分享喜欢的音乐和歌单，感受旋律中的情感共鸣。",
        publishDate: "2024-02-04",
        link: "other/music.html"
    },
    {
        id: 5,
        title: "电影评论",
        summary: "记录观影感受，分享经典电影和最新佳作。",
        publishDate: "2024-02-02",
        link: "other/movies.html"
    },
    {
        id: 6,
        title: "读书笔记",
        summary: "记录阅读心得，分享好书推荐和读书感悟。",
        publishDate: "2024-01-30",
        link: "other/books.html"
    },
    {
        id: 7,
        title: "手工制作",
        summary: "分享手工艺品的制作过程和创意灵感。",
        publishDate: "2024-01-28",
        link: "other/handmade.html"
    },
    {
        id: 8,
        title: "生活技巧",
        summary: "分享实用的生活小技巧和效率提升方法。",
        publishDate: "2024-01-26",
        link: "other/lifehacks.html"
    },
    {
        id: 9,
        title: "健康养生",
        summary: "关注身心健康，分享养生知识和锻炼方法。",
        publishDate: "2024-01-24",
        link: "other/health.html"
    },
    {
        id: 10,
        title: "学习资源",
        summary: "整理优质的学习资料和在线课程推荐。",
        publishDate: "2024-01-22",
        link: "other/learning.html"
    }
];

// 工具函数
const utils = {
    // 日期格式化
    formatDate(dateString) {
        const date = new Date(dateString);
        return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
    },

    // 平滑滚动
    smoothScrollTo(targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    },

    // 滚动到顶部
    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
};

// 内容管理
const contentManager = {
    // 显示其他内容列表
    displayItems(items) {
        const container = document.getElementById('otherList');
        
        if (!items || items.length === 0) {
            container.innerHTML = this.getEmptyState();
            return;
        }

        container.innerHTML = items.map(item => this.createCardHTML(item)).join('');
    },

    // 创建卡片HTML
    createCardHTML(item) {
        return `
            <a href="${item.link}" class="other-card">
                <div class="other-card-content">
                    <h3 class="other-title">${item.title}</h3>
                    <p class="other-summary">${item.summary}</p>
                    <div class="other-meta">
                        <div class="other-date">
                            <i class="far fa-calendar"></i>
                            ${utils.formatDate(item.publishDate)}
                        </div>
                        <div class="view-more">
                            查看详情 <i class="fas fa-arrow-right"></i>
                        </div>
                    </div>
                </div>
            </a>
        `;
    },

    // 空状态提示
    getEmptyState() {
        return `
            <div class="empty-state">
                <i class="fas fa-ellipsis-h"></i>
                <h3>暂无内容</h3>
                <p>当前还没有发布其他内容，敬请期待！</p>
            </div>
        `;
    },

    // 获取排序后的数据
    getSortedItems() {
        return [...otherData].sort((a, b) => 
            new Date(b.publishDate) - new Date(a.publishDate)
        );
    }
};

// 动画管理
const animationManager = {
    // 触发卡片动画
    triggerCardAnimations() {
        const cards = document.querySelectorAll('.other-card');
        
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animated');
            }, index * 80);
        });
    },

    // 添加卡片悬停效果
    addCardHoverEffects() {
        const cards = document.querySelectorAll('.other-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) scale(1.03)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    },

    // 页面加载动画
    initPageAnimation() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
};

// 导航栏管理
const navigationManager = {
    // 导航栏滚动效果
    initHeaderScrollEffect() {
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
                header.style.backdropFilter = 'blur(15px)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
                header.style.backdropFilter = 'blur(10px)';
            }
        });
    },

    // 初始化平滑滚动
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                utils.smoothScrollTo(targetId);
            });
        });
    },

    // 初始化键盘导航
    initKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                utils.scrollToTop();
            }
        });
    }
};

// 性能优化
const performanceManager = {
    // 图片懒加载
    initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    },

    // 窗口大小变化监听
    initResizeHandler() {
        window.addEventListener('resize', () => {
            // 可以在这里添加响应式布局的调整逻辑
            console.log('窗口大小改变，当前宽度:', window.innerWidth);
        });
    }
};

// 主初始化函数
function init() {
    // 页面加载动画
    animationManager.initPageAnimation();
    
    // 添加页面加载类
    document.body.classList.add('loaded');
    
    // 显示内容
    const sortedItems = contentManager.getSortedItems();
    contentManager.displayItems(sortedItems);
    
    // 延迟触发动画，确保DOM已经渲染完成
    setTimeout(() => {
        animationManager.triggerCardAnimations();
        animationManager.addCardHoverEffects();
    }, 50);
    
    // 初始化导航功能
    navigationManager.initHeaderScrollEffect();
    navigationManager.initSmoothScroll();
    navigationManager.initKeyboardNavigation();
    
    // 初始化性能优化功能
    performanceManager.initLazyLoading();
    performanceManager.initResizeHandler();
}

// 事件监听
document.addEventListener('DOMContentLoaded', init);
window.addEventListener('load', animationManager.initPageAnimation);
