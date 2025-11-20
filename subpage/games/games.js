// 游戏数据
const gamesData = [
    {
        id: 1,
        title: "星海探索",
        summary: "在浩瀚宇宙中探索未知星球，建立你的星际帝国。",
        publishDate: "2024-02-05",
        gameFile: "games/star-explorer.html"
    },
    {
        id: 2,
        title: "剑与魔法",
        summary: "经典RPG冒险，体验中世纪奇幻世界的魅力。",
        publishDate: "2024-02-03",
        gameFile: "games/sword-magic.html"
    },
    {
        id: 3,
        title: "极速飞车",
        summary: "感受速度与激情，在赛道上展现你的驾驶技术。",
        publishDate: "2024-02-01",
        gameFile: "games/speed-racer.html"
    },
    {
        id: 4,
        title: "解谜大师",
        summary: "挑战你的逻辑思维，解开层层谜题。",
        publishDate: "2024-01-29",
        gameFile: "games/puzzle-master.html"
    },
    {
        id: 5,
        title: "农场物语",
        summary: "经营你的梦想农场，享受田园生活的乐趣。",
        publishDate: "2024-01-27",
        gameFile: "games/farm-story.html"
    },
    {
        id: 6,
        title: "像素冒险",
        summary: "复古像素风格，重温经典平台跳跃游戏。",
        publishDate: "2024-01-25",
        gameFile: "games/pixel-adventure.html"
    },
    {
        id: 7,
        title: "音乐节奏",
        summary: "跟随音乐节奏，挑战你的反应速度。",
        publishDate: "2024-01-23",
        gameFile: "games/music-rhythm.html"
    },
    {
        id: 8,
        title: "生存挑战",
        summary: "在荒野中求生，面对各种生存考验。",
        publishDate: "2024-01-21",
        gameFile: "games/survival-challenge.html"
    }
];

// 日期格式化函数
function formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

// 显示游戏列表
function displayGames(games) {
    const container = document.getElementById('gamesList');
    
    if (games.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-gamepad"></i>
                <h3>暂无游戏</h3>
                <p>当前分类下还没有发布游戏，敬请期待！</p>
            </div>
        `;
        return;
    }

    container.innerHTML = games.map(game => `
        <a href="${game.gameFile}" class="game-card">
            <div class="game-card-content">
                <h3 class="game-title">${game.title}</h3>
                <p class="game-summary">${game.summary}</p>
                <div class="game-meta">
                    <div class="game-date">
                        <i class="far fa-calendar"></i>
                        ${formatDate(game.publishDate)}
                    </div>
                    <div class="play-now">
                        开始游戏 <i class="fas fa-play"></i>
                    </div>
                </div>
            </div>
        </a>
    `).join('');
}

// 触发卡片动画
function triggerCardAnimations() {
    const cards = document.querySelectorAll('.game-card');
    
    cards.forEach((card, index) => {
        // 设置延迟，让卡片依次出现
        setTimeout(() => {
            card.classList.add('animated');
        }, index * 80); // 每个卡片延迟80ms
    });
}

// 页面加载时显示游戏
document.addEventListener('DOMContentLoaded', () => {
    // 添加页面加载动画
    document.body.classList.add('loaded');
    
    // 默认按发布日期降序排列（最新的在前）
    const sortedGames = [...gamesData].sort((a, b) => 
        new Date(b.publishDate) - new Date(a.publishDate)
    );
    displayGames(sortedGames);
    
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
    const cards = document.querySelectorAll('.game-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.03)';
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
