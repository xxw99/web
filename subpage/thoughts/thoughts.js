// 杂思文章数据
const articlesData = [
    {
        id: 1,
        title: "关于时间的思考",
        summary: "时间如流水般逝去，我们该如何珍惜当下，把握每一个瞬间？",
        publishDate: "2024-02-02",
        articleFile: "articles/thought-1.html"
    },
    {
        id: 2,
        title: "孤独的价值",
        summary: "在喧嚣的世界中，孤独或许是我们与自己对话的最佳时机。",
        publishDate: "2024-01-30",
        articleFile: "articles/thought-2.html"
    },
    {
        id: 3,
        title: "成长的代价",
        summary: "每一次成长都伴随着失去，但失去的终将以另一种方式归来。",
        publishDate: "2024-01-27",
        articleFile: "articles/thought-3.html"
    },
    {
        id: 4,
        title: "简单生活的智慧",
        summary: "在复杂的世界里，追求简单或许是最不简单的选择。",
        publishDate: "2024-01-24",
        articleFile: "articles/thought-4.html"
    },
    {
        id: 5,
        title: "关于选择的思考",
        summary: "人生就是不断选择的过程，每一个选择都塑造着我们的未来。",
        publishDate: "2024-01-21",
        articleFile: "articles/thought-5.html"
    },
    {
        id: 6,
        title: "梦想与现实之间",
        summary: "如何在理想与现实之间找到平衡，是每个人都需要面对的课题。",
        publishDate: "2024-01-18",
        articleFile: "articles/thought-6.html"
    }
];

// 日期格式化函数
function formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

// 显示文章列表
function displayArticles(articles) {
    const container = document.getElementById('articlesList');
    
    if (articles.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-file-alt"></i>
                <h3>暂无文章</h3>
                <p>当前分类下还没有发布文章，敬请期待！</p>
            </div>
        `;
        return;
    }

    container.innerHTML = articles.map(article => `
        <a href="${article.articleFile}" class="article-card">
            <div class="article-card-content">
                <h3 class="article-title">${article.title}</h3>
                <p class="article-summary">${article.summary}</p>
                <div class="article-meta">
                    <div class="article-date">
                        <i class="far fa-calendar"></i>
                        ${formatDate(article.publishDate)}
                    </div>
                    <div class="read-more">
                        阅读全文 <i class="fas fa-arrow-right"></i>
                    </div>
                </div>
            </div>
        </a>
    `).join('');
}

// 触发卡片动画
function triggerCardAnimations() {
    const cards = document.querySelectorAll('.article-card');
    
    cards.forEach((card, index) => {
        // 设置延迟，让卡片依次出现
        setTimeout(() => {
            card.classList.add('animated');
        }, index * 100); // 每个卡片延迟100ms
    });
}

// 页面加载时显示文章
document.addEventListener('DOMContentLoaded', () => {
    // 添加页面加载动画
    document.body.classList.add('loaded');
    
    // 默认按发布日期降序排列（最新的在前）
    const sortedArticles = [...articlesData].sort((a, b) => 
        new Date(b.publishDate) - new Date(a.publishDate)
    );
    displayArticles(sortedArticles);
    
    // 延迟触发卡片动画，确保DOM已经渲染完成
    setTimeout(() => {
        triggerCardAnimations();
        addCardHoverEffects();
    }, 50);
});

// 导航栏滚动效果
window.addEventListener('scroll', function() {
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

// 卡片悬停效果增强
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.article-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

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

// 平滑滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 键盘导航支持
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        scrollToTop();
    }
});

// 页面加载动画
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});
