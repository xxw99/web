// 理工文章数据
const articlesData = [
    {
        id: 1,
        title: "人工智能的发展历程",
        summary: "从图灵测试到深度学习，探索人工智能技术的演进历程和未来发展方向。",
        publishDate: "2024-02-01",
        articleFile: "articles/tech-1.html"
    },
    {
        id: 2,
        title: "量子计算基础原理",
        summary: "深入浅出地介绍量子计算的基本概念、量子比特和量子纠缠等核心原理。",
        publishDate: "2024-01-29",
        articleFile: "articles/tech-2.html"
    },
    {
        id: 3,
        title: "区块链技术应用解析",
        summary: "探讨区块链技术的核心机制及其在金融、供应链等领域的实际应用。",
        publishDate: "2024-01-26",
        articleFile: "articles/tech-3.html"
    },
    {
        id: 4,
        title: "机器学习算法入门",
        summary: "系统介绍监督学习、无监督学习和强化学习等机器学习基本算法。",
        publishDate: "2024-01-23",
        articleFile: "articles/tech-4.html"
    },
    {
        id: 5,
        title: "网络安全防护策略",
        summary: "分析当前网络安全威胁，探讨有效的防护措施和最佳实践。",
        publishDate: "2024-01-20",
        articleFile: "articles/tech-5.html"
    },
    {
        id: 6,
        title: "物联网技术发展趋势",
        summary: "展望物联网技术在智能家居、工业自动化等领域的发展前景。",
        publishDate: "2024-01-17",
        articleFile: "articles/tech-6.html"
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
