// ==================== 食物数据 ====================
const foodData = {
  staple: [
    "白米饭", "蛋炒饭", "馒头", "面条", "饺子",
    "包子", "油泼面", "兰州拉面", "葱油拌面", "炒河粉",
    "煲仔饭", "扬州炒饭", "刀削面", "担担面", "热干面",
    "手抓饼", "花卷", "小米粥", "皮蛋瘦肉粥", "肉夹馍",
    "酸辣粉", "过桥米线", "炸酱面", "肠粉", "烧麦",
    "糯米饭", "紫米饭", "阳春面", "大饼", "锅贴"
  ],
  soup: [
    "紫菜蛋花汤", "西红柿蛋汤", "排骨汤", "鸡汤", "豆腐汤",
    "酸辣汤", "冬瓜汤", "菌菇汤", "牛肉汤", "鱼头豆腐汤",
    "玉米排骨汤", "萝卜汤", "海带汤", "白菜豆腐汤", "银耳莲子羹",
    "菠菜蛋花汤", "枸杞鸡汤", "蘑菇汤", "山药排骨汤", "丝瓜汤",
    "白菜粉丝汤", "黄瓜蛋汤", "藕汤", "黄豆猪蹄汤", "鲫鱼豆腐汤"
  ],
  dish: [
    "红烧肉", "宫保鸡丁", "鱼香肉丝", "糖醋排骨", "麻婆豆腐",
    "回锅肉", "水煮鱼", "酸菜鱼", "番茄炒蛋", "青椒肉丝",
    "可乐鸡翅", "红烧排骨", "清蒸鲈鱼", "干煸豆角", "蒜蓉西兰花",
    "地三鲜", "干锅花菜", "醋溜白菜", "土豆炖牛肉", "红烧茄子",
    "木须肉", "京酱肉丝", "辣子鸡", "可乐鸡腿", "葱爆羊肉",
    "蚝油生菜", "蒜蓉粉丝蒸虾", "干锅土豆片", "肉末茄子", "啤酒鸭",
    "小炒肉", "白灼菜心", "红烧鸡块", "孜然羊肉", "蒜蓉蒸扇贝",
    "韭黄炒蛋", "蚝油牛肉", "干煸四季豆", "泡椒凤爪", "酸辣土豆丝"
  ],
  fruit: [
    "苹果", "香蕉", "橙子", "西瓜", "草莓",
    "葡萄", "猕猴桃", "芒果", "梨", "柚子",
    "蓝莓", "车厘子", "哈密瓜", "火龙果", "菠萝",
    "橘子", "荔枝", "龙眼", "山竹", "石榴",
    "水蜜桃", "枇杷", "杨梅", "杏子", "青提"
  ]
};

// ==================== 历史记录 ====================
const MAX_HISTORY = 20;
let history = [];

// 从 localStorage 加载历史
try {
  const saved = localStorage.getItem('randomFood_history');
  if (saved) {
    history = JSON.parse(saved);
  }
} catch (e) {
  history = [];
}

function saveHistory() {
  try {
    localStorage.setItem('randomFood_history', JSON.stringify(history));
  } catch (e) { /* ignore */ }
}

function addHistory(category, foods) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  history.unshift({ time: timeStr, category, foods, timestamp: now.getTime() });
  if (history.length > MAX_HISTORY) {
    history.pop();
  }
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
  renderResult([{ emoji: getCategoryEmoji(category), name: item, category }], false);
  animateButton(category);
}

function randomAll() {
  const results = [];
  for (const cat of ['staple', 'soup', 'dish', 'fruit']) {
    const item = getRandomItem(foodData[cat]);
    results.push({ emoji: getCategoryEmoji(cat), name: item, category: cat });
  }
  addHistory('all', results.map(r => r.name));
  renderResult(results, true);
  animateButton('all');
}

function getCategoryEmoji(cat) {
  const map = { staple: '🍚', soup: '🥣', dish: '🥘', fruit: '🍎' };
  return map[cat] || '🍽️';
}

function getCategoryName(cat) {
  const map = { staple: '主食', soup: '汤', dish: '菜', fruit: '水果', all: '全部' };
  return map[cat] || cat;
}

// ==================== UI 渲染 ====================
function renderResult(items, isAll) {
  const area = document.getElementById('resultArea');
  if (isAll) {
    area.innerHTML = `<div class="result-content">${items.map(i =>
      `<div class="result-tag">${i.emoji} ${i.name}</div>`
    ).join('')}</div>`;
  } else {
    const item = items[0];
    area.innerHTML = `<div class="result-tag single">${item.emoji} ${item.name}</div>`;
  }
}

function renderHistory() {
  const list = document.getElementById('historyList');
  if (history.length === 0) {
    list.innerHTML = '<div class="history-empty">暂无记录</div>';
    return;
  }
  list.innerHTML = history.map((h, idx) => {
    const catLabel = h.category === 'all' ? '🎲全部' : `${getCategoryEmoji(h.category)}${getCategoryName(h.category)}`;
    return `
      <div class="history-item">
        <span class="history-time">${h.time}</span>
        <span style="font-size:13px;">${catLabel}</span>
        <span style="color:#cbd5e0;">→</span>
        <div class="history-foods">
          ${h.foods.map(f => `<span>${f}</span>`).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function animateButton(category) {
  const btn = document.querySelector(`.btn-${category === 'all' ? 'all' : category === 'staple' ? 'main' : category}`);
  if (!btn) return;
  btn.style.transform = 'scale(1.08)';
  setTimeout(() => { btn.style.transform = ''; }, 200);
}

// ==================== 初始化 ====================
renderHistory();
