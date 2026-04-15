// 游戏数据
const gameData = {
    males: [],
    purchasedMales: [],
    gold: 5,
    currentPage: 1,
    totalPages: 5,
    currentDay: 1
};

// 生活模拟的活动描述
const activities = [
    '在20000平米的豪华别墅里醒来',
    '乘坐私人飞机前往马尔代夫度假',
    '在米其林三星餐厅享用早餐',
    '购买了两个亿的奢侈品',
    '乘坐私人游艇出海',
    '在私人岛屿上举办派对',
    '乘坐火箭前往太空游玩',
    '在巴黎时装周前排看秀',
    '购买了一座私人岛屿',
    '在迪拜帆船酒店住总统套房',
    '乘坐直升机俯瞰城市',
    '在私人影院观看最新电影',
    '在豪华SPA中心享受全身护理',
    '购买了限量版跑车',
    '在皇家赌场豪赌',
    '与顶级设计师定制服装',
    '在私人高尔夫球场打球',
    '乘坐豪华邮轮环游世界',
    '在北极看极光',
    '在热带雨林探险',
    '在私人停机坪迎接私人飞机',
    '在豪华游艇上举办比基尼派对',
    '在巴黎香榭丽舍大街血拼',
    '在纽约时代广场包场',
    '在东京银座购买整个商场',
    '在瑞士阿尔卑斯山滑雪',
    '在澳大利亚大堡礁潜水',
    '在意大利托斯卡纳庄园度假',
    '在法国波尔多酒庄品红酒',
    '在泰国普吉岛海滩晒太阳',
    '在韩国首尔购物',
    '在日本东京吃米其林料理',
    '在英国伦敦看音乐剧',
    '在美国洛杉矶好莱坞追星',
    '在俄罗斯莫斯科参观克里姆林宫',
    '在中国北京故宫游览',
    '在埃及金字塔探险',
    '在印度泰姬陵拍照',
    '在巴西里约热内卢看足球赛',
    '在阿根廷布宜诺斯艾利斯探戈',
    '在家楼下的便利店买零食',
    '在小区花园散步',
    '在附近的咖啡厅喝下午茶',
    '在商场逛到脚酸',
    '在电影院看午夜场电影',
    '在KTV唱歌到天亮',
    '在火锅店里大快朵颐',
    '在夜市吃小吃',
    '在公园野餐',
    '在健身房挥洒汗水'
];

// 生活模拟的交互描述
const interactions = [
    '带着{names}出去逛街',
    '和{names}一起吃晚餐',
    '与{names}在私人泳池游泳',
    '和{names}看星星',
    '与{names}在豪华酒店度过夜晚',
    '和{names}一起做SPA',
    '与{names}在私人影院看电影',
    '和{names}一起健身',
    '与{names}在厨房一起做饭',
    '和{names}睡觉一整天',
    '与{names}热情拥吻',
    '和{names}在沙发上亲密拥抱',
    '与{names}在卧室里缠绵悱恻',
    '和{names}在浴缸里鸳鸯戏水',
    '与{names}在阳台上激情热吻',
    '和{names}在私人泳池边耳鬓厮磨',
    '与{names}在豪华床上翻云覆雨',
    '和{names}在跑车里深情拥吻',
    '与{names}在沙滩上浪漫接吻',
    '和{names}在篝火旁拥抱取暖',
    '与{names}在电梯里激情热吻',
    '和{names}在厨房里边做饭边接吻',
    '与{names}在电影院黑暗中偷偷接吻',
    '和{names}在山顶上拥吻看日出',
    '与{names}在私人飞机上亲密互动',
    '和{names}在游艇上浪漫约会',
    '与{names}在SPA中心互相按摩',
    '和{names}在健身房里亲密接触',
    '与{names}在超市里手牵手购物',
    '和{names}在公园里甜蜜散步',
    '与{names}在家看电影时拥抱在一起',
    '和{names}在餐厅里互相喂饭',
    '与{names}在KTV里情歌对唱',
    '和{names}在火锅店里互相夹菜',
    '与{names}在夜市里手牵手逛吃',
    '和{names}在野餐时互相喂水果',
    '与{names}在健身房里互相鼓励',
    '和{names}在便利店一起挑零食',
    '与{names}在小区花园里散步聊天',
    '和{names}在咖啡厅里甜蜜对视'
];

// DOM元素
const elements = {
    startPage: document.getElementById('start-page'),
    introPage: document.getElementById('intro-page'),
    buyPage: document.getElementById('buy-page'),
    purchasedPage: document.getElementById('purchased-page'),
    lifePage: document.getElementById('life-page'),
    endPage: document.getElementById('end-page'),
    startButton: document.getElementById('start-button'),
    continueButton: document.getElementById('continue-button'),
    prevPage: document.getElementById('prev-page'),
    nextPage: document.getElementById('next-page'),
    submitButton: document.getElementById('submit-button'),
    startLifeButton: document.getElementById('start-life-button'),
    nextDayButton: document.getElementById('next-day-button'),
    restartButton: document.getElementById('restart-button'),
    gold: document.getElementById('gold'),
    purchasedCount: document.getElementById('purchased-count'),
    currentPage: document.getElementById('current-page'),
    maleList: document.getElementById('male-list'),
    purchasedList: document.getElementById('purchased-list'),
    lifeContent: document.getElementById('life-content'),
    dayNumber: document.getElementById('day-number')
};

// 初始化游戏
function initGame() {
    // 从名单文件中加载男星数据
    loadMales();
    
    // 绑定事件监听器
    bindEventListeners();
}

// 从名单文件中加载男星数据
function loadMales() {
    // 从名单.txt文件中读取数据
    const maleNames = [
        '宋威龙', '王鹤棣', '吴磊', '张凌赫', '邓为',
        '许凯', '林一', '王安宇', '侯明昊', '陈哲远',
        '于适', '陈星旭', '李昀锐', '曾舜晞', '易烊千玺',
        '朱正廷', '王子异', '张新成', '周翊然', '黄俊捷',
        '黎深', '猪某'
    ];
    
    gameData.males = maleNames.map((name, index) => ({
        id: index + 1,
        name: name,
        purchased: false
    }));
}

// 绑定事件监听器
function bindEventListeners() {
    elements.startButton.addEventListener('click', startGame);
    elements.continueButton.addEventListener('click', showBuyPage);
    elements.prevPage.addEventListener('click', () => changePage(-1));
    elements.nextPage.addEventListener('click', () => changePage(1));
    elements.submitButton.addEventListener('click', showPurchasedPage);
    elements.startLifeButton.addEventListener('click', startLifeSimulation);
    elements.nextDayButton.addEventListener('click', nextDay);
    elements.restartButton.addEventListener('click', restartGame);
}

// 开始游戏
function startGame() {
    elements.startPage.classList.add('hidden');
    elements.introPage.classList.remove('hidden');
}

// 显示购买页面
function showBuyPage() {
    elements.introPage.classList.add('hidden');
    elements.buyPage.classList.remove('hidden');
    updateBuyPage();
}

// 更新购买页面
function updateBuyPage() {
    elements.gold.textContent = gameData.gold;
    elements.purchasedCount.textContent = gameData.purchasedMales.length;
    elements.currentPage.textContent = gameData.currentPage;
    
    // 计算当前页显示的男星
    const startIndex = (gameData.currentPage - 1) * 5;
    const endIndex = startIndex + 5;
    const currentMales = gameData.males.slice(startIndex, endIndex);
    
    // 渲染男星列表
    elements.maleList.innerHTML = '';
    currentMales.forEach(male => {
        const maleItem = document.createElement('div');
        maleItem.className = `male-item ${male.purchased ? 'purchased' : ''}`;
        maleItem.textContent = male.name;
        maleItem.addEventListener('click', () => togglePurchase(male));
        elements.maleList.appendChild(maleItem);
    });
    
    // 更新按钮状态
    elements.prevPage.disabled = gameData.currentPage === 1;
    elements.nextPage.disabled = gameData.currentPage === gameData.totalPages;
    
    // 显示/隐藏提交按钮
    if (gameData.purchasedMales.length === 5) {
        elements.submitButton.classList.remove('hidden');
    } else {
        elements.submitButton.classList.add('hidden');
    }
}

// 切换购买状态
function togglePurchase(male) {
    if (male.purchased) {
        // 取消购买
        male.purchased = false;
        gameData.purchasedMales = gameData.purchasedMales.filter(m => m.id !== male.id);
        gameData.gold += 1;
    } else {
        // 购买
        if (gameData.gold > 0 && gameData.purchasedMales.length < 5) {
            male.purchased = true;
            gameData.purchasedMales.push(male);
            gameData.gold -= 1;
        }
    }
    updateBuyPage();
}

// 切换页面
function changePage(direction) {
    const newPage = gameData.currentPage + direction;
    if (newPage >= 1 && newPage <= gameData.totalPages) {
        gameData.currentPage = newPage;
        updateBuyPage();
    }
}

// 显示购买完成页面
function showPurchasedPage() {
    elements.buyPage.classList.add('hidden');
    elements.purchasedPage.classList.remove('hidden');
    
    // 渲染已购买的男星
    elements.purchasedList.innerHTML = '';
    gameData.purchasedMales.forEach(male => {
        const purchasedItem = document.createElement('div');
        purchasedItem.className = 'purchased-item';
        purchasedItem.textContent = male.name;
        elements.purchasedList.appendChild(purchasedItem);
    });
}

// 开始生活模拟
function startLifeSimulation() {
    elements.purchasedPage.classList.add('hidden');
    elements.lifePage.classList.remove('hidden');
    gameData.currentDay = 1;
    updateLifePage();
}

// 更新生活模拟页面
function updateLifePage() {
    elements.dayNumber.textContent = gameData.currentDay;
    elements.lifeContent.textContent = generateDayActivity();
    
    // 隐藏/显示下一天按钮
    if (gameData.currentDay === 30) {
        elements.nextDayButton.textContent = '结束游戏';
    } else {
        elements.nextDayButton.textContent = '下一天';
    }
}

// 生成当天活动
function generateDayActivity() {
    // 随机选择1-5个男星
    const numMales = Math.floor(Math.random() * 5) + 1;
    const selectedMales = [];
    
    // 随机选择男星
    const shuffledMales = [...gameData.purchasedMales].sort(() => Math.random() - 0.5);
    for (let i = 0; i < numMales; i++) {
        selectedMales.push(shuffledMales[i].name);
    }
    
    // 格式化男星名字
    let namesString = '';
    if (selectedMales.length === 1) {
        namesString = selectedMales[0];
    } else if (selectedMales.length === 2) {
        namesString = selectedMales.join('和');
    } else {
        namesString = selectedMales.slice(0, -1).join('、') + '和' + selectedMales[selectedMales.length - 1];
    }
    
    // 生成多个活动和交互
    const numActivities = Math.floor(Math.random() * 2) + 1; // 1-2个活动
    const numInteractions = Math.floor(Math.random() * 2) + 1; // 1-2个交互
    
    const selectedActivities = [];
    const selectedInteractions = [];
    
    // 随机选择活动
    for (let i = 0; i < numActivities; i++) {
        const activity = activities[Math.floor(Math.random() * activities.length)];
        selectedActivities.push(activity);
    }
    
    // 随机选择交互
    for (let i = 0; i < numInteractions; i++) {
        const interaction = interactions[Math.floor(Math.random() * interactions.length)];
        selectedInteractions.push(interaction.replace('{names}', namesString));
    }
    
    // 连接词
    const connectors = ['然后', '接着', '之后', '随后', '晚上'];
    
    // 组合描述
    let description = '';
    
    // 添加活动
    for (let i = 0; i < selectedActivities.length; i++) {
        if (i > 0) {
            description += `，${connectors[Math.floor(Math.random() * connectors.length)]}`;
        }
        description += selectedActivities[i];
    }
    
    // 添加交互
    for (let i = 0; i < selectedInteractions.length; i++) {
        description += `，${connectors[Math.floor(Math.random() * connectors.length)]}${selectedInteractions[i]}`;
    }
    
    // 添加一些修饰语
    const modifiers = ['奢侈地', '浪漫地', '热情地', '甜蜜地', '疯狂地', '温馨地', '激情地', '幸福地'];
    if (Math.random() > 0.5) {
        const modifier = modifiers[Math.floor(Math.random() * modifiers.length)];
        description = description.replace('，', `，${modifier}`);
    }
    
    return description + '。';
}

// 下一天
function nextDay() {
    if (gameData.currentDay === 30) {
        // 游戏结束
        elements.lifePage.classList.add('hidden');
        elements.endPage.classList.remove('hidden');
    } else {
        gameData.currentDay++;
        updateLifePage();
    }
}

// 重新开始游戏
function restartGame() {
    // 重置游戏数据
    gameData.purchasedMales = [];
    gameData.gold = 5;
    gameData.currentPage = 1;
    gameData.currentDay = 1;
    
    // 重置男星购买状态
    gameData.males.forEach(male => {
        male.purchased = false;
    });
    
    // 显示开始页面
    elements.endPage.classList.add('hidden');
    elements.startPage.classList.remove('hidden');
}

// 初始化游戏
initGame();