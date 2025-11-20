// 诗词数据
const poemsData = [
    {
        id: 1,
        title: "静夜思",
        author: "李白",
        content: "床前明月光，疑是地上霜。\n举头望明月，低头思故乡。",
        addedDate: "2024-01-20"
    },
    {
        id: 2,
        title: "春晓",
        author: "孟浩然",
        content: "春眠不觉晓，处处闻啼鸟。\n夜来风雨声，花落知多少。",
        addedDate: "2024-01-22"
    },
    {
        id: 3,
        title: "登鹳雀楼",
        author: "王之涣",
        content: "白日依山尽，黄河入海流。\n欲穷千里目，更上一层楼。",
        addedDate: "2024-01-18"
    },
    {
        id: 4,
        title: "相思",
        author: "王维",
        content: "红豆生南国，春来发几枝。\n愿君多采撷，此物最相思。",
        addedDate: "2024-01-25"
    },
    {
        id: 5,
        title: "江雪",
        author: "柳宗元",
        content: "千山鸟飞绝，万径人踪灭。\n孤舟蓑笠翁，独钓寒江雪。",
        addedDate: "2024-01-16"
    },
    {
        id: 6,
        title: "望庐山瀑布",
        author: "李白",
        content: "日照香炉生紫烟，遥看瀑布挂前川。\n飞流直下三千尺，疑是银河落九天。",
        addedDate: "2024-01-23"
    }
];

// 日期格式化函数
function formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

// 显示诗词列表
function displayPoems(poems) {
    const container = document.getElementById('poemsList');
    
    if (poems.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-file-alt"></i>
                <h3>暂无诗词</h3>
                <p>当前分类下还没有添加诗词，敬请期待！</p>
            </div>
        `;
        return;
    }

    container.innerHTML = poems.map(poem => `
        <div class="poem-card">
            <div class="poem-header">
                <h2 class="poem-title">${poem.title}</h2>
                <p class="poem-author">${poem.author}</p>
            </div>
            <div class="poem-content">
                <div class="poem-text">${poem.content.replace(/\n/g, '<br>')}</div>
                <div class="poem-meta">
                    <div class="date-added">
                        <i class="far fa-calendar-plus"></i> 添加于 ${formatDate(poem.addedDate)}
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// 触发卡片动画
function triggerCardAnimations() {
    const cards = document.querySelectorAll('.poem-card');
    
    cards.forEach((card, index) => {
        // 设置延迟，让卡片依次出现
        setTimeout(() => {
            card.classList.add('animated');
        }, index * 100); // 每个卡片延迟100ms
    });
}

// 排序函数
function sortPoems(sortBy) {
    const sortedPoems = [...poemsData];
    
    switch(sortBy) {
        case 'date':
            // 按添加日期降序排列（最新的在前）
            sortedPoems.sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate));
            break;
        case 'title':
            // 按标题拼音排序
            sortedPoems.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
            break;
        case 'author':
            // 按作者拼音排序
            sortedPoems.sort((a, b) => a.author.localeCompare(b.author, 'zh-CN'));
            break;
        default:
            // 默认按ID排序
            sortedPoems.sort((a, b) => a.id - b.id);
    }
    
    displayPoems(sortedPoems);
    
    // 重新触发动画
    setTimeout(() => {
        triggerCardAnimations();
        addCardHoverEffects();
    }, 50);
}

// 页面加载时默认按添加时间排序
document.addEventListener('DOMContentLoaded', () => {
    // 添加页面加载动画
    document.body.classList.add('loaded');
    
    sortPoems('date');
    
    // 添加排序按钮事件监听
    document.querySelectorAll('.sort-btn').forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的active类
            document.querySelectorAll('.sort-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // 为当前按钮添加active类
            this.classList.add('active');
            
            // 执行排序
            const sortBy = this.getAttribute('data-sort');
            sortPoems(sortBy);
        });
    });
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
    const cards = document.querySelectorAll('.poem-card');
    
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
