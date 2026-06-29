// ==================== 食物数据（含热量：千卡/份） ====================
const foodData = {
  staple: [
    { name: "白米饭", cal: 200 },
    { name: "蛋炒饭", cal: 380 },
    { name: "馒头", cal: 220 },
    { name: "面条", cal: 280 },
    { name: "饺子(10个)", cal: 350 },
    { name: "包子(2个)", cal: 300 },
    { name: "油泼面", cal: 420 },
    { name: "兰州拉面", cal: 350 },
    { name: "葱油拌面", cal: 400 },
    { name: "炒河粉", cal: 380 },
    { name: "煲仔饭", cal: 450 },
    { name: "扬州炒饭", cal: 400 },
    { name: "刀削面", cal: 320 },
    { name: "担担面", cal: 380 },
    { name: "热干面", cal: 360 },
    { name: "手抓饼", cal: 340 },
    { name: "花卷", cal: 180 },
    { name: "小米粥", cal: 80 },
    { name: "皮蛋瘦肉粥", cal: 150 },
    { name: "肉夹馍", cal: 350 },
    { name: "酸辣粉", cal: 320 },
    { name: "过桥米线", cal: 380 },
    { name: "炸酱面", cal: 400 },
    { name: "肠粉", cal: 180 },
    { name: "烧麦(4个)", cal: 250 },
    { name: "糯米饭", cal: 300 },
    { name: "紫米饭", cal: 200 },
    { name: "阳春面", cal: 260 },
    { name: "大饼", cal: 280 },
    { name: "锅贴(6个)", cal: 320 }
  ],
  soup: [
    { name: "紫菜蛋花汤", cal: 45 },
    { name: "西红柿蛋汤", cal: 55 },
    { name: "排骨汤", cal: 120 },
    { name: "鸡汤", cal: 100 },
    { name: "豆腐汤", cal: 60 },
    { name: "酸辣汤", cal: 70 },
    { name: "冬瓜汤", cal: 35 },
    { name: "菌菇汤", cal: 50 },
    { name: "牛肉汤", cal: 110 },
    { name: "鱼头豆腐汤", cal: 90 },
    { name: "玉米排骨汤", cal: 130 },
    { name: "萝卜汤", cal: 40 },
    { name: "海带汤", cal: 35 },
    { name: "白菜豆腐汤", cal: 55 },
    { name: "银耳莲子羹", cal: 120 },
    { name: "菠菜蛋花汤", cal: 50 },
    { name: "枸杞鸡汤", cal: 95 },
    { name: "蘑菇汤", cal: 45 },
    { name: "山药排骨汤", cal: 125 },
    { name: "丝瓜汤", cal: 30 },
    { name: "白菜粉丝汤", cal: 65 },
    { name: "黄瓜蛋汤", cal: 40 },
    { name: "藕汤", cal: 80 },
    { name: "黄豆猪蹄汤", cal: 160 },
    { name: "鲫鱼豆腐汤", cal: 95 }
  ],
  dish: [
    { name: "红烧肉", cal: 350 },
    { name: "宫保鸡丁", cal: 250 },
    { name: "鱼香肉丝", cal: 220 },
    { name: "糖醋排骨", cal: 320 },
    { name: "麻婆豆腐", cal: 160 },
    { name: "回锅肉", cal: 300 },
    { name: "水煮鱼", cal: 260 },
    { name: "酸菜鱼", cal: 200 },
    { name: "番茄炒蛋", cal: 140 },
    { name: "青椒肉丝", cal: 180 },
    { name: "可乐鸡翅", cal: 280 },
    { name: "红烧排骨", cal: 300 },
    { name: "清蒸鲈鱼", cal: 120 },
    { name: "干煸豆角", cal: 160 },
    { name: "蒜蓉西兰花", cal: 80 },
    { name: "地三鲜", cal: 220 },
    { name: "干锅花菜", cal: 180 },
    { name: "醋溜白菜", cal: 70 },
    { name: "土豆炖牛肉", cal: 250 },
    { name: "红烧茄子", cal: 180 },
    { name: "木须肉", cal: 190 },
    { name: "京酱肉丝", cal: 240 },
    { name: "辣子鸡", cal: 280 },
    { name: "可乐鸡腿", cal: 260 },
    { name: "葱爆羊肉", cal: 220 },
    { name: "蚝油生菜", cal: 60 },
    { name: "蒜蓉粉丝蒸虾", cal: 150 },
    { name: "干锅土豆片", cal: 200 },
    { name: "肉末茄子", cal: 190 },
    { name: "啤酒鸭", cal: 300 },
    { name: "小炒肉", cal: 260 },
    { name: "白灼菜心", cal: 50 },
    { name: "红烧鸡块", cal: 240 },
    { name: "孜然羊肉", cal: 230 },
    { name: "蒜蓉蒸扇贝", cal: 100 },
    { name: "韭黄炒蛋", cal: 130 },
    { name: "蚝油牛肉", cal: 200 },
    { name: "干煸四季豆", cal: 150 },
    { name: "泡椒凤爪", cal: 180 },
    { name: "酸辣土豆丝", cal: 140 }
  ],
  fruit: [
    { name: "苹果", cal: 85 },
    { name: "香蕉", cal: 115 },
    { name: "橙子", cal: 70 },
    { name: "西瓜(300g)", cal: 90 },
    { name: "草莓(200g)", cal: 65 },
    { name: "葡萄(200g)", cal: 120 },
    { name: "猕猴桃", cal: 55 },
    { name: "芒果", cal: 100 },
    { name: "梨", cal: 80 },
    { name: "柚子(2瓣)", cal: 60 },
    { name: "蓝莓(100g)", cal: 55 },
    { name: "车厘子(100g)", cal: 65 },
    { name: "哈密瓜(300g)", cal: 100 },
    { name: "火龙果", cal: 90 },
    { name: "菠萝(200g)", cal: 85 },
    { name: "橘子", cal: 45 },
    { name: "荔枝(10颗)", cal: 100 },
    { name: "龙眼(10颗)", cal: 70 },
    { name: "山竹(3个)", cal: 80 },
    { name: "石榴", cal: 120 },
    { name: "水蜜桃", cal: 75 },
    { name: "枇杷(5个)", cal: 65 },
    { name: "杨梅(100g)", cal: 40 },
    { name: "杏子(3个)", cal: 50 },
    { name: "青提(200g)", cal: 110 }
  ]
};

// ==================== 减肥建议系统 ====================
function getDietAdvice(totalCal) {
  if (totalCal <= 300) {
    return {
      level: 'excellent',
      emoji: '💚',
      label: '非常适合减肥',
      text: '这顿搭配热量很低，对减肥非常友好！放心吃，完全没负担。',
      color: '#10b981'
    };
  } else if (totalCal <= 500) {
    return {
      level: 'good',
      emoji: '✅',
      label: '比较适合减肥',
      text: '热量适中，减肥期间可以放心吃。建议主食稍微减量效果更好。',
      color: '#22c55e'
    };
  } else if (totalCal <= 700) {
    return {
      level: 'moderate',
      emoji: '⚠️',
      label: '减肥需注意',
      text: '热量偏高，减肥的话建议减少一半主食，或者去掉汤类。',
      color: '#f59e0b'
    };
  } else if (totalCal <= 900) {
    return {
      level: 'high',
      emoji: '🔴',
      label: '不太适合减肥',
      text: '热量较高，减肥期间建议少吃。如果一定要吃，主食只吃1/3，菜选清淡做法。',
      color: '#ef4444'
    };
  } else {
    return {
      level: 'danger',
      emoji: '💣',
      label: '减肥红灯！',
      text: '热量爆表！这顿堪比欺骗餐。减肥的朋友建议重新随机，或者今天多做半小时有氧。',
      color: '#dc2626'
    };
  }
}

function getSingleDietAdvice(category, cal) {
  const thresholds = {
    staple: [
      { max: 150, emoji: '💚', label: '低卡主食', text: '热量很低，减肥友好！', color: '#10b981' },
      { max: 250, emoji: '✅', label: '适中主食', text: '热量适中，可正常食用。', color: '#22c55e' },
      { max: 350, emoji: '⚠️', label: '偏高主食', text: '热量偏高，减肥建议吃半份。', color: '#f59e0b' },
      { max: Infinity, emoji: '🔴', label: '高卡主食', text: '热量较高，减肥建议选别的。', color: '#ef4444' }
    ],
    soup: [
      { max: 60, emoji: '💚', label: '低卡汤', text: '非常清淡，敞开喝！', color: '#10b981' },
      { max: 100, emoji: '✅', label: '适中汤品', text: '热量适中，正常喝。', color: '#22c55e' },
      { max: 140, emoji: '⚠️', label: '偏高汤品', text: '汤里油脂多，少喝点。', color: '#f59e0b' },
      { max: Infinity, emoji: '🔴', label: '高卡汤品', text: '浓郁型汤，减肥少喝。', color: '#ef4444' }
    ],
    dish: [
      { max: 120, emoji: '💚', label: '低卡菜', text: '清淡健康，减肥首选！', color: '#10b981' },
      { max: 200, emoji: '✅', label: '适中菜肴', text: '热量适中，可正常吃。', color: '#22c55e' },
      { max: 280, emoji: '⚠️', label: '偏高菜肴', text: '油大，减肥少吃一半。', color: '#f59e0b' },
      { max: Infinity, emoji: '🔴', label: '高卡菜肴', text: '高油高糖，减肥慎选。', color: '#ef4444' }
    ],
    fruit: [
      { max: 60, emoji: '💚', label: '低糖水果', text: '低糖低卡，放心吃！', color: '#10b981' },
      { max: 85, emoji: '✅', label: '适中水果', text: '糖分适中，适量吃。', color: '#22c55e' },
      { max: 110, emoji: '⚠️', label: '偏高水果', text: '糖分偏高，少吃一点。', color: '#f59e0b' },
      { max: Infinity, emoji: '🔴', label: '高糖水果', text: '糖分较高，减肥限量。', color: '#ef4444' }
    ]
  };

  const list = thresholds[category];
  for (const t of list) {
    if (cal <= t.max) return t;
  }
  return list[list.length - 1];
}

// ==================== 历史记录 ====================
const MAX_HISTORY = 20;
let history = [];

try {
  const saved = localStorage.getItem('randomFood_history_v2');
  if (saved) history = JSON.parse(saved);
} catch (e) { history = []; }

function saveHistory() {
  try {
    localStorage.setItem('randomFood_history_v2', JSON.stringify(history));
  } catch (e) { /* ignore */ }
}

function addHistory(category, items) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  const totalCal = items.reduce((s, i) => s + i.cal, 0);
  history.unshift({ time: timeStr, category, items, totalCal, timestamp: now.getTime() });
  if (history.length > MAX_HISTORY) history.pop();
  saveHistory();
  renderHistory();
}

// ==================== 随机逻辑 ====================
function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomPick(category) {
  const item = getRandomItem(foodData[category]);
  addHistory(category, [item]);
  renderSingleResult(category, item);
  animateButton(category);
}

function randomAll() {
  const results = [];
  for (const cat of ['staple', 'soup', 'dish', 'fruit']) {
    const item = getRandomItem(foodData[cat]);
    results.push({ ...item, category: cat });
  }
  addHistory('all', results);
  renderAllResult(results);
  animateButton('all');
}

// ==================== UI 渲染 ====================
function renderSingleResult(category, item) {
  const area = document.getElementById('resultArea');
  const emoji = getCategoryEmoji(category);
  const advice = getSingleDietAdvice(category, item.cal);

  area.innerHTML = `
    <div class="result-single-card">
      <div class="result-main">
        <span class="result-emoji">${emoji}</span>
        <span class="result-name">${item.name}</span>
      </div>
      <div class="result-cal-badge" style="background:${advice.color}20; color:${advice.color}; border-color:${advice.color}40">
        🔥 ${item.cal}千卡
      </div>
      <div class="result-advice-tag" style="background:${advice.color}15; color:${advice.color}">
        ${advice.emoji} ${advice.label} · ${advice.text}
      </div>
    </div>
  `;

  renderCaloriePanel([item], category);
}

function renderAllResult(items) {
  const area = document.getElementById('resultArea');
  const totalCal = items.reduce((s, i) => s + i.cal, 0);
  const advice = getDietAdvice(totalCal);

  area.innerHTML = `
    <div class="result-all-grid">
      ${items.map(i => `
        <div class="result-all-item">
          <span class="result-emoji">${getCategoryEmoji(i.category)}</span>
          <span class="result-name">${i.name}</span>
          <span class="result-mini-cal">${i.cal}kcal</span>
        </div>
      `).join('')}
    </div>
    <div class="result-all-summary" style="border-color:${advice.color}40; background:${advice.color}10;">
      <div class="summary-cal">🔥 总热量：${totalCal} 千卡</div>
      <div class="summary-advice" style="color:${advice.color}">
        ${advice.emoji} ${advice.label} · ${advice.text}
      </div>
    </div>
  `;

  renderCaloriePanel(items, 'all');
}

function renderCaloriePanel(items, category) {
  const panel = document.getElementById('caloriePanel');
  const totalCal = items.reduce((s, i) => s + i.cal, 0);
  const maxCal = category === 'all' ? Math.max(...items.map(i => i.cal), 1) : items[0].cal;
  const maxBar = category === 'all' ? 500 : Math.max(maxCal, 500);

  document.getElementById('calorieTotal').textContent = `总计 ${totalCal} 千卡`;

  const barsHtml = items.map(i => {
    const pct = Math.min((i.cal / maxBar) * 100, 100);
    const cat = i.category || category;
    return `
      <div class="calorie-bar-row">
        <span class="calorie-bar-label">${getCategoryEmoji(cat)} ${i.name}</span>
        <div class="calorie-bar-track">
          <div class="calorie-bar-fill" style="width:${pct}%; background:${getBarColor(cat, i.cal)}"></div>
        </div>
        <span class="calorie-bar-value">${i.cal}kcal</span>
      </div>
    `;
  }).join('');

  document.getElementById('calorieBars').innerHTML = barsHtml;

  if (category === 'all') {
    const advice = getDietAdvice(totalCal);
    document.getElementById('dietAdvice').innerHTML = `
      <div class="advice-card" style="border-left-color:${advice.color}">
        <div class="advice-header">
          <span class="advice-emoji">${advice.emoji}</span>
          <span class="advice-label" style="color:${advice.color}">${advice.label}</span>
        </div>
        <div class="advice-text">${advice.text}</div>
        <div class="advice-tip">💡 减肥建议晚餐总热量控制在 400-600 千卡最佳</div>
      </div>
    `;
  } else {
    const advice = getSingleDietAdvice(category, items[0].cal);
    document.getElementById('dietAdvice').innerHTML = `
      <div class="advice-card" style="border-left-color:${advice.color}">
        <div class="advice-header">
          <span class="advice-emoji">${advice.emoji}</span>
          <span class="advice-label" style="color:${advice.color}">${advice.label}</span>
        </div>
        <div class="advice-text">${advice.text}</div>
      </div>
    `;
  }

  panel.style.display = 'block';
  panel.style.animation = 'none';
  panel.offsetHeight;
  panel.style.animation = 'fadeInUp 0.4s ease';
}

function getBarColor(cat, cal) {
  if (cal <= 60) return '#10b981';
  if (cal <= 120) return '#22c55e';
  if (cal <= 200) return '#f59e0b';
  if (cal <= 300) return '#f97316';
  return '#ef4444';
}

function renderHistory() {
  const list = document.getElementById('historyList');
  if (history.length === 0) {
    list.innerHTML = '<div class="history-empty">暂无记录</div>';
    return;
  }
  list.innerHTML = history.map((h, idx) => {
    let catLabel;
    if (h.category === 'all') {
      catLabel = '🎲 全部';
    } else {
      catLabel = `${getCategoryEmoji(h.category)} ${getCategoryName(h.category)}`;
    }
    return `
      <div class="history-item">
        <span class="history-time">${h.time}</span>
        <span class="history-cat">${catLabel}</span>
        <span class="history-arrow">→</span>
        <div class="history-foods">
          ${h.items.map(i => `<span>${i.name}</span>`).join('')}
        </div>
        <span class="history-cal">${h.totalCal}kcal</span>
      </div>
    `;
  }).join('');
}

function animateButton(category) {
  const btnMap = { staple: 'staple', soup: 'soup', dish: 'dish', fruit: 'fruit', all: 'all' };
  const btn = document.querySelector(`.btn-${btnMap[category]}`);
  if (!btn) return;
  btn.style.transform = 'scale(1.08)';
  setTimeout(() => { btn.style.transform = ''; }, 200);
}

// ==================== 工具函数 ====================
function getCategoryEmoji(cat) {
  const map = { staple: '🍚', soup: '🥣', dish: '🥘', fruit: '🍎' };
  return map[cat] || '🍽️';
}

function getCategoryName(cat) {
  const map = { staple: '主食', soup: '汤', dish: '菜', fruit: '水果', all: '全部' };
  return map[cat] || cat;
}

// ==================== 初始化 ====================
renderHistory();
