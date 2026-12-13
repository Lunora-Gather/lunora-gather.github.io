import type { Lang } from './i18n';

export type GameStatus = 'playable' | 'coming-soon';

export interface Game {
  id: string;
  art: number | { emblem: string; scene: string };
  featured?: boolean;
  hook: Record<Lang, string>;
  title: string;
  compactTitle?: Record<Lang, string>;
  chineseTitle?: string;
  chineseTitleTraditional?: string;
  category: string;
  categoryEn: string;
  difficulty: number;
  description: string;
  descriptionTraditional: string;
  descriptionEn: string;
  tech: string[];
  prodUrl: string;
  devUrl: string;
  accentColor: string;
  status: GameStatus;
}

export const GAMES_DATA: Game[] = [
  {
    id: 'Dirilend',
    featured: true,
    art: { emblem: '/art/dirilend.svg', scene: '/art/crossing.svg' },
    hook: { 'zh-CN': '借出方向键过桥', 'zh-TW': '借出方向鍵過橋', en: 'Lend a key to ride' },
    title: 'Dirilend',
    chineseTitle: '借向而行',
    chineseTitleTraditional: '借向而行',
    category: '经典解谜',
    categoryEn: 'Puzzle',
    difficulty: 3,
    description: '四枚方向键，和托盘共用。借出一枚，让托盘载你穿过虚空，再带齐四枚键走进出口。共 36 关，另有每日挑战。',
    descriptionTraditional: '四枚方向鍵，和托盤共用。借出一枚，讓托盤載你穿過虛空，再帶齊四枚鍵走進出口。共 36 關，另有每日挑戰。',
    descriptionEn: 'Share four direction keys with moving platforms. Ride across the void and reclaim every key before you exit. Includes 36 puzzles and a daily challenge.',
    tech: ['React', 'TypeScript', 'Web Workers'],
    prodUrl: 'https://lunora-gather.github.io/Dirilend/',
    devUrl: 'http://127.0.0.1:5173/',
    accentColor: '#43d8fa',
    status: 'playable'
  },
  {
    id: 'summit-spark',
    art: 0,
    hook: { 'zh-CN': '攀墙刷新通关纪录', 'zh-TW': '攀牆刷新通關紀錄', en: 'Race the clock' },
    title: 'Summit Spark',
    chineseTitle: '山巅微光',
    chineseTitleTraditional: '山巔微光',
    category: '平台动作',
    categoryEn: 'Platformer',
    difficulty: 5,
    description: '原创高精度平台跳跃游戏原型。包含跳跃、冲刺、攀墙等高精度操作，提供房间 PB 计时、最佳路线幽灵追逐及多项动作手感校准。',
    descriptionTraditional: '原創高精度平台跳躍遊戲原型。包含跳躍、衝刺、攀牆等高精度操作，提供房間 PB 計時、最佳路線幽靈追逐及多項動作手感校準。',
    descriptionEn: 'An original high-precision platformer prototype. Features jumping, dashing, wall climbing, room PB timers, ghost runs, and movement tuning.',
    tech: ['HTML5 Canvas', 'Vanilla JS', 'Physics'],
    prodUrl: 'https://lunora-gather.github.io/summit-spark/',
    devUrl: 'http://127.0.0.1:4173/',
    accentColor: '#0ea5e9',
    status: 'playable'
  },
  {
    id: 'YunShenChu',
    art: 1,
    hook: { 'zh-CN': '追踪云端异常信号', 'zh-TW': '追蹤雲端異常訊號', en: 'Trace signals' },
    title: 'The Deep Cloud',
    chineseTitle: '云深处',
    chineseTitleTraditional: '雲深處',
    category: '叙事探索',
    categoryEn: 'Narrative',
    difficulty: 2,
    description: '可交互的空中城市观察台。扫描隐藏频段、锁定异常信号，沿全局线索推进调查，解密云端之上的市民生活与浮空城之谜。',
    descriptionTraditional: '可互動的空中城市觀察台。掃描隱藏頻段、鎖定異常訊號，沿全域線索推進調查，解密雲端之上的市民生活與浮空城之謎。',
    descriptionEn: 'An interactive sky city observatory. Scan frequencies, lock anomalies, follow clues, and unravel the mystery of citizens\' lives above the clouds.',
    tech: ['Vite', 'React 19', 'TypeScript'],
    prodUrl: 'https://lunora-gather.github.io/YunShenChu/',
    devUrl: 'http://localhost:5173',
    accentColor: '#8b5cf6',
    status: 'playable'
  },
  {
    id: 'astra-voxel-ark',
    art: 2,
    hook: { 'zh-CN': '用方块搭建浮岛', 'zh-TW': '用方塊搭建浮島', en: 'Build sky islands' },
    title: 'Astra Voxel Ark',
    chineseTitle: '星野方舟',
    chineseTitleTraditional: '星野方舟',
    category: '沙盒建造',
    categoryEn: 'Sandbox',
    difficulty: 3,
    description: '第一人称 3D 体素浮岛探索与建造沙盒。采集和放置方块以建设属于你的星野方舟，收集界碑碎片，体验柔和日夜循环与水面星光粒子。',
    descriptionTraditional: '第一人稱 3D 體素浮島探索與建造沙盒。採集和放置方塊以建設屬於你的星野方舟，收集界碑碎片，體驗柔和日夜循環與水面星光粒子。',
    descriptionEn: 'A first-person 3D voxel floating island sandbox. Collect and place blocks, gather monument fragments, and experience day-night cycles and water particles.',
    tech: ['Three.js', 'Vite', 'TypeScript'],
    prodUrl: 'https://lunora-gather.github.io/astra-voxel-ark/',
    devUrl: 'http://localhost:5173',
    accentColor: '#10b981',
    status: 'playable'
  },
  {
    id: 'sudoku-game',
    art: 3,
    hook: { 'zh-CN': '推算每格的数字', 'zh-TW': '推算每格的數字', en: 'Solve the grid' },
    title: 'sudoku',
    chineseTitle: '数独',
    chineseTitleTraditional: '數獨',
    category: '经典解谜',
    categoryEn: 'Puzzle',
    difficulty: 2,
    description: '专业级数独解谜平台。支持经典 9x9、锯齿数独（不规则宫）、对角线数独三种模式，提供位解密求解、无限撤销及历史存档。',
    descriptionTraditional: '專業級數獨解謎平台。支援經典 9x9、鋸齒數獨（不規則宮）、對角線數獨三種模式，提供位元遮罩求解、無限復原及歷史存檔。',
    descriptionEn: 'A professional-grade Sudoku platform. Supports Classic 9x9, Jigsaw, and Diagonal modes, with bitmask solvers, infinite undo, and local saves.',
    tech: ['React 19', 'TypeScript', 'CSS Grid'],
    prodUrl: 'https://lunora-gather.github.io/sudoku-game/',
    devUrl: 'http://127.0.0.1:5173/sudoku-game/',
    accentColor: '#f59e0b',
    status: 'playable'
  },
  {
    id: 'minesweeper-game',
    art: 4,
    hook: { 'zh-CN': '根据数字标出地雷', 'zh-TW': '根據數字標出地雷', en: 'Mark the mines' },
    title: 'minesweeper',
    chineseTitle: '扫雷',
    chineseTitleTraditional: '掃雷',
    category: '经典解谜',
    categoryEn: 'Puzzle',
    difficulty: 2,
    description: '工业级高帧率扫雷体验。采用零拷贝 BFS 级联翻开算法及 Fisher-Yates 随机置乱雷区，支持双击快速排雷及首击绝对安全保证。',
    descriptionTraditional: '工業級高幀率掃雷體驗。採用零拷貝 BFS 級聯翻開演算法及 Fisher-Yates 隨機置亂雷區，支援雙擊快速排雷及首擊絕對安全保證。',
    descriptionEn: 'An industrial-grade Minesweeper. Utilizes zero-copy BFS cascades and Fisher-Yates shuffling, featuring quick flagging and first-click safety.',
    tech: ['React 18', 'TypeScript', 'CSS Flexbox'],
    prodUrl: 'https://lunora-gather.github.io/minesweeper-game/',
    devUrl: 'http://localhost:3002',
    accentColor: '#ef4444',
    status: 'playable'
  },
  {
    id: 'crateveil',
    art: 5,
    hook: { 'zh-CN': '把箱子推到目标格', 'zh-TW': '把箱子推到目標格', en: 'Line up crates' },
    title: 'crateveil',
    chineseTitle: '推箱子',
    chineseTitleTraditional: '推箱子',
    category: '经典解谜',
    categoryEn: 'Puzzle',
    difficulty: 3,
    description: '复古未来主义终端推箱子游戏。推动箱子，显现迷宫，连接终端。拥有霓虹 CRT 显像管滤镜与纯代码生成的复古电子音效。',
    descriptionTraditional: '復古未來主義終端推箱子遊戲。推動箱子，顯現迷宮，連接終端。擁有霓虹 CRT 顯像管濾鏡與純程式碼生成的復古電子音效。',
    descriptionEn: 'A retro-futuristic terminal Sokoban game. Push crates, reveal the maze, connect the terminal. Features CRT scanlines and synthesized Web Audio API.',
    tech: ['HTML5', 'CSS3', 'JS ES6', 'Web Audio API'],
    prodUrl: 'https://lunora-gather.github.io/crateveil/',
    devUrl: 'http://localhost:5173/crateveil/',
    accentColor: '#14b8a6',
    status: 'playable'
  },
  {
    id: '2048',
    art: 6,
    hook: { 'zh-CN': '滑动合并相同数字', 'zh-TW': '滑動合併相同數字', en: 'Merge tiles' },
    title: '2048',
    category: '经典解谜',
    categoryEn: 'Puzzle',
    difficulty: 2,
    description: '精致的网页版 2048。保留经典数字合并规则，并加入 4×4、5×5、6×6 棋盘、主题切换、音效预设、撤销、统计、成就与移动端适配。',
    descriptionTraditional: '精緻的網頁版 2048。保留經典數字合併規則，並加入 4×4、5×5、6×6 棋盤、主題切換、音效預設、復原、統計、成就與行動裝置適配。',
    descriptionEn: 'A polished browser-based 2048 experience with multiple board sizes, themes, sound presets, undo, score stats, achievements, and responsive touch controls.',
    tech: ['HTML5', 'CSS3', 'Vanilla JS', 'Web Audio API'],
    prodUrl: 'https://lunora-gather.github.io/2048/',
    devUrl: 'http://localhost:8080',
    accentColor: '#a855f7',
    status: 'playable'
  },
  {
    id: 'LastArchive',
    art: 7,
    hook: { 'zh-CN': '经营末日避难所', 'zh-TW': '經營末日避難所', en: 'Run a shelter' },
    title: 'Last Archive',
    chineseTitle: '最后档案城',
    chineseTitleTraditional: '最後檔案城',
    category: '经营模拟',
    categoryEn: 'Simulation',
    difficulty: 4,
    description: '末世避难所经营与 AI 叙事沙盒。在灾难后的废墟中建设城镇、分派工作、平息危机，并在残存的人类记忆中进行抉择，引导人类文明走向不同的终局。',
    descriptionTraditional: '末世避難所經營與 AI 敘事沙盒。在災難後的廢墟中建設城鎮、分派工作、平息危機，並在殘存的人類記憶中進行抉擇，引導人類文明走向不同的終局。',
    descriptionEn: 'A post-apocalyptic shelter simulation and AI narrative sandbox. Manage resources, assign jobs, resolve crises, and make decisions on human memories to guide civilization\'s fate.',
    tech: ['.NET 8.0', 'C#', 'Web UI', 'AI Engine'],
    prodUrl: 'https://jiehu-claire-last-archive.hf.space/',
    devUrl: 'http://localhost:8080',
    accentColor: '#f97316',
    status: 'playable'
  },
  {
    id: 'Praesidium',
    art: 8,
    hook: { 'zh-CN': '建造防御塔迎敌', 'zh-TW': '建造防禦塔迎敵', en: 'Repel waves' },
    title: 'Praesidium',
    chineseTitle: '守望',
    chineseTitleTraditional: '守望',
    category: '策略塔防',
    categoryEn: 'Tower Defense',
    difficulty: 4,
    description: '高完成度科幻塔防网页游戏。包含 6 个主题战役关卡、无尽与每日挑战、种子分享、情报图鉴、波次威胁预告、天赋树、成就、统计、移动端触控优化与发布级验证流程。',
    descriptionTraditional: '高完成度科幻塔防網頁遊戲。包含 6 個主題戰役關卡、無盡與每日挑戰、種子分享、情報圖鑑、波次威脅預告、天賦樹、成就、統計、行動裝置觸控最佳化與發佈級驗證流程。',
    descriptionEn: 'A polished sci-fi tower defense web game with six themed campaign levels, endless and daily challenges, seed sharing, Intel Codex, wave threat previews, talents, achievements, stats, mobile touch polish, and release-grade verification.',
    tech: ['TypeScript', 'Vite', 'HTML5 Canvas', 'Web Audio API'],
    prodUrl: 'https://lunora-gather.github.io/Praesidium/',
    devUrl: 'http://localhost:5175',
    accentColor: '#22c55e',
    status: 'playable'
  },
  {
    id: 'Imperium-Aeternum',
    art: 9,
    hook: { 'zh-CN': '颁布法令治理帝国', 'zh-TW': '頒布法令治理帝國', en: 'Rule an empire' },
    title: 'Imperium Aeternum',
    chineseTitle: '永恒帝国',
    chineseTitleTraditional: '永恆帝國',
    category: '策略模拟',
    categoryEn: 'Strategy Sim',
    difficulty: 5,
    description: '以国家治理为核心的历史策略模拟游戏。在财政、粮食、人口、法律、派系、战争、外交、科技、地方治理与长期稳定之间做取舍，建立能长期运转的国家机器。',
    descriptionTraditional: '以國家治理為核心的歷史策略模擬遊戲。在財政、糧食、人口、法律、派系、戰爭、外交、科技、地方治理與長期穩定之間做取捨，建立能長期運轉的國家機器。',
    descriptionEn: 'A grand strategy and national governance simulation about balancing treasury, food, population, law, factions, war, diplomacy, technology, local administration, and long-term stability.',
    tech: ['TypeScript', 'React 18', 'Vite', 'Zustand', 'Vitest'],
    prodUrl: 'https://lunora-gather.github.io/Imperium-Aeternum/',
    devUrl: 'http://localhost:5173',
    accentColor: '#d4af37',
    status: 'playable'
  },
  {
    id: 'LionCityWhispers',
    art: 10,
    hook: { 'zh-CN': '寻回并修复文物', 'zh-TW': '尋回並修復文物', en: 'Restore relics' },
    title: 'Lion City Whispers',
    chineseTitle: '狮城秘语',
    chineseTitleTraditional: '獅城秘語',
    category: '叙事探索',
    categoryEn: 'Narrative',
    difficulty: 3,
    description: '沉浸式叙事解谜游戏。穿梭于新加坡河畔与神秘灵界之间，寻找并修复四大古老文物，最终在博物馆展厅中完成你的策展展览。',
    descriptionTraditional: '沉浸式敘事解謎遊戲。穿梭於新加坡河畔與神祕靈界之間，尋找並修復四大古老文物，最終在博物館展廳中完成你的策展展覽。',
    descriptionEn: 'An immersive narrative puzzle game. Travel between the Singapore River and the spiritual realm to restore ancient relics for your museum curation.',
    tech: ['Next.js Pages', 'React 19', 'Phaser 4'],
    prodUrl: 'https://lunora-gather.github.io/LionCityWhispers/',
    devUrl: 'http://127.0.0.1:3019/',
    accentColor: '#06b6d4',
    status: 'playable'
  },
  {
    id: 'echo-string-genesis-prototype',
    art: 11,
    hook: { 'zh-CN': '组合词缀触发反应', 'zh-TW': '組合詞綴觸發反應', en: 'Combine affixes' },
    title: 'Echo-String: Genesis Prototype',
    compactTitle: { 'zh-CN': '语弦生态', 'zh-TW': '語弦生態', en: 'Echo-String' },
    chineseTitle: '语弦生态：断句庭院',
    chineseTitleTraditional: '語弦生態：斷句庭院',
    category: '语义解谜',
    categoryEn: 'Semantic Puzzle',
    difficulty: 3,
    description: '《语弦生态：创世纪》的断句庭院灰盒原型。通过扫描对象、剥离词缀、注入槽位，配合温度、介质与力场触发蒸汽爆发、破裂窗口等组合反应，挑战残章守卫。',
    descriptionTraditional: '《語弦生態：創世紀》的斷句庭院灰盒原型。透過掃描物件、剝離詞綴、注入槽位，配合溫度、介質與力場觸發蒸汽爆發、破裂窗口等組合反應，挑戰殘章守衛。',
    descriptionEn: 'A playable web prototype of Echo-String: Genesis. Scan objects, extract affixes, and inject them into semantic slots, combining thermal and field reactions to solve puzzles and defeat guards.',
    tech: ['HTML5', 'CSS3', 'JS ES6'],
    prodUrl: 'https://lunora-gather.github.io/echo-string-genesis-prototype/',
    devUrl: 'http://localhost:4174/',
    accentColor: '#29d3a0',
    status: 'playable'
  },
  {
    id: 'Overlogic',
    art: 12,
    hook: { 'zh-CN': '写规则指挥机器人', 'zh-TW': '寫規則指揮機器人', en: 'Code a battle bot' },
    title: 'Overlogic',
    chineseTitle: 'Overlogic',
    chineseTitleTraditional: 'Overlogic',
    category: '编程策略',
    categoryEn: 'Programming Strategy',
    difficulty: 4,
    description: '二维自走棋Roguelike策略游戏。通过编写“IF 条件 THEN 行动”规则库，为战斗机器人定制大脑，在分支路线和多变关卡中不断调试，优化规则序列。',
    descriptionTraditional: '二維自走棋 Roguelike 策略遊戲。透過編寫「IF 條件 THEN 行動」規則庫，為戰鬥機器人自訂大腦，在分支路線和多變關卡中不斷除錯，最佳化規則序列。',
    descriptionEn: 'A 2D top-down auto-combat roguelike strategy game. Custom-program a combat brain for your robot with prioritized rules, run simulated battles, and refine the rule stack.',
    tech: ['HTML5', 'CSS3', 'ES Modules'],
    prodUrl: 'https://lunora-gather.github.io/Overlogic/',
    devUrl: 'http://127.0.0.1:8766/',
    accentColor: '#00d2ff',
    status: 'playable'
  }
];

function isWebAddress(address: string): boolean {
  try {
    const { protocol } = new URL(address);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

const validateGameCatalog = (games: Game[]) => {
  const ids = new Set<string>();

  const destinations = new Set<string>();
  if (games.filter(game => game.featured).length > 1) throw new Error('Only one game can be featured');
  games.forEach(game => {
    if (typeof game.art === 'number' && (!Number.isInteger(game.art) || game.art < 0 || game.art >= 16)) {
      throw new Error(`Invalid atlas cell: ${game.id}`);
    }
    if (game.status === 'playable') {
      if (destinations.has(game.prodUrl)) throw new Error(`Duplicate destination: ${game.prodUrl}`);
      destinations.add(game.prodUrl);
    }
    if (!game.id.trim()) throw new Error('Missing game id');
    if (ids.has(game.id)) throw new Error(`Duplicate game id: ${game.id}`);
    ids.add(game.id);

    if (!game.title.trim()) throw new Error(`Missing title for game: ${game.id}`);
    if (!game.category.trim() || !game.categoryEn.trim()) throw new Error(`Missing category for game: ${game.id}`);
    if (!game.description.trim() || !game.descriptionTraditional.trim() || !game.descriptionEn.trim()) {
      throw new Error(`Missing localized description for game: ${game.id}`);
    }
    if (!game.hook['zh-CN'].trim() || !game.hook['zh-TW'].trim() || !game.hook.en.trim()) {
      throw new Error(`Missing localized hook for game: ${game.id}`);
    }
    if (!Number.isInteger(game.difficulty) || game.difficulty < 1 || game.difficulty > 5) throw new Error(`Invalid difficulty for game: ${game.id}`);
    if (!/^#[0-9a-f]{6}$/i.test(game.accentColor)) throw new Error(`Invalid accent color for game: ${game.id}`);
    if (game.status === 'playable' && !game.prodUrl.trim()) throw new Error(`Playable game has no production URL: ${game.id}`);

    if (!isWebAddress(game.devUrl) || (game.prodUrl && !isWebAddress(game.prodUrl))) {
      throw new Error(`Invalid URL for game: ${game.id}`);
    }
  });
};

validateGameCatalog(GAMES_DATA);

export const CATEGORIES = ['全部', ...Array.from(new Set(GAMES_DATA.map(game => game.category)))];

export const getGameDisplayTitle = (game: Game, lang: 'zh-CN' | 'zh-TW' | 'en' = 'zh-CN') => {
  if (lang === 'en') return game.title;
  return lang === 'zh-TW' ? game.chineseTitleTraditional ?? game.title : game.chineseTitle ?? game.title;
};

export const getGameOriginalTitle = (game: Game, lang: 'zh-CN' | 'zh-TW' | 'en' = 'zh-CN') => {
  const localizedTitle = getGameDisplayTitle(game, lang);
  return lang !== 'en' && localizedTitle !== game.title ? game.title : null;
};
