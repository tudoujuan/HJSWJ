// 皇家守卫 - 策略塔防游戏
// 游戏主引擎

// ==================== 游戏配置 ====================
const CONFIG = {
    CANVAS_WIDTH: 1200,
    CANVAS_HEIGHT: 600,
    TILE_SIZE: 50,
    INITIAL_GOLD: 200,
    INITIAL_LIVES: 20,
    INITIAL_SKILL_POINTS: 77,
    GAME_SPEED: [1, 2, 3],
};

// ==================== 技能树配置 ====================
const SKILL_TREE = {
    arrow: [
        { id: 'arrow_damage', name: '箭矢强化', desc: '箭塔伤害+10%', cost: 5, maxLevel: 5, effect: 'damage', value: 0.1 },
        { id: 'arrow_speed', name: '快速射击', desc: '箭塔攻速+15%', cost: 6, maxLevel: 4, effect: 'attackSpeed', value: 0.15 },
        { id: 'arrow_range', name: '鹰眼', desc: '箭塔射程+20%', cost: 7, maxLevel: 3, effect: 'range', value: 0.2 },
        { id: 'arrow_crit', name: '致命一击', desc: '箭塔10%几率双倍伤害', cost: 10, maxLevel: 3, effect: 'critChance', value: 0.1 },
    ],
    cannon: [
        { id: 'cannon_damage', name: '重型炮弹', desc: '炮塔伤害+15%', cost: 6, maxLevel: 5, effect: 'damage', value: 0.15 },
        { id: 'cannon_range', name: '远程轰炸', desc: '炮塔射程+15%', cost: 7, maxLevel: 4, effect: 'range', value: 0.15 },
        { id: 'cannon_splash', name: '弹片飞溅', desc: '炮塔溅射范围+25%', cost: 8, maxLevel: 3, effect: 'splashRadius', value: 0.25 },
        { id: 'cannon_stun', name: '震荡弹', desc: '炮塔15%几率眩晕敌人0.5秒', cost: 12, maxLevel: 3, effect: 'stunChance', value: 0.15 },
    ],
    magic: [
        { id: 'magic_damage', name: '奥术强化', desc: '魔法塔伤害+12%', cost: 7, maxLevel: 5, effect: 'damage', value: 0.12 },
        { id: 'magic_speed', name: '快速咏唱', desc: '魔法塔攻速+12%', cost: 7, maxLevel: 4, effect: 'attackSpeed', value: 0.12 },
        { id: 'magic_slow', name: '冰霜之力', desc: '魔法塔减速效果+20%', cost: 9, maxLevel: 3, effect: 'slowEffect', value: 0.2 },
        { id: 'magic_pierce', name: '法术穿透', desc: '魔法塔无视20%护甲', cost: 10, maxLevel: 3, effect: 'armorPierce', value: 0.2 },
    ],
    barracks: [
        { id: 'barracks_hp', name: '强健体魄', desc: '士兵生命值+20%', cost: 5, maxLevel: 5, effect: 'health', value: 0.2 },
        { id: 'barracks_damage', name: '战斗训练', desc: '士兵伤害+15%', cost: 6, maxLevel: 5, effect: 'damage', value: 0.15 },
        { id: 'barracks_armor', name: '重甲装备', desc: '士兵护甲+25%', cost: 7, maxLevel: 4, effect: 'armor', value: 0.25 },
        { id: 'barracks_regen', name: '战场急救', desc: '士兵每秒恢复2%生命', cost: 10, maxLevel: 3, effect: 'regen', value: 0.02 },
    ],
    hero: [
        { id: 'hero_hp', name: '英雄体魄', desc: '英雄生命值+25%', cost: 8, maxLevel: 5, effect: 'health', value: 0.25 },
        { id: 'hero_damage', name: '英雄之力', desc: '英雄伤害+20%', cost: 9, maxLevel: 5, effect: 'damage', value: 0.2 },
        { id: 'hero_speed', name: '疾风步', desc: '英雄移动速度+15%', cost: 7, maxLevel: 4, effect: 'moveSpeed', value: 0.15 },
        { id: 'hero_skill', name: '技能强化', desc: '英雄技能冷却-15%', cost: 10, maxLevel: 3, effect: 'skillCooldown', value: 0.15 },
    ],
};

// ==================== 塔类型配置 ====================
const TOWER_TYPES = {
    arrow: {
        base: {
            name: '箭塔',
            cost: 50,
            damage: 15,
            range: 120,
            attackSpeed: 1.0,
            color: '#8B4513',
            icon: '🏹',
            description: '快速攻击单个敌人',
        },
        upgrades: [
            {
                level: 2,
                name: '强化箭塔',
                cost: 40,
                damage: 22,
                range: 130,
                attackSpeed: 1.1,
                description: '提升伤害和射程',
            },
            {
                level: 3,
                name: '精锐箭塔',
                cost: 60,
                damage: 32,
                range: 140,
                attackSpeed: 1.2,
                description: '大幅提升属性',
            },
        ],
        specializations: [
            {
                id: 'ranger',
                name: '游侠藏身处',
                cost: 120,
                minLevel: 3,
                damage: 45,
                range: 180,
                attackSpeed: 1.0,
                special: '隐身伏击：首次攻击造成3倍伤害',
                color: '#228B22',
                icon: '🌲',
            },
            {
                id: 'crossbow',
                name: '弩炮塔',
                cost: 120,
                minLevel: 3,
                damage: 35,
                range: 140,
                attackSpeed: 1.8,
                special: '连射：每次攻击发射3支弩箭',
                color: '#4A4A4A',
                icon: '🎯',
            },
            {
                id: 'axethrower',
                name: '飞斧兵营',
                cost: 120,
                minLevel: 3,
                damage: 50,
                range: 100,
                attackSpeed: 0.8,
                special: '破甲：无视50%敌人护甲',
                color: '#8B0000',
                icon: '🪓',
            },
        ],
    },
    cannon: {
        base: {
            name: '炮塔',
            cost: 70,
            damage: 30,
            range: 100,
            attackSpeed: 0.7,
            splashRadius: 40,
            color: '#696969',
            icon: '💥',
            description: '范围伤害，攻击速度较慢',
        },
        upgrades: [
            {
                level: 2,
                name: '强化炮塔',
                cost: 50,
                damage: 45,
                range: 110,
                attackSpeed: 0.75,
                splashRadius: 45,
                description: '提升伤害和溅射范围',
            },
            {
                level: 3,
                name: '精锐炮塔',
                cost: 70,
                damage: 65,
                range: 120,
                attackSpeed: 0.8,
                splashRadius: 50,
                description: '大幅提升属性',
            },
        ],
        specializations: [
            {
                id: 'bombard',
                name: '轰炸炮',
                cost: 150,
                minLevel: 3,
                damage: 100,
                range: 140,
                attackSpeed: 0.5,
                splashRadius: 70,
                special: '超大范围溅射',
                color: '#8B0000',
                icon: '💣',
            },
            {
                id: 'flame',
                name: '火焰喷射器',
                cost: 150,
                minLevel: 3,
                damage: 15,
                range: 80,
                attackSpeed: 3.0,
                splashRadius: 30,
                special: '持续灼烧：敌人每秒受到伤害',
                color: '#FF4500',
                icon: '🔥',
            },
            {
                id: 'tesla',
                name: '特斯拉电塔',
                cost: 150,
                minLevel: 3,
                damage: 40,
                range: 120,
                attackSpeed: 1.2,
                splashRadius: 50,
                special: '连锁闪电：攻击可跳跃到3个敌人',
                color: '#00CED1',
                icon: '⚡',
            },
        ],
    },
    magic: {
        base: {
            name: '魔法塔',
            cost: 80,
            damage: 25,
            range: 110,
            attackSpeed: 0.9,
            armorPierce: 0.5,
            slowEffect: 0.2,
            color: '#9932CC',
            icon: '✨',
            description: '穿透护甲，减速效果',
        },
        upgrades: [
            {
                level: 2,
                name: '强化魔法塔',
                cost: 55,
                damage: 38,
                range: 120,
                attackSpeed: 0.95,
                armorPierce: 0.6,
                slowEffect: 0.25,
                description: '提升伤害和减速效果',
            },
            {
                level: 3,
                name: '精锐魔法塔',
                cost: 80,
                damage: 55,
                range: 130,
                attackSpeed: 1.0,
                armorPierce: 0.7,
                slowEffect: 0.3,
                description: '大幅提升属性',
            },
        ],
        specializations: [
            {
                id: 'arcane',
                name: '奥术法师塔',
                cost: 160,
                minLevel: 3,
                damage: 80,
                range: 150,
                attackSpeed: 0.7,
                armorPierce: 1.0,
                slowEffect: 0,
                special: '完全无视护甲，高伤害单体攻击',
                color: '#4B0082',
                icon: '🔮',
            },
            {
                id: 'frost',
                name: '冰霜法师塔',
                cost: 160,
                minLevel: 3,
                damage: 35,
                range: 130,
                attackSpeed: 1.1,
                armorPierce: 0.7,
                slowEffect: 0.6,
                special: '深度冻结：减速60%，有几率冻结敌人',
                color: '#00BFFF',
                icon: '❄️',
            },
            {
                id: 'necromancer',
                name: '死灵法师塔',
                cost: 160,
                minLevel: 3,
                damage: 45,
                range: 120,
                attackSpeed: 0.8,
                armorPierce: 0.8,
                slowEffect: 0.3,
                special: '亡灵召唤：击杀敌人后召唤骷髅兵',
                color: '#2F4F4F',
                icon: '💀',
            },
        ],
    },
    barracks: {
        base: {
            name: '兵营',
            cost: 60,
            damage: 10,
            range: 60,
            attackSpeed: 1.0,
            soldierCount: 2,
            soldierHP: 50,
            soldierDamage: 8,
            soldierArmor: 2,
            color: '#2E8B57',
            icon: '⚔️',
            description: '生成士兵阻挡敌人',
        },
        upgrades: [
            {
                level: 2,
                name: '强化兵营',
                cost: 45,
                damage: 15,
                range: 65,
                attackSpeed: 1.0,
                soldierCount: 3,
                soldierHP: 70,
                soldierDamage: 12,
                soldierArmor: 4,
                description: '增加士兵数量和属性',
            },
            {
                level: 3,
                name: '精锐兵营',
                cost: 65,
                damage: 20,
                range: 70,
                attackSpeed: 1.1,
                soldierCount: 3,
                soldierHP: 90,
                soldierDamage: 16,
                soldierArmor: 6,
                description: '大幅提升士兵属性',
            },
        ],
        specializations: [
            {
                id: 'knight',
                name: '骑士团',
                cost: 140,
                minLevel: 3,
                damage: 25,
                range: 75,
                attackSpeed: 1.0,
                soldierCount: 3,
                soldierHP: 150,
                soldierDamage: 22,
                soldierArmor: 12,
                special: '重甲骑士：极高护甲和生命值',
                color: '#FFD700',
                icon: '🛡️',
            },
            {
                id: 'assassin',
                name: '刺客公会',
                cost: 140,
                minLevel: 3,
                damage: 30,
                range: 80,
                attackSpeed: 1.5,
                soldierCount: 2,
                soldierHP: 80,
                soldierDamage: 35,
                soldierArmor: 3,
                special: '背刺：从背后攻击造成双倍伤害',
                color: '#4B0082',
                icon: '🗡️',
            },
            {
                id: 'druid',
                name: '德鲁伊林地',
                cost: 140,
                minLevel: 3,
                damage: 20,
                range: 90,
                attackSpeed: 0.9,
                soldierCount: 2,
                soldierHP: 120,
                soldierDamage: 18,
                soldierArmor: 6,
                special: '自然之力：可召唤狼协助战斗，治疗友军',
                color: '#228B22',
                icon: '🌿',
            },
        ],
    },
};

// ==================== 敌人类型配置 ====================
const ENEMY_TYPES = {
    goblin: {
        name: '哥布林',
        hp: 40,
        speed: 1.2,
        armor: 0,
        reward: 10,
        color: '#32CD32',
        icon: '👺',
        size: 18,
    },
    orc: {
        name: '兽人',
        hp: 80,
        speed: 0.9,
        armor: 2,
        reward: 15,
        color: '#228B22',
        icon: '👹',
        size: 22,
    },
    skeleton: {
        name: '骷髅兵',
        hp: 50,
        speed: 1.1,
        armor: 1,
        reward: 12,
        color: '#F5F5DC',
        icon: '💀',
        size: 18,
    },
    wolf: {
        name: '野狼',
        hp: 35,
        speed: 1.8,
        armor: 0,
        reward: 12,
        color: '#808080',
        icon: '🐺',
        size: 20,
    },
    bandit: {
        name: '强盗',
        hp: 60,
        speed: 1.0,
        armor: 3,
        reward: 18,
        color: '#8B4513',
        icon: '🥷',
        size: 20,
    },
    darkKnight: {
        name: '黑暗骑士',
        hp: 150,
        speed: 0.7,
        armor: 10,
        reward: 30,
        color: '#2F2F2F',
        icon: '🗡️',
        size: 25,
    },
    mage: {
        name: '黑暗法师',
        hp: 70,
        speed: 0.85,
        armor: 1,
        reward: 25,
        color: '#800080',
        icon: '🧙',
        size: 20,
        special: 'magicResist',
        magicResist: 0.5,
    },
    gargoyle: {
        name: '石像鬼',
        hp: 100,
        speed: 1.3,
        armor: 8,
        reward: 22,
        color: '#696969',
        icon: '🗿',
        size: 22,
        special: 'flying',
    },
    troll: {
        name: '巨魔',
        hp: 300,
        speed: 0.5,
        armor: 5,
        reward: 40,
        color: '#8B7355',
        icon: '👾',
        size: 28,
        special: 'regen',
        regenRate: 2,
    },
    // Boss类型
    bossGoblinKing: {
        name: '哥布林王',
        hp: 500,
        speed: 0.8,
        armor: 5,
        reward: 100,
        color: '#FFD700',
        icon: '👑',
        size: 35,
        isBoss: true,
        special: 'summon',
        summonType: 'goblin',
        summonInterval: 5000,
    },
    bossOrcWarlord: {
        name: '兽人督军',
        hp: 800,
        speed: 0.6,
        armor: 15,
        reward: 150,
        color: '#8B0000',
        icon: '⚔️',
        size: 38,
        isBoss: true,
        special: 'rage',
    },
    bossDragon: {
        name: '远古巨龙',
        hp: 1500,
        speed: 0.5,
        armor: 20,
        reward: 300,
        color: '#FF4500',
        icon: '🐉',
        size: 45,
        isBoss: true,
        special: 'fireBreath',
    },
};

// ==================== 关卡配置 ====================
const LEVELS = [
    {
        id: 1,
        name: '南城门',
        difficulty: '简单',
        waves: 8,
        startingGold: 200,
        path: 'straight',
        reward: 20,
        unlocked: true,
    },
    {
        id: 2,
        name: '森林小径',
        difficulty: '简单',
        waves: 10,
        startingGold: 220,
        path: 'curved',
        reward: 25,
        unlocked: false,
    },
    {
        id: 3,
        name: '矿洞入口',
        difficulty: '中等',
        waves: 12,
        startingGold: 250,
        path: 'zigzag',
        reward: 30,
        unlocked: false,
    },
    {
        id: 4,
        name: '黑暗沼泽',
        difficulty: '中等',
        waves: 14,
        startingGold: 280,
        path: 'swamp',
        reward: 35,
        unlocked: false,
    },
    {
        id: 5,
        name: '雪山隘口',
        difficulty: '困难',
        waves: 16,
        startingGold: 300,
        path: 'mountain',
        reward: 45,
        unlocked: false,
    },
    {
        id: 6,
        name: '魔王城堡',
        difficulty: '困难',
        waves: 20,
        startingGold: 350,
        path: 'castle',
        reward: 60,
        unlocked: false,
    },
];

// ==================== 波次配置生成 ====================
function generateWaveConfig(levelId, waveNumber) {
    const baseEnemies = ['goblin', 'skeleton', 'wolf'];
    const midEnemies = ['orc', 'bandit', 'darkKnight'];
    const eliteEnemies = ['mage', 'gargoyle', 'troll'];
    const bosses = ['bossGoblinKing', 'bossOrcWarlord', 'bossDragon'];
    
    const config = {
        enemies: [],
        delay: 1000,
    };
    
    const difficulty = Math.min(waveNumber + (levelId - 1) * 3, 30);
    
    // 根据难度生成敌人
    const enemyCount = Math.floor(5 + difficulty * 1.5);
    
    for (let i = 0; i < enemyCount; i++) {
        let type;
        const roll = Math.random();
        
        if (waveNumber >= 5 && roll < 0.15) {
            type = eliteEnemies[Math.floor(Math.random() * eliteEnemies.length)];
        } else if (waveNumber >= 3 && roll < 0.4) {
            type = midEnemies[Math.floor(Math.random() * midEnemies.length)];
        } else {
            type = baseEnemies[Math.floor(Math.random() * baseEnemies.length)];
        }
        
        config.enemies.push({
            type: type,
            delay: i * 800 + Math.random() * 200,
        });
    }
    
    // Boss波次
    const totalWaves = LEVELS[levelId - 1].waves;
    if (waveNumber === totalWaves) {
        const bossIndex = Math.min(Math.floor(levelId / 2), bosses.length - 1);
        config.enemies.push({
            type: bosses[bossIndex],
            delay: enemyCount * 800 + 2000,
        });
    }
    
    return config;
}

// ==================== 游戏状态 ====================
class GameState {
    constructor() {
        this.reset();
    }
    
    reset() {
        // 持久化数据
        this.skillPoints = CONFIG.INITIAL_SKILL_POINTS;
        this.unlockedLevels = [1];
        this.levelStars = {};
        this.skillLevels = {};
        
        // 初始化技能等级
        for (const category in SKILL_TREE) {
            for (const skill of SKILL_TREE[category]) {
                this.skillLevels[skill.id] = 0;
            }
        }
        
        // 当前关卡状态
        this.currentLevel = null;
        this.gold = CONFIG.INITIAL_GOLD;
        this.lives = CONFIG.INITIAL_LIVES;
        this.currentWave = 0;
        this.totalWaves = 10;
        this.isPaused = false;
        this.gameSpeed = 1;
        this.isWaveActive = false;
        this.gameOver = false;
        this.victory = false;
        
        // 游戏对象
        this.towers = [];
        this.enemies = [];
        this.projectiles = [];
        this.soldiers = [];
        this.effects = [];
        this.hero = null;
        
        // 选中状态
        this.selectedTowerType = null;
        this.selectedTower = null;
        this.selectedBuildSpot = null;
    }
    
    save() {
        const saveData = {
            skillPoints: this.skillPoints,
            unlockedLevels: this.unlockedLevels,
            levelStars: this.levelStars,
            skillLevels: this.skillLevels,
        };
        localStorage.setItem('kingdomDefenseSave', JSON.stringify(saveData));
    }
    
    load() {
        const saveData = localStorage.getItem('kingdomDefenseSave');
        if (saveData) {
            const data = JSON.parse(saveData);
            this.skillPoints = data.skillPoints || CONFIG.INITIAL_SKILL_POINTS;
            this.unlockedLevels = data.unlockedLevels || [1];
            this.levelStars = data.levelStars || {};
            this.skillLevels = data.skillLevels || {};
        }
    }
    
    getSkillBonus(category, effect) {
        let bonus = 0;
        const skills = SKILL_TREE[category];
        if (!skills) return bonus;
        
        for (const skill of skills) {
            if (skill.effect === effect) {
                const level = this.skillLevels[skill.id] || 0;
                bonus += skill.value * level;
            }
        }
        return bonus;
    }
}

// ==================== 地图系统 ====================
class Map {
    constructor(canvas, pathType = 'straight') {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.pathType = pathType;
        this.path = [];
        this.buildSpots = [];
        this.tileSize = CONFIG.TILE_SIZE;
        
        this.generatePath();
        this.generateBuildSpots();
    }
    
    generatePath() {
        const width = this.canvas.width;
        const height = this.canvas.height;
        const midY = height / 2;
        
        switch (this.pathType) {
            case 'straight':
                this.path = [
                    { x: 0, y: midY },
                    { x: width * 0.2, y: midY },
                    { x: width * 0.4, y: midY },
                    { x: width * 0.6, y: midY },
                    { x: width * 0.8, y: midY },
                    { x: width, y: midY },
                ];
                break;
            case 'curved':
                this.path = [
                    { x: 0, y: height * 0.2 },
                    { x: width * 0.25, y: height * 0.2 },
                    { x: width * 0.25, y: height * 0.6 },
                    { x: width * 0.5, y: height * 0.6 },
                    { x: width * 0.5, y: height * 0.3 },
                    { x: width * 0.75, y: height * 0.3 },
                    { x: width * 0.75, y: height * 0.7 },
                    { x: width, y: height * 0.7 },
                ];
                break;
            case 'zigzag':
                this.path = [
                    { x: 0, y: height * 0.15 },
                    { x: width * 0.3, y: height * 0.15 },
                    { x: width * 0.3, y: height * 0.85 },
                    { x: width * 0.6, y: height * 0.85 },
                    { x: width * 0.6, y: height * 0.15 },
                    { x: width, y: height * 0.15 },
                ];
                break;
            case 'swamp':
                this.path = [
                    { x: 0, y: height * 0.5 },
                    { x: width * 0.15, y: height * 0.3 },
                    { x: width * 0.3, y: height * 0.7 },
                    { x: width * 0.45, y: height * 0.25 },
                    { x: width * 0.6, y: height * 0.75 },
                    { x: width * 0.75, y: height * 0.4 },
                    { x: width * 0.9, y: height * 0.6 },
                    { x: width, y: height * 0.5 },
                ];
                break;
            case 'mountain':
                this.path = [
                    { x: 0, y: height * 0.8 },
                    { x: width * 0.2, y: height * 0.8 },
                    { x: width * 0.2, y: height * 0.5 },
                    { x: width * 0.4, y: height * 0.5 },
                    { x: width * 0.4, y: height * 0.2 },
                    { x: width * 0.6, y: height * 0.2 },
                    { x: width * 0.6, y: height * 0.6 },
                    { x: width * 0.8, y: height * 0.6 },
                    { x: width * 0.8, y: height * 0.3 },
                    { x: width, y: height * 0.3 },
                ];
                break;
            case 'castle':
                this.path = [
                    { x: 0, y: height * 0.5 },
                    { x: width * 0.15, y: height * 0.5 },
                    { x: width * 0.15, y: height * 0.2 },
                    { x: width * 0.35, y: height * 0.2 },
                    { x: width * 0.35, y: height * 0.8 },
                    { x: width * 0.5, y: height * 0.8 },
                    { x: width * 0.5, y: height * 0.4 },
                    { x: width * 0.65, y: height * 0.4 },
                    { x: width * 0.65, y: height * 0.7 },
                    { x: width * 0.85, y: height * 0.7 },
                    { x: width * 0.85, y: height * 0.3 },
                    { x: width, y: height * 0.3 },
                ];
                break;
            default:
                this.path = [
                    { x: 0, y: midY },
                    { x: width, y: midY },
                ];
        }
    }
    
    generateBuildSpots() {
        this.buildSpots = [];
        const spotSize = this.tileSize;
        const margin = spotSize * 0.2;
        
        // 在路径两侧生成建造点
        for (let i = 0; i < this.path.length - 1; i++) {
            const start = this.path[i];
            const end = this.path[i + 1];
            
            const dx = end.x - start.x;
            const dy = end.y - start.y;
            const length = Math.sqrt(dx * dx + dy * dy);
            
            // 垂直于路径的方向
            const perpX = -dy / length;
            const perpY = dx / length;
            
            // 在路径上均匀分布建造点
            const steps = Math.floor(length / (spotSize * 1.5));
            for (let j = 1; j < steps; j++) {
                const t = j / steps;
                const px = start.x + dx * t;
                const py = start.y + dy * t;
                
                // 两侧各生成建造点
                const offsets = [spotSize * 1.2, -spotSize * 1.2];
                for (const offset of offsets) {
                    const spot = {
                        x: px + perpX * offset,
                        y: py + perpY * offset,
                        width: spotSize,
                        height: spotSize,
                        occupied: false,
                        tower: null,
                    };
                    
                    // 检查是否在画布内且不与其他建造点重叠
                    if (this.isValidBuildSpot(spot)) {
                        this.buildSpots.push(spot);
                    }
                }
            }
        }
        
        // 额外添加一些战略位置的建造点
        this.addStrategicBuildSpots();
    }
    
    isValidBuildSpot(spot) {
        if (spot.x < 20 || spot.x + spot.width > this.canvas.width - 20 ||
            spot.y < 80 || spot.y + spot.height > this.canvas.height - 80) {
            return false;
        }
        
        // 检查是否与现有建造点太近
        for (const existing of this.buildSpots) {
            const dx = spot.x - existing.x;
            const dy = spot.y - existing.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < spot.width * 0.8) {
                return false;
            }
        }
        
        // 检查是否在路径上
        if (this.isOnPath(spot.x + spot.width / 2, spot.y + spot.height / 2, 30)) {
            return false;
        }
        
        return true;
    }
    
    isOnPath(x, y, threshold = 40) {
        for (let i = 0; i < this.path.length - 1; i++) {
            const start = this.path[i];
            const end = this.path[i + 1];
            
            const dist = this.pointToSegmentDistance(x, y, start.x, start.y, end.x, end.y);
            if (dist < threshold) {
                return true;
            }
        }
        return false;
    }
    
    pointToSegmentDistance(px, py, x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const lengthSq = dx * dx + dy * dy;
        
        if (lengthSq === 0) {
            return Math.sqrt((px - x1) ** 2 + (py - y1) ** 2);
        }
        
        let t = ((px - x1) * dx + (py - y1) * dy) / lengthSq;
        t = Math.max(0, Math.min(1, t));
        
        const nearestX = x1 + t * dx;
        const nearestY = y1 + t * dy;
        
        return Math.sqrt((px - nearestX) ** 2 + (py - nearestY) ** 2);
    }
    
    addStrategicBuildSpots() {
        // 在路径转弯处添加额外建造点
        for (let i = 1; i < this.path.length - 1; i++) {
            const prev = this.path[i - 1];
            const curr = this.path[i];
            const next = this.path[i + 1];
            
            // 检测是否为转弯点
            const dir1 = { x: curr.x - prev.x, y: curr.y - prev.y };
            const dir2 = { x: next.x - curr.x, y: next.y - curr.y };
            
            const dot = dir1.x * dir2.x + dir1.y * dir2.y;
            const mag1 = Math.sqrt(dir1.x * dir1.x + dir1.y * dir1.y);
            const mag2 = Math.sqrt(dir2.x * dir2.x + dir2.y * dir2.y);
            
            if (mag1 > 0 && mag2 > 0) {
                const cosAngle = dot / (mag1 * mag2);
                // 如果不是直线（角度变化明显）
                if (Math.abs(cosAngle) < 0.8) {
                    // 在转弯处附近添加建造点
                    const offsets = [
                        { x: -60, y: -60 },
                        { x: 60, y: -60 },
                        { x: -60, y: 60 },
                        { x: 60, y: 60 },
                    ];
                    
                    for (const offset of offsets) {
                        const spot = {
                            x: curr.x + offset.x,
                            y: curr.y + offset.y,
                            width: this.tileSize,
                            height: this.tileSize,
                            occupied: false,
                            tower: null,
                        };
                        
                        if (this.isValidBuildSpot(spot)) {
                            this.buildSpots.push(spot);
                        }
                    }
                }
            }
        }
    }
    
    getBuildSpotAt(x, y) {
        for (const spot of this.buildSpots) {
            if (x >= spot.x && x <= spot.x + spot.width &&
                y >= spot.y && y <= spot.y + spot.height) {
                return spot;
            }
        }
        return null;
    }
    
    getPathPosition(progress) {
        if (progress <= 0) return { ...this.path[0] };
        if (progress >= 1) return { ...this.path[this.path.length - 1] };
        
        // 计算总长度
        let totalLength = 0;
        const segmentLengths = [];
        
        for (let i = 0; i < this.path.length - 1; i++) {
            const start = this.path[i];
            const end = this.path[i + 1];
            const length = Math.sqrt((end.x - start.x) ** 2 + (end.y - start.y) ** 2);
            segmentLengths.push(length);
            totalLength += length;
        }
        
        const targetDist = progress * totalLength;
        let currentDist = 0;
        
        for (let i = 0; i < segmentLengths.length; i++) {
            if (currentDist + segmentLengths[i] >= targetDist) {
                const segmentProgress = (targetDist - currentDist) / segmentLengths[i];
                const start = this.path[i];
                const end = this.path[i + 1];
                return {
                    x: start.x + (end.x - start.x) * segmentProgress,
                    y: start.y + (end.y - start.y) * segmentProgress,
                };
            }
            currentDist += segmentLengths[i];
        }
        
        return { ...this.path[this.path.length - 1] };
    }
    
    render(ctx) {
        // 绘制背景
        const gradient = ctx.createLinearGradient(0, 0, this.canvas.width, this.canvas.height);
        gradient.addColorStop(0, '#3d6b35');
        gradient.addColorStop(0.5, '#4a7a42');
        gradient.addColorStop(1, '#3d6b35');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制草地纹理
        ctx.fillStyle = 'rgba(0, 50, 0, 0.1)';
        for (let x = 0; x < this.canvas.width; x += 20) {
            for (let y = 0; y < this.canvas.height; y += 20) {
                if ((x + y) % 40 === 0) {
                    ctx.fillRect(x, y, 10, 10);
                }
            }
        }
        
        // 绘制路径
        this.renderPath(ctx);
        
        // 绘制建造点
        this.renderBuildSpots(ctx);
    }
    
    renderPath(ctx) {
        // 绘制路径阴影
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 45;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        ctx.beginPath();
        ctx.moveTo(this.path[0].x, this.path[0].y + 3);
        for (let i = 1; i < this.path.length; i++) {
            ctx.lineTo(this.path[i].x, this.path[i].y + 3);
        }
        ctx.stroke();
        
        // 绘制路径主体
        const pathGradient = ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        pathGradient.addColorStop(0, '#8B7355');
        pathGradient.addColorStop(0.5, '#A08060');
        pathGradient.addColorStop(1, '#8B7355');
        
        ctx.strokeStyle = pathGradient;
        ctx.lineWidth = 40;
        
        ctx.beginPath();
        ctx.moveTo(this.path[0].x, this.path[0].y);
        for (let i = 1; i < this.path.length; i++) {
            ctx.lineTo(this.path[i].x, this.path[i].y);
        }
        ctx.stroke();
        
        // 绘制路径边缘
        ctx.strokeStyle = '#6B5344';
        ctx.lineWidth = 42;
        ctx.globalCompositeOperation = 'destination-over';
        
        ctx.beginPath();
        ctx.moveTo(this.path[0].x, this.path[0].y);
        for (let i = 1; i < this.path.length; i++) {
            ctx.lineTo(this.path[i].x, this.path[i].y);
        }
        ctx.stroke();
        
        ctx.globalCompositeOperation = 'source-over';
        
        // 绘制起点和终点标记
        this.renderPathMarkers(ctx);
    }
    
    renderPathMarkers(ctx) {
        const start = this.path[0];
        const end = this.path[this.path.length - 1];
        
        // 起点
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(start.x, start.y, 25, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('入', start.x, start.y);
        
        // 终点
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(end.x, end.y, 25, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#fff';
        ctx.fillText('🏰', end.x, end.y);
    }
    
    renderBuildSpots(ctx) {
        for (const spot of this.buildSpots) {
            if (spot.occupied) continue;
            
            const isHovered = spot === game.selectedBuildSpot;
            const canAfford = game.selectedTowerType && 
                game.state.gold >= TOWER_TYPES[game.selectedTowerType].base.cost;
            
            // 基础绘制
            ctx.fillStyle = isHovered ? 
                (canAfford ? 'rgba(74, 222, 128, 0.4)' : 'rgba(239, 68, 68, 0.4)') : 
                'rgba(255, 255, 255, 0.15)';
            ctx.fillRect(spot.x, spot.y, spot.width, spot.height);
            
            // 边框
            ctx.strokeStyle = isHovered ? 
                (canAfford ? '#4ade80' : '#ef4444') : 
                'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 2;
            ctx.strokeRect(spot.x, spot.y, spot.width, spot.height);
            
            // 十字标记
            if (!isHovered) {
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(spot.x + spot.width / 2, spot.y + 5);
                ctx.lineTo(spot.x + spot.width / 2, spot.y + spot.height - 5);
                ctx.moveTo(spot.x + 5, spot.y + spot.height / 2);
                ctx.lineTo(spot.x + spot.width - 5, spot.y + spot.height / 2);
                ctx.stroke();
            }
        }
    }
}

// ==================== 塔系统 ====================
class Tower {
    constructor(type, spot, gameState) {
        this.type = type;
        this.spot = spot;
        this.gameState = gameState;
        
        this.x = spot.x + spot.width / 2;
        this.y = spot.y + spot.height / 2;
        
        this.level = 1;
        this.specialization = null;
        this.totalCost = TOWER_TYPES[type].base.cost;
        
        // 基础属性
        this.applyStats(TOWER_TYPES[type].base);
        
        // 技能加成
        this.applySkillBonuses();
        
        // 战斗状态
        this.lastAttackTime = 0;
        this.target = null;
        this.rotation = 0;
        this.attackAnimation = 0;
        
        // 特殊状态
        this.ambushReady = true; // 游侠藏身处伏击
    }
    
    applyStats(stats) {
        this.damage = stats.damage;
        this.range = stats.range;
        this.attackSpeed = stats.attackSpeed;
        this.name = stats.name;
        this.color = stats.color;
        this.icon = stats.icon;
        this.special = stats.special || null;
        
        // 特殊属性
        this.splashRadius = stats.splashRadius || 0;
        this.armorPierce = stats.armorPierce || 0;
        this.slowEffect = stats.slowEffect || 0;
        this.soldierCount = stats.soldierCount || 0;
        this.soldierHP = stats.soldierHP || 0;
        this.soldierDamage = stats.soldierDamage || 0;
        this.soldierArmor = stats.soldierArmor || 0;
    }
    
    applySkillBonuses() {
        const category = this.type;
        
        this.damage *= (1 + this.gameState.getSkillBonus(category, 'damage'));
        this.attackSpeed *= (1 + this.gameState.getSkillBonus(category, 'attackSpeed'));
        this.range *= (1 + this.gameState.getSkillBonus(category, 'range'));
        
        // 炮塔额外加成
        if (this.type === 'cannon') {
            this.splashRadius *= (1 + this.gameState.getSkillBonus('cannon', 'splashRadius'));
            this.stunChance = this.gameState.getSkillBonus('cannon', 'stunChance');
        }
        
        // 魔法塔额外加成
        if (this.type === 'magic') {
            this.slowEffect *= (1 + this.gameState.getSkillBonus('magic', 'slowEffect'));
            this.armorPierce = Math.min(1, this.armorPierce + this.gameState.getSkillBonus('magic', 'armorPierce'));
        }
        
        // 兵营额外加成
        if (this.type === 'barracks') {
            this.soldierHP *= (1 + this.gameState.getSkillBonus('barracks', 'health'));
            this.soldierDamage *= (1 + this.gameState.getSkillBonus('barracks', 'damage'));
            this.soldierArmor *= (1 + this.gameState.getSkillBonus('barracks', 'armor'));
            this.soldierRegen = this.gameState.getSkillBonus('barracks', 'regen');
        }
        
        // 箭塔额外加成
        if (this.type === 'arrow') {
            this.critChance = this.gameState.getSkillBonus('arrow', 'critChance');
        }
    }
    
    getAvailableUpgrades() {
        const towerType = TOWER_TYPES[this.type];
        const upgrades = [];
        
        // 检查常规升级
        if (this.level < 3) {
            const nextUpgrade = towerType.upgrades[this.level - 1];
            if (nextUpgrade) {
                upgrades.push({
                    type: 'level',
                    name: nextUpgrade.name,
                    cost: nextUpgrade.cost,
                    description: nextUpgrade.description,
                    level: this.level + 1,
                });
            }
        }
        
        // 检查专精升级
        if (this.level >= 3 && !this.specialization) {
            for (const spec of towerType.specializations) {
                upgrades.push({
                    type: 'specialization',
                    id: spec.id,
                    name: spec.name,
                    cost: spec.cost,
                    description: spec.special,
                    icon: spec.icon,
                });
            }
        }
        
        return upgrades;
    }
    
    upgrade(upgradeData) {
        if (upgradeData.type === 'level') {
            const towerType = TOWER_TYPES[this.type];
            const upgrade = towerType.upgrades[this.level - 1];
            
            this.applyStats(upgrade);
            this.level = upgradeData.level;
            this.totalCost += upgrade.cost;
            
            // 重新应用技能加成
            this.applySkillBonuses();
            
        } else if (upgradeData.type === 'specialization') {
            const towerType = TOWER_TYPES[this.type];
            const spec = towerType.specializations.find(s => s.id === upgradeData.id);
            
            if (spec) {
                this.applyStats(spec);
                this.specialization = spec.id;
                this.totalCost += spec.cost;
                
                // 重新应用技能加成
                this.applySkillBonuses();
            }
        }
    }
    
    getSellValue() {
        return Math.floor(this.totalCost * 0.6);
    }
    
    findTarget(enemies) {
        let bestTarget = null;
        let bestProgress = -1;
        
        for (const enemy of enemies) {
            if (enemy.isDead) continue;
            
            const dist = Math.sqrt((enemy.x - this.x) ** 2 + (enemy.y - this.y) ** 2);
            
            if (dist <= this.range) {
                // 优先攻击走得最远的敌人
                if (enemy.pathProgress > bestProgress) {
                    bestProgress = enemy.pathProgress;
                    bestTarget = enemy;
                }
            }
        }
        
        return bestTarget;
    }
    
    update(deltaTime, currentTime, enemies, projectiles, effects) {
        this.target = this.findTarget(enemies);
        
        // 旋转朝向目标
        if (this.target) {
            const targetAngle = Math.atan2(this.target.y - this.y, this.target.x - this.x);
            this.rotation = targetAngle;
        }
        
        // 攻击冷却
        const attackInterval = 1000 / this.attackSpeed;
        
        if (this.target && currentTime - this.lastAttackTime >= attackInterval) {
            this.attack(this.target, projectiles, effects);
            this.lastAttackTime = currentTime;
            this.attackAnimation = 1;
        }
        
        // 更新攻击动画
        if (this.attackAnimation > 0) {
            this.attackAnimation -= deltaTime * 5;
            if (this.attackAnimation < 0) this.attackAnimation = 0;
        }
    }
    
    attack(target, projectiles, effects) {
        let damage = this.damage;
        
        // 游侠藏身处伏击
        if (this.specialization === 'ranger' && this.ambushReady) {
            damage *= 3;
            this.ambushReady = false;
            effects.push(new Effect({
                x: this.x,
                y: this.y,
                type: 'ambush',
                duration: 500,
            }));
        }
        
        // 暴击
        if (this.critChance && Math.random() < this.critChance) {
            damage *= 2;
            effects.push(new Effect({
                x: target.x,
                y: target.y,
                type: 'crit',
                duration: 300,
            }));
        }
        
        // 创建投射物
        projectiles.push(new Projectile({
            x: this.x,
            y: this.y,
            target: target,
            damage: damage,
            speed: 400,
            color: this.color,
            towerType: this.type,
            specialization: this.specialization,
            splashRadius: this.splashRadius,
            armorPierce: this.armorPierce,
            slowEffect: this.slowEffect,
            stunChance: this.stunChance,
        }));
        
        // 连射（弩炮塔）
        if (this.specialization === 'crossbow') {
            for (let i = 1; i < 3; i++) {
                setTimeout(() => {
                    if (!target.isDead) {
                        projectiles.push(new Projectile({
                            x: this.x,
                            y: this.y,
                            target: target,
                            damage: damage * 0.7,
                            speed: 450,
                            color: this.color,
                            towerType: this.type,
                            specialization: this.specialization,
                            armorPierce: this.armorPierce,
                        }));
                    }
                }, i * 100);
            }
        }
    }
    
    render(ctx) {
        // 绘制选中时的范围
        if (game.selectedTower === this) {
            ctx.fillStyle = 'rgba(74, 144, 217, 0.15)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.range, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = 'rgba(74, 144, 217, 0.5)';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 塔基座
        const baseSize = 40;
        const scale = 1 + this.attackAnimation * 0.2;
        
        ctx.fillStyle = '#4a4a4a';
        ctx.beginPath();
        ctx.ellipse(0, 5, baseSize * 0.6 * scale, baseSize * 0.3 * scale, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 塔身
        ctx.fillStyle = this.color;
        
        // 根据塔类型绘制不同形状
        if (this.type === 'arrow') {
            // 箭塔 - 木制塔
            ctx.fillRect(-15 * scale, -30 * scale, 30 * scale, 35 * scale);
            ctx.fillStyle = '#6b4423';
            ctx.fillRect(-12 * scale, -25 * scale, 24 * scale, 5 * scale);
            ctx.fillRect(-12 * scale, -15 * scale, 24 * scale, 5 * scale);
            
            // 屋顶
            ctx.fillStyle = '#8b4513';
            ctx.beginPath();
            ctx.moveTo(-20 * scale, -30 * scale);
            ctx.lineTo(0, -45 * scale);
            ctx.lineTo(20 * scale, -30 * scale);
            ctx.closePath();
            ctx.fill();
            
        } else if (this.type === 'cannon') {
            // 炮塔 - 石制
            ctx.fillRect(-18 * scale, -20 * scale, 36 * scale, 25 * scale);
            ctx.fillStyle = '#3a3a3a';
            ctx.fillRect(-15 * scale, -17 * scale, 30 * scale, 5 * scale);
            ctx.fillRect(-15 * scale, -7 * scale, 30 * scale, 5 * scale);
            
            // 炮管
            ctx.save();
            ctx.rotate(this.rotation);
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(0, -5 * scale, 25 * scale, 10 * scale);
            ctx.fillStyle = '#1a1a1a';
            ctx.beginPath();
            ctx.arc(25 * scale, 0, 6 * scale, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            
        } else if (this.type === 'magic') {
            // 魔法塔 - 水晶塔
            ctx.beginPath();
            ctx.moveTo(0, -40 * scale);
            ctx.lineTo(-15 * scale, 5 * scale);
            ctx.lineTo(15 * scale, 5 * scale);
            ctx.closePath();
            ctx.fill();
            
            // 发光效果
            ctx.fillStyle = `rgba(153, 50, 204, ${0.3 + Math.sin(Date.now() / 500) * 0.2})`;
            ctx.beginPath();
            ctx.arc(0, -15 * scale, 15 * scale, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (this.type === 'barracks') {
            // 兵营 - 堡垒
            ctx.fillRect(-20 * scale, -25 * scale, 40 * scale, 30 * scale);
            ctx.fillStyle = '#1e5631';
            ctx.fillRect(-17 * scale, -22 * scale, 34 * scale, 8 * scale);
            ctx.fillRect(-17 * scale, -10 * scale, 34 * scale, 8 * scale);
            
            // 门
            ctx.fillStyle = '#5c4033';
            ctx.fillRect(-8 * scale, -5 * scale, 16 * scale, 10 * scale);
            
            // 旗帜
            ctx.fillStyle = '#ff4444';
            ctx.fillRect(-2 * scale, -35 * scale, 4 * scale, 15 * scale);
            ctx.beginPath();
            ctx.moveTo(2 * scale, -35 * scale);
            ctx.lineTo(15 * scale, -30 * scale);
            ctx.lineTo(2 * scale, -25 * scale);
            ctx.closePath();
            ctx.fill();
        }
        
        ctx.restore();
        
        // 绘制图标
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.icon, this.x, this.y - 15);
        
        // 等级标记
        if (this.level > 1) {
            ctx.fillStyle = '#ffd700';
            ctx.font = 'bold 12px Arial';
            ctx.fillText('★'.repeat(this.level - 1), this.x, this.y + 25);
        }
        
        // 专精标记
        if (this.specialization) {
            ctx.fillStyle = '#4ade80';
            ctx.font = 'bold 10px Arial';
            ctx.fillText('◆', this.x, this.y + 35);
        }
    }
}

// ==================== 投射物系统 ====================
class Projectile {
    constructor(config) {
        this.x = config.x;
        this.y = config.y;
        this.target = config.target;
        this.damage = config.damage;
        this.speed = config.speed;
        this.color = config.color;
        this.towerType = config.towerType;
        this.specialization = config.specialization;
        
        this.splashRadius = config.splashRadius || 0;
        this.armorPierce = config.armorPierce || 0;
        this.slowEffect = config.slowEffect || 0;
        this.stunChance = config.stunChance || 0;
        
        this.isDead = false;
    }
    
    update(deltaTime, enemies, effects) {
        if (this.isDead || this.target.isDead) {
            this.isDead = true;
            return;
        }
        
        // 计算方向
        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 10) {
            // 命中
            this.hit(enemies, effects);
            this.isDead = true;
            return;
        }
        
        // 移动
        const moveX = (dx / dist) * this.speed * deltaTime / 1000;
        const moveY = (dy / dist) * this.speed * deltaTime / 1000;
        
        this.x += moveX;
        this.y += moveY;
    }
    
    hit(enemies, effects) {
        // 计算实际伤害（护甲减免）
        let actualDamage = this.damage;
        
        if (this.target.armor > 0) {
            const effectiveArmor = this.target.armor * (1 - this.armorPierce);
            const damageReduction = effectiveArmor / (effectiveArmor + 100);
            actualDamage *= (1 - damageReduction);
        }
        
        // 魔法抗性
        if (this.target.magicResist && this.towerType === 'magic') {
            actualDamage *= (1 - this.target.magicResist);
        }
        
        // 应用伤害
        this.target.takeDamage(actualDamage, effects);
        
        // 范围伤害
        if (this.splashRadius > 0) {
            for (const enemy of enemies) {
                if (enemy === this.target || enemy.isDead) continue;
                
                const dist = Math.sqrt((enemy.x - this.target.x) ** 2 + (enemy.y - this.target.y) ** 2);
                
                if (dist <= this.splashRadius) {
                    let splashDamage = actualDamage * 0.5;
                    
                    if (enemy.armor > 0) {
                        const effectiveArmor = enemy.armor * (1 - this.armorPierce);
                        const damageReduction = effectiveArmor / (effectiveArmor + 100);
                        splashDamage *= (1 - damageReduction);
                    }
                    
                    enemy.takeDamage(splashDamage, effects);
                }
            }
            
            // 爆炸效果
            effects.push(new Effect({
                x: this.target.x,
                y: this.target.y,
                type: 'explosion',
                radius: this.splashRadius,
                duration: 300,
            }));
        }
        
        // 减速效果
        if (this.slowEffect > 0) {
            this.target.applySlowEffect(this.slowEffect, 2000);
            
            // 冰霜法师塔冻结效果
            if (this.specialization === 'frost' && Math.random() < 0.15) {
                this.target.applyFreeze(1500);
                effects.push(new Effect({
                    x: this.target.x,
                    y: this.target.y,
                    type: 'freeze',
                    duration: 500,
                }));
            }
        }
        
        // 眩晕效果
        if (this.stunChance > 0 && Math.random() < this.stunChance) {
            this.target.applyStun(500);
            effects.push(new Effect({
                x: this.target.x,
                y: this.target.y,
                type: 'stun',
                duration: 500,
            }));
        }
        
        // 连锁闪电
        if (this.specialization === 'tesla') {
            let chainTargets = [];
            for (const enemy of enemies) {
                if (enemy === this.target || enemy.isDead) continue;
                const dist = Math.sqrt((enemy.x - this.target.x) ** 2 + (enemy.y - this.target.y) ** 2);
                if (dist <= 80) {
                    chainTargets.push({ enemy, dist });
                }
            }
            
            chainTargets.sort((a, b) => a.dist - b.dist);
            const chainCount = Math.min(3, chainTargets.length);
            
            for (let i = 0; i < chainCount; i++) {
                const chainDamage = actualDamage * 0.5 * (1 - i * 0.2);
                chainTargets[i].enemy.takeDamage(chainDamage, effects);
                
                effects.push(new Effect({
                    x: chainTargets[i].enemy.x,
                    y: chainTargets[i].enemy.y,
                    type: 'lightning',
                    duration: 200,
                }));
            }
        }
        
        // 死灵法师召唤
        if (this.specialization === 'necromancer' && this.target.isDead) {
            // 这里可以触发召唤骷髅兵的逻辑
        }
        
        // 命中效果
        effects.push(new Effect({
            x: this.target.x,
            y: this.target.y,
            type: 'hit',
            color: this.color,
            duration: 200,
        }));
    }
    
    render(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 根据塔类型绘制不同投射物
        if (this.towerType === 'arrow') {
            const angle = Math.atan2(this.target.y - this.y, this.target.x - this.x);
            ctx.rotate(angle);
            
            ctx.fillStyle = '#8B4513';
            ctx.fillRect(-10, -2, 20, 4);
            
            ctx.fillStyle = '#C0C0C0';
            ctx.beginPath();
            ctx.moveTo(10, -4);
            ctx.lineTo(16, 0);
            ctx.lineTo(10, 4);
            ctx.closePath();
            ctx.fill();
            
        } else if (this.towerType === 'cannon') {
            // 炮弹
            const scale = 1 + (Date.now() % 1000) / 1000;
            ctx.fillStyle = '#333';
            ctx.beginPath();
            ctx.arc(0, 0, 8 * scale, 0, Math.PI * 2);
            ctx.fill();
            
            // 尾焰
            ctx.fillStyle = 'rgba(255, 100, 0, 0.6)';
            ctx.beginPath();
            ctx.arc(-5, 0, 5, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (this.towerType === 'magic') {
            // 魔法弹
            const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 8);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
            gradient.addColorStop(0.5, 'rgba(153, 50, 204, 0.8)');
            gradient.addColorStop(1, 'rgba(153, 50, 204, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(0, 0, 10, 0, Math.PI * 2);
            ctx.fill();
            
        } else if (this.towerType === 'barracks') {
            // 兵营投射物（用于远程攻击或士兵）
            ctx.fillStyle = '#4ade80';
            ctx.beginPath();
            ctx.arc(0, 0, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
}

// ==================== 敌人系统 ====================
class Enemy {
    constructor(type, path, gameState) {
        this.type = type;
        this.config = ENEMY_TYPES[type];
        this.path = path;
        this.gameState = gameState;
        
        // 基础属性
        this.maxHP = this.config.hp;
        this.hp = this.maxHP;
        this.baseSpeed = this.config.speed;
        this.speed = this.baseSpeed;
        this.armor = this.config.armor;
        this.reward = this.config.reward;
        this.color = this.config.color;
        this.icon = this.config.icon;
        this.size = this.config.size;
        this.isBoss = this.config.isBoss || false;
        
        // 特殊属性
        this.magicResist = this.config.magicResist || 0;
        this.regenRate = this.config.regenRate || 0;
        
        // 位置状态
        this.pathProgress = 0;
        const startPos = path.getPathPosition(0);
        this.x = startPos.x;
        this.y = startPos.y;
        
        // 状态效果
        this.isDead = false;
        this.isFrozen = false;
        this.isStunned = false;
        this.slowAmount = 0;
        this.slowEndTime = 0;
        this.frozenEndTime = 0;
        this.stunEndTime = 0;
        
        // 动画
        this.hitAnimation = 0;
        this.deathAnimation = 0;
        
        // Boss特殊
        this.lastSummonTime = 0;
        this.isRaging = false;
    }
    
    update(deltaTime, currentTime, enemies, effects) {
        if (this.isDead) return;
        
        // 更新状态效果
        this.updateStatusEffects(currentTime);
        
        if (this.isFrozen || this.isStunned) {
            return;
        }
        
        // 生命恢复
        if (this.regenRate > 0) {
            this.hp = Math.min(this.maxHP, this.hp + this.regenRate * deltaTime / 1000);
        }
        
        // 移动
        const moveSpeed = this.speed * (1 - this.slowAmount);
        this.pathProgress += moveSpeed * deltaTime / 1000 / 100; // 调整移动速度
        
        // Boss特殊行为
        if (this.isBoss) {
            this.updateBossBehavior(currentTime, enemies, effects);
        }
        
        // 更新位置
        const pos = this.path.getPathPosition(this.pathProgress);
        this.x = pos.x;
        this.y = pos.y;
        
        // 检查是否到达终点
        if (this.pathProgress >= 1) {
            this.reachEnd();
        }
        
        // 更新动画
        if (this.hitAnimation > 0) {
            this.hitAnimation -= deltaTime * 5;
            if (this.hitAnimation < 0) this.hitAnimation = 0;
        }
    }
    
    updateStatusEffects(currentTime) {
        // 减速效果
        if (this.slowAmount > 0 && currentTime > this.slowEndTime) {
            this.slowAmount = 0;
        }
        
        // 冻结效果
        if (this.isFrozen && currentTime > this.frozenEndTime) {
            this.isFrozen = false;
        }
        
        // 眩晕效果
        if (this.isStunned && currentTime > this.stunEndTime) {
            this.isStunned = false;
        }
    }
    
    updateBossBehavior(currentTime, enemies, effects) {
        // 召唤（哥布林王）
        if (this.config.special === 'summon' && this.config.summonType) {
            const summonInterval = this.config.summonInterval || 5000;
            if (currentTime - this.lastSummonTime > summonInterval) {
                this.lastSummonTime = currentTime;
                
                const summonEnemy = new Enemy(this.config.summonType, this.path, this.gameState);
                summonEnemy.pathProgress = this.pathProgress - 0.05;
                summonEnemy.x = this.x - 30;
                summonEnemy.y = this.y;
                enemies.push(summonEnemy);
                
                effects.push(new Effect({
                    x: this.x,
                    y: this.y,
                    type: 'summon',
                    duration: 500,
                }));
            }
        }
        
        // 狂暴（兽人督军）
        if (this.config.special === 'rage') {
            if (this.hp < this.maxHP * 0.3 && !this.isRaging) {
                this.isRaging = true;
                this.speed *= 1.5;
                this.armor *= 0.5;
                
                effects.push(new Effect({
                    x: this.x,
                    y: this.y,
                    type: 'rage',
                    duration: 1000,
                }));
            }
        }
        
        // 火焰吐息（巨龙）
        if (this.config.special === 'fireBreath') {
            // 可以在这里实现特殊攻击
        }
    }
    
    takeDamage(damage, effects) {
        if (this.isDead) return;
        
        this.hp -= damage;
        this.hitAnimation = 1;
        
        effects.push(new Effect({
            x: this.x,
            y: this.y - 20,
            type: 'damageNumber',
            text: `-${Math.floor(damage)}`,
            duration: 1000,
        }));
        
        if (this.hp <= 0) {
            this.die(effects);
        }
    }
    
    applySlowEffect(amount, duration) {
        this.slowAmount = Math.max(this.slowAmount, amount);
        this.slowEndTime = Math.max(this.slowEndTime, Date.now() + duration);
    }
    
    applyFreeze(duration) {
        this.isFrozen = true;
        this.frozenEndTime = Date.now() + duration;
    }
    
    applyStun(duration) {
        this.isStunned = true;
        this.stunEndTime = Date.now() + duration;
    }
    
    die(effects) {
        this.isDead = true;
        this.deathAnimation = 1;
        
        // 给予金币奖励
        this.gameState.gold += this.reward;
        
        effects.push(new Effect({
            x: this.x,
            y: this.y,
            type: 'death',
            duration: 500,
        }));
        
        effects.push(new Effect({
            x: this.x,
            y: this.y - 30,
            type: 'goldReward',
            text: `+${this.reward}`,
            duration: 1000,
        }));
    }
    
    reachEnd() {
        this.isDead = true;
        this.gameState.lives -= this.isBoss ? 5 : 1;
    }
    
    render(ctx) {
        if (this.isDead && this.deathAnimation <= 0) return;
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 死亡动画
        if (this.deathAnimation > 0) {
            ctx.globalAlpha = this.deathAnimation;
            const deathScale = 1 + (1 - this.deathAnimation) * 0.5;
            ctx.scale(deathScale, deathScale);
        }
        
        // Boss光环
        if (this.isBoss) {
            const glowSize = this.size + 10 + Math.sin(Date.now() / 200) * 3;
            ctx.fillStyle = 'rgba(255, 0, 0, 0.2)';
            ctx.beginPath();
            ctx.arc(0, 0, glowSize, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 冻结效果
        if (this.isFrozen) {
            ctx.fillStyle = 'rgba(100, 200, 255, 0.5)';
            ctx.beginPath();
            ctx.arc(0, 0, this.size + 5, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 敌人主体
        const scale = 1 + this.hitAnimation * 0.3;
        
        ctx.fillStyle = this.hitAnimation > 0 ? '#fff' : this.color;
        ctx.beginPath();
        ctx.arc(0, 0, this.size * scale, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // 图标
        ctx.font = `${this.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.icon, 0, 0);
        
        ctx.restore();
        
        // 血条
        this.renderHealthBar(ctx);
        
        // 状态指示器
        this.renderStatusIndicators(ctx);
    }
    
    renderHealthBar(ctx) {
        const barWidth = this.size * 2;
        const barHeight = 6;
        const barY = this.y - this.size - 12;
        
        ctx.fillStyle = '#333';
        ctx.fillRect(this.x - barWidth / 2, barY, barWidth, barHeight);
        
        const hpPercent = this.hp / this.maxHP;
        let barColor;
        
        if (hpPercent > 0.6) {
            barColor = '#4ade80';
        } else if (hpPercent > 0.3) {
            barColor = '#fbbf24';
        } else {
            barColor = '#ef4444';
        }
        
        ctx.fillStyle = barColor;
        ctx.fillRect(this.x - barWidth / 2, barY, barWidth * hpPercent, barHeight);
        
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x - barWidth / 2, barY, barWidth, barHeight);
    }
    
    renderStatusIndicators(ctx) {
        const indicatorY = this.y - this.size - 25;
        let indicatorX = this.x;
        
        if (this.slowAmount > 0) {
            ctx.fillStyle = '#60a5fa';
            ctx.font = '12px Arial';
            ctx.fillText('❄️', indicatorX, indicatorY);
            indicatorX += 15;
        }
        
        if (this.isStunned) {
            ctx.fillStyle = '#fbbf24';
            ctx.fillText('💫', indicatorX, indicatorY);
            indicatorX += 15;
        }
    }
}

// ==================== 英雄系统 ====================
class Hero {
    constructor(gameState) {
        this.gameState = gameState;
        
        // 基础属性
        this.baseMaxHP = 200;
        this.baseDamage = 25;
        this.baseMoveSpeed = 150;
        this.baseAttackRange = 60;
        this.baseAttackSpeed = 1.0;
        
        // 应用技能加成
        this.maxHP = this.baseMaxHP * (1 + this.gameState.getSkillBonus('hero', 'health'));
        this.hp = this.maxHP;
        this.damage = this.baseDamage * (1 + this.gameState.getSkillBonus('hero', 'damage'));
        this.moveSpeed = this.baseMoveSpeed * (1 + this.gameState.getSkillBonus('hero', 'moveSpeed'));
        this.attackRange = this.baseAttackRange;
        this.attackSpeed = this.baseAttackSpeed;
        
        // 技能冷却减少
        this.skillCooldownReduction = this.gameState.getSkillBonus('hero', 'skillCooldown');
        
        // 位置
        this.x = 600;
        this.y = 350;
        
        // 目标位置
        this.targetX = this.x;
        this.targetY = this.y;
        this.isMoving = false;
        
        // 战斗状态
        this.lastAttackTime = 0;
        this.target = null;
        
        // 技能
        this.skill1Cooldown = 0;
        this.skill2Cooldown = 0;
        this.skill1MaxCooldown = 10000 * (1 - this.skillCooldownReduction);
        this.skill2MaxCooldown = 15000 * (1 - this.skillCooldownReduction);
        
        // 动画
        this.attackAnimation = 0;
        this.hitAnimation = 0;
        
        // 状态
        this.isDead = false;
        this.respawnTime = 0;
    }
    
    update(deltaTime, currentTime, enemies, effects) {
        if (this.isDead) {
            if (currentTime > this.respawnTime) {
                this.respawn();
            }
            return;
        }
        
        // 更新技能冷却
        if (this.skill1Cooldown > 0) {
            this.skill1Cooldown -= deltaTime;
        }
        if (this.skill2Cooldown > 0) {
            this.skill2Cooldown -= deltaTime;
        }
        
        // 移动
        if (this.isMoving) {
            const dx = this.targetX - this.x;
            const dy = this.targetY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 5) {
                this.isMoving = false;
                this.x = this.targetX;
                this.y = this.targetY;
            } else {
                const moveX = (dx / dist) * this.moveSpeed * deltaTime / 1000;
                const moveY = (dy / dist) * this.moveSpeed * deltaTime / 1000;
                this.x += moveX;
                this.y += moveY;
            }
        }
        
        // 自动攻击
        this.findAndAttack(enemies, currentTime, effects);
        
        // 更新动画
        if (this.attackAnimation > 0) {
            this.attackAnimation -= deltaTime * 5;
            if (this.attackAnimation < 0) this.attackAnimation = 0;
        }
        if (this.hitAnimation > 0) {
            this.hitAnimation -= deltaTime * 5;
            if (this.hitAnimation < 0) this.hitAnimation = 0;
        }
        
        // 血条更新UI
        this.updateUI();
    }
    
    findAndAttack(enemies, currentTime, effects) {
        // 找到最近的敌人
        let nearestEnemy = null;
        let nearestDist = Infinity;
        
        for (const enemy of enemies) {
            if (enemy.isDead) continue;
            
            const dist = Math.sqrt((enemy.x - this.x) ** 2 + (enemy.y - this.y) ** 2);
            if (dist < nearestDist) {
                nearestDist = dist;
                nearestEnemy = enemy;
            }
        }
        
        this.target = nearestEnemy;
        
        // 攻击冷却
        const attackInterval = 1000 / this.attackSpeed;
        
        if (this.target && nearestDist <= this.attackRange && currentTime - this.lastAttackTime >= attackInterval) {
            this.attack(this.target, effects);
            this.lastAttackTime = currentTime;
            this.attackAnimation = 1;
        }
    }
    
    attack(target, effects) {
        let damage = this.damage;
        
        if (target.armor > 0) {
            const damageReduction = target.armor / (target.armor + 100);
            damage *= (1 - damageReduction);
        }
        
        target.takeDamage(damage, effects);
        
        effects.push(new Effect({
            x: target.x,
            y: target.y,
            type: 'hit',
            color: '#ffd700',
            duration: 200,
        }));
    }
    
    useSkill1(effects, enemies) {
        if (this.skill1Cooldown > 0 || this.isDead) return false;
        
        // 神圣冲击：对周围敌人造成伤害
        this.skill1Cooldown = this.skill1MaxCooldown;
        
        const damage = this.damage * 3;
        const range = 120;
        
        for (const enemy of enemies) {
            if (enemy.isDead) continue;
            
            const dist = Math.sqrt((enemy.x - this.x) ** 2 + (enemy.y - this.y) ** 2);
            if (dist <= range) {
                let actualDamage = damage;
                if (enemy.armor > 0) {
                    const damageReduction = enemy.armor / (enemy.armor + 100);
                    actualDamage *= (1 - damageReduction);
                }
                enemy.takeDamage(actualDamage, effects);
            }
        }
        
        effects.push(new Effect({
            x: this.x,
            y: this.y,
            type: 'holyStrike',
            radius: range,
            duration: 500,
        }));
        
        return true;
    }
    
    useSkill2(effects) {
        if (this.skill2Cooldown > 0 || this.isDead) return false;
        
        // 治疗光环：恢复生命值
        this.skill2Cooldown = this.skill2MaxCooldown;
        
        const healAmount = this.maxHP * 0.3;
        this.hp = Math.min(this.maxHP, this.hp + healAmount);
        
        effects.push(new Effect({
            x: this.x,
            y: this.y,
            type: 'heal',
            duration: 500,
        }));
        
        effects.push(new Effect({
            x: this.x,
            y: this.y - 30,
            type: 'healNumber',
            text: `+${Math.floor(healAmount)}`,
            duration: 1000,
        }));
        
        return true;
    }
    
    takeDamage(damage, effects) {
        if (this.isDead) return;
        
        this.hp -= damage;
        this.hitAnimation = 1;
        
        effects.push(new Effect({
            x: this.x,
            y: this.y - 20,
            type: 'damageNumber',
            text: `-${Math.floor(damage)}`,
            duration: 1000,
        }));
        
        if (this.hp <= 0) {
            this.die(effects);
        }
    }
    
    die(effects) {
        this.isDead = true;
        this.respawnTime = Date.now() + 10000;
        
        effects.push(new Effect({
            x: this.x,
            y: this.y,
            type: 'heroDeath',
            duration: 1000,
        }));
    }
    
    respawn() {
        this.isDead = false;
        this.hp = this.maxHP;
        this.x = 600;
        this.y = 350;
    }
    
    moveTo(x, y) {
        this.targetX = x;
        this.targetY = y;
        this.isMoving = true;
    }
    
    updateUI() {
        const hpFill = document.getElementById('hero-hp-fill');
        if (hpFill) {
            const percent = (this.hp / this.maxHP) * 100;
            hpFill.style.width = `${Math.max(0, percent)}%`;
        }
    }
    
    render(ctx) {
        if (this.isDead) {
            // 绘制死亡图标
            ctx.fillStyle = 'rgba(100, 100, 100, 0.5)';
            ctx.beginPath();
            ctx.arc(this.x, this.y, 25, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.font = '30px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('💀', this.x, this.y);
            
            // 显示复活倒计时
            const remaining = Math.ceil((this.respawnTime - Date.now()) / 1000);
            if (remaining > 0) {
                ctx.fillStyle = '#fff';
                ctx.font = 'bold 14px Arial';
                ctx.fillText(`${remaining.toFixed(1)}s`, this.x, this.y + 35);
            }
            return;
        }
        
        ctx.save();
        ctx.translate(this.x, this.y);
        
        // 光环效果
        const glowSize = 35 + Math.sin(Date.now() / 500) * 5;
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, glowSize);
        gradient.addColorStop(0, 'rgba(255, 215, 0, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, glowSize, 0, Math.PI * 2);
        ctx.fill();
        
        // 英雄主体
        const scale = 1 + this.attackAnimation * 0.2;
        
        ctx.fillStyle = this.hitAnimation > 0 ? '#fff' : '#ffd700';
        ctx.beginPath();
        ctx.arc(0, 0, 25 * scale, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#8b4513';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // 图标
        ctx.font = '28px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('👑', 0, 0);
        
        ctx.restore();
        
        // 血条
        this.renderHealthBar(ctx);
    }
    
    renderHealthBar(ctx) {
        const barWidth = 50;
        const barHeight = 8;
        const barY = this.y - 35;
        
        ctx.fillStyle = '#333';
        ctx.fillRect(this.x - barWidth / 2, barY, barWidth, barHeight);
        
        const hpPercent = this.hp / this.maxHP;
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(this.x - barWidth / 2, barY, barWidth * hpPercent, barHeight);
        
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x - barWidth / 2, barY, barWidth, barHeight);
    }
}

// ==================== 效果系统 ====================
class Effect {
    constructor(config) {
        this.x = config.x;
        this.y = config.y;
        this.type = config.type;
        this.duration = config.duration;
        this.startTime = Date.now();
        this.elapsed = 0;
        
        this.radius = config.radius || 50;
        this.color = config.color || '#fff';
        this.text = config.text || '';
        this.isDead = false;
    }
    
    update(deltaTime) {
        this.elapsed += deltaTime;
        this.isDead = this.elapsed >= this.duration;
    }
    
    getProgress() {
        return Math.min(1, this.elapsed / this.duration);
    }
    
    render(ctx) {
        const progress = this.getProgress();
        
        switch (this.type) {
            case 'explosion':
                this.renderExplosion(ctx, progress);
                break;
            case 'hit':
                this.renderHit(ctx, progress);
                break;
            case 'death':
                this.renderDeath(ctx, progress);
                break;
            case 'damageNumber':
            case 'goldReward':
            case 'healNumber':
                this.renderNumber(ctx, progress);
                break;
            case 'crit':
                this.renderCrit(ctx, progress);
                break;
            case 'freeze':
                this.renderFreeze(ctx, progress);
                break;
            case 'stun':
                this.renderStun(ctx, progress);
                break;
            case 'lightning':
                this.renderLightning(ctx, progress);
                break;
            case 'ambush':
                this.renderAmbush(ctx, progress);
                break;
            case 'summon':
                this.renderSummon(ctx, progress);
                break;
            case 'rage':
                this.renderRage(ctx, progress);
                break;
            case 'holyStrike':
                this.renderHolyStrike(ctx, progress);
                break;
            case 'heal':
                this.renderHeal(ctx, progress);
                break;
            case 'heroDeath':
                this.renderHeroDeath(ctx, progress);
                break;
        }
    }
    
    renderExplosion(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress * 1.5;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.radius);
        gradient.addColorStop(0, 'rgba(255, 200, 50, 0.8)');
        gradient.addColorStop(0.5, 'rgba(255, 100, 0, 0.6)');
        gradient.addColorStop(1, 'rgba(255, 50, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderHit(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress * 0.5;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderDeath(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const dist = progress * 40;
            const px = Math.cos(angle) * dist;
            const py = Math.sin(angle) * dist;
            
            ctx.fillStyle = `hsl(${i * 45}, 70%, 50%)`;
            ctx.beginPath();
            ctx.arc(px, py, 5 * (1 - progress), 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    renderNumber(ctx, progress) {
        const alpha = 1 - progress;
        const offsetY = -progress * 40;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        
        let color;
        if (this.type === 'goldReward') {
            color = '#ffd700';
        } else if (this.type === 'healNumber') {
            color = '#4ade80';
        } else {
            color = '#ef4444';
        }
        
        ctx.fillStyle = color;
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeText(this.text, this.x, this.y + offsetY);
        ctx.fillText(this.text, this.x, this.y + offsetY);
        
        ctx.restore();
    }
    
    renderCrit(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress * 2;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ff0';
        ctx.strokeStyle = '#f00';
        ctx.lineWidth = 2;
        ctx.strokeText('暴击!', 0, -progress * 20);
        ctx.fillText('暴击!', 0, -progress * 20);
        
        ctx.restore();
    }
    
    renderFreeze(ctx, progress) {
        const alpha = 1 - progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('❄️', 0, -20);
        
        ctx.restore();
    }
    
    renderStun(ctx, progress) {
        const alpha = 1 - progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('💫', 0, -20);
        
        ctx.restore();
    }
    
    renderLightning(ctx, progress) {
        const alpha = 1 - progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        
        ctx.strokeStyle = '#00ffff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y - 30);
        ctx.lineTo(this.x + 10, this.y - 15);
        ctx.lineTo(this.x - 10, this.y);
        ctx.lineTo(this.x + 10, this.y + 15);
        ctx.stroke();
        
        ctx.restore();
    }
    
    renderAmbush(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 50, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.restore();
    }
    
    renderSummon(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress * 0.5;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        ctx.strokeStyle = '#9333ea';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.restore();
    }
    
    renderRage(ctx, progress) {
        const alpha = 1 - progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        
        ctx.font = 'bold 20px Arial';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ef4444';
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.strokeText('狂暴!', 0, -30);
        ctx.fillText('狂暴!', 0, -30);
        
        ctx.restore();
    }
    
    renderHolyStrike(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, this.radius);
        gradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
        gradient.addColorStop(0.5, 'rgba(255, 215, 0, 0.4)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderHeal(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress * 0.5;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 40);
        gradient.addColorStop(0, 'rgba(74, 222, 128, 0.6)');
        gradient.addColorStop(1, 'rgba(74, 222, 128, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, 40, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    renderHeroDeath(ctx, progress) {
        const alpha = 1 - progress;
        const scale = 1 + progress;
        
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(this.x, this.y);
        ctx.scale(scale, scale);
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 50);
        gradient.addColorStop(0, 'rgba(255, 215, 0, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, 50, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

// ==================== 波次管理器 ====================
class WaveManager {
    constructor(levelId, gameState) {
        this.levelId = levelId;
        this.gameState = gameState;
        this.totalWaves = LEVELS[levelId - 1].waves;
        this.currentWave = 0;
        this.isWaveActive = false;
        this.waveEnemies = [];
        this.spawnTimer = 0;
        this.nextSpawnIndex = 0;
    }
    
    startWave() {
        this.currentWave++;
        this.isWaveActive = true;
        const waveConfig = generateWaveConfig(this.levelId, this.currentWave);
        this.waveEnemies = waveConfig.enemies;
        this.spawnTimer = 0;
        this.nextSpawnIndex = 0;
        this.gameState.currentWave = this.currentWave;
    }
    
    update(deltaTime, currentTime, enemies, path, effects) {
        if (!this.isWaveActive) return;
        
        // 更新计时器
        this.spawnTimer += deltaTime;
        
        // 生成敌人 - 使用while循环确保一次可以生成多个敌人
        while (this.nextSpawnIndex < this.waveEnemies.length) {
            const nextEnemy = this.waveEnemies[this.nextSpawnIndex];
            
            if (this.spawnTimer >= nextEnemy.delay) {
                try {
                    const enemy = new Enemy(nextEnemy.type, path, this.gameState);
                    enemies.push(enemy);
                    console.log('Spawned enemy:', nextEnemy.type, 'at timer:', this.spawnTimer);
                } catch (error) {
                    console.error('Error spawning enemy:', error);
                }
                
                this.nextSpawnIndex++;
            } else {
                // 还没到下一个敌人的生成时间
                break;
            }
        }
        
        // 检查波次是否完成
        const allSpawned = this.nextSpawnIndex >= this.waveEnemies.length;
        const allDead = enemies.every(e => e.isDead);
        
        if (allSpawned && allDead && this.isWaveActive) {
            this.isWaveActive = false;
            this.gameState.isWaveActive = false;
            
            // 波次奖励
            const waveReward = 20 + this.currentWave * 5;
            this.gameState.gold += waveReward;
            
            effects.push(new Effect({
                x: 600,
                y: 300,
                type: 'goldReward',
                text: `波次完成! +${waveReward}`,
                duration: 2000,
            }));
        }
    }
    
    isAllWavesComplete() {
        return this.currentWave >= this.totalWaves && !this.isWaveActive && this.gameState.enemies && this.gameState.enemies.every(e => e.isDead);
    }
}

// ==================== 游戏主类 ====================
class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.state = new GameState();
        this.state.load();
        
        this.map = null;
        this.hero = null;
        this.waveManager = null;
        
        // 游戏对象
        this.towers = [];
        this.enemies = [];
        this.projectiles = [];
        this.effects = [];
        
        // 选中状态
        this.selectedTowerType = null;
        this.selectedTower = null;
        this.selectedBuildSpot = null;
        
        // 游戏状态
        this.isPaused = false;
        this.gameSpeed = 1;
        this.gameOver = false;
        this.victory = false;
        
        // 时间
        this.lastTime = 0;
        
        this.init();
    }
    
    init() {
        try {
            console.log('Initializing game...');
            
            // 确保canvas存在
            this.canvas = document.getElementById('game-canvas');
            if (!this.canvas) {
                console.error('Canvas element not found!');
                alert('错误：找不到游戏画布元素！');
                return;
            }
            
            this.ctx = this.canvas.getContext('2d');
            if (!this.ctx) {
                console.error('Failed to get canvas context!');
                alert('错误：无法获取画布上下文！');
                return;
            }
            
            this.resizeCanvas();
            this.setupEventListeners();
            this.updateUI();
            
            console.log('Showing start screen...');
            this.showScreen('start-screen');
            
            // 启动游戏循环
            this.lastTime = performance.now();
            this.gameLoop();
            
            console.log('Game initialized successfully!');
            
        } catch (error) {
            console.error('Error during initialization:', error);
            alert('游戏初始化失败！错误: ' + error.message);
            
            // 即使有错误，也尝试显示主菜单
            try {
                this.showScreen('start-screen');
            } catch (e) {
                console.error('Failed to show start screen:', e);
            }
        }
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight - 120; // 减去上下栏高度
    }
    
    setupEventListeners() {
        try {
            // 安全添加事件监听器的辅助函数
            const addListener = (elementId, event, handler) => {
                const element = document.getElementById(elementId);
                if (element) {
                    element.addEventListener(event, handler);
                } else {
                    console.warn(`Element not found: #${elementId}`);
                }
            };
            
            // 窗口大小改变
            window.addEventListener('resize', () => {
                this.resizeCanvas();
                if (this.map) {
                    this.map.canvas = this.canvas;
                    this.map.generatePath();
                    this.map.generateBuildSpots();
                }
            });
            
            // 画布事件
            if (this.canvas) {
                this.canvas.addEventListener('click', (e) => this.handleCanvasClick(e));
                this.canvas.addEventListener('mousemove', (e) => this.handleCanvasMouseMove(e));
            }
            
            // 主菜单按钮
            addListener('start-btn', 'click', () => this.showLevelSelect());
            addListener('skill-tree-btn', 'click', () => this.showSkillTree());
            addListener('tutorial-btn', 'click', () => this.showScreen('tutorial-screen'));
            
            // 返回主菜单按钮
            addListener('back-to-menu', 'click', () => this.showScreen('start-screen'));
            addListener('tutorial-back', 'click', () => this.showScreen('start-screen'));
            addListener('level-select-back', 'click', () => this.showScreen('start-screen'));
            
            // 塔选择
            const towerOptions = document.querySelectorAll('.tower-option');
            towerOptions.forEach(option => {
                option.addEventListener('click', () => {
                    const towerType = option.dataset.tower;
                    if (towerType) {
                        this.selectTowerType(towerType);
                    }
                });
            });
            
            // 游戏控制按钮
            addListener('pause-btn', 'click', () => this.togglePause());
            addListener('speed-btn', 'click', () => this.toggleSpeed());
            addListener('start-wave-btn', 'click', () => this.startWave());
            addListener('game-menu-btn', 'click', () => this.showPauseMenu());
            
            // 暂停菜单按钮
            addListener('resume-btn', 'click', () => this.resumeGame());
            addListener('restart-btn', 'click', () => this.restartLevel());
            addListener('quit-btn', 'click', () => this.exitToMenu());
            
            // 游戏结束按钮
            addListener('retry-btn', 'click', () => this.restartLevel());
            addListener('exit-to-menu-btn', 'click', () => this.exitToMenu());
            
            // 塔面板按钮
            addListener('close-panel', 'click', () => this.closeTowerPanel());
            addListener('sell-tower', 'click', () => this.sellTower());
            
            // 英雄技能
            addListener('hero-skill-1', 'click', () => this.useHeroSkill(1));
            addListener('hero-skill-2', 'click', () => this.useHeroSkill(2));
            
        } catch (error) {
            console.error('Error in setupEventListeners:', error);
        }
    }
    
    handleCanvasClick(e) {
        // 只有在游戏界面才处理点击
        if (!this.state.currentLevel || this.isPaused || this.gameOver) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // 检查是否点击了塔
        for (const tower of this.towers) {
            const dist = Math.sqrt((x - tower.x) ** 2 + (y - tower.y) ** 2);
            if (dist < 30) {
                this.selectTower(tower);
                return;
            }
        }
        
        // 检查是否点击了建造点
        if (this.map) {
            const buildSpot = this.map.getBuildSpotAt(x, y);
            if (buildSpot && !buildSpot.occupied) {
                if (this.selectedTowerType) {
                    this.buildTower(buildSpot);
                } else {
                    this.selectedBuildSpot = buildSpot;
                }
                return;
            }
        }
        
        // 移动英雄
        if (this.hero && !this.hero.isDead) {
            this.hero.moveTo(x, y);
        }
        
        // 取消选择
        this.selectedTower = null;
        this.selectedBuildSpot = null;
        this.closeTowerPanel();
    }
    
    handleCanvasMouseMove(e) {
        // 只有在游戏界面才处理鼠标移动
        if (!this.state.currentLevel) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // 更新悬停的建造点
        if (this.map) {
            this.selectedBuildSpot = this.map.getBuildSpotAt(x, y);
        }
    }
    
    selectTowerType(type) {
        this.selectedTowerType = type;
        
        // 更新UI
        const options = document.querySelectorAll('.tower-option');
        options.forEach(option => {
            option.classList.remove('selected');
            if (option.dataset.tower === type) {
                option.classList.add('selected');
            }
        });
    }
    
    selectTower(tower) {
        this.selectedTower = tower;
        this.selectedTowerType = null;
        
        // 更新塔面板
        this.updateTowerPanel(tower);
        
        // 移除选择状态
        const options = document.querySelectorAll('.tower-option');
        options.forEach(option => option.classList.remove('selected'));
    }
    
    buildTower(buildSpot) {
        const towerType = TOWER_TYPES[this.selectedTowerType];
        const cost = towerType.base.cost;
        
        if (this.state.gold < cost) {
            return;
        }
        
        this.state.gold -= cost;
        
        const tower = new Tower(this.selectedTowerType, buildSpot, this.state);
        this.towers.push(tower);
        
        buildSpot.occupied = true;
        buildSpot.tower = tower;
        
        this.updateUI();
        
        // 播放建造效果
        this.effects.push(new Effect({
            x: tower.x,
            y: tower.y,
            type: 'summon',
            duration: 500,
        }));
    }
    
    updateTowerPanel(tower) {
        const panel = document.getElementById('tower-panel');
        panel.classList.remove('hidden');
        
        document.getElementById('panel-tower-name').textContent = tower.name;
        document.getElementById('tower-level').textContent = tower.level;
        document.getElementById('tower-damage').textContent = Math.floor(tower.damage);
        document.getElementById('tower-range').textContent = Math.floor(tower.range);
        document.getElementById('tower-speed').textContent = tower.attackSpeed.toFixed(1);
        document.getElementById('sell-price').textContent = tower.getSellValue();
        
        // 更新升级选项
        const upgradeContainer = document.getElementById('upgrade-options');
        upgradeContainer.innerHTML = '';
        
        const upgrades = tower.getAvailableUpgrades();
        
        if (upgrades.length === 0) {
            upgradeContainer.innerHTML = '<div style="color: #a0a0a0; text-align: center; padding: 10px;">已达最高等级</div>';
        } else {
            for (const upgrade of upgrades) {
                const canAfford = this.state.gold >= upgrade.cost;
                const upgradeDiv = document.createElement('div');
                upgradeDiv.className = `upgrade-option ${canAfford ? '' : 'disabled'}`;
                upgradeDiv.innerHTML = `
                    <div class="upgrade-info">
                        <div class="upgrade-name">${upgrade.name}</div>
                        <div class="upgrade-desc">${upgrade.description}</div>
                    </div>
                    <div class="upgrade-cost">💰 ${upgrade.cost}</div>
                `;
                
                if (canAfford) {
                    upgradeDiv.addEventListener('click', () => {
                        this.upgradeTower(tower, upgrade);
                    });
                }
                
                upgradeContainer.appendChild(upgradeDiv);
            }
        }
    }
    
    upgradeTower(tower, upgrade) {
        if (this.state.gold < upgrade.cost) return;
        
        this.state.gold -= upgrade.cost;
        tower.upgrade(upgrade);
        
        this.updateTowerPanel(tower);
        this.updateUI();
        
        // 升级效果
        this.effects.push(new Effect({
            x: tower.x,
            y: tower.y,
            type: 'holyStrike',
            radius: 50,
            duration: 500,
        }));
    }
    
    closeTowerPanel() {
        document.getElementById('tower-panel').classList.add('hidden');
        this.selectedTower = null;
    }
    
    sellTower() {
        if (!this.selectedTower) return;
        
        const sellValue = this.selectedTower.getSellValue();
        this.state.gold += sellValue;
        
        // 从建造点移除
        this.selectedTower.spot.occupied = false;
        this.selectedTower.spot.tower = null;
        
        // 从塔列表移除
        const index = this.towers.indexOf(this.selectedTower);
        if (index > -1) {
            this.towers.splice(index, 1);
        }
        
        this.closeTowerPanel();
        this.updateUI();
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            document.getElementById('pause-menu').classList.remove('hidden');
            document.getElementById('pause-btn').textContent = '▶️ 继续';
        } else {
            document.getElementById('pause-menu').classList.add('hidden');
            document.getElementById('pause-btn').textContent = '⏸️ 暂停';
        }
    }
    
    showPauseMenu() {
        this.isPaused = true;
        document.getElementById('pause-menu').classList.remove('hidden');
    }
    
    resumeGame() {
        this.isPaused = false;
        document.getElementById('pause-menu').classList.add('hidden');
    }
    
    toggleSpeed() {
        const speeds = [1, 2, 3];
        const currentIndex = speeds.indexOf(this.gameSpeed);
        this.gameSpeed = speeds[(currentIndex + 1) % speeds.length];
        document.getElementById('speed-btn').textContent = `⏩ ${this.gameSpeed}x`;
    }
    
    startWave() {
        if (this.waveManager && !this.waveManager.isWaveActive && this.waveManager.currentWave < this.waveManager.totalWaves) {
            this.waveManager.startWave();
            this.state.isWaveActive = true;
        }
    }
    
    useHeroSkill(skillNum) {
        if (!this.hero) return;
        
        if (skillNum === 1) {
            this.hero.useSkill1(this.effects, this.enemies);
        } else if (skillNum === 2) {
            this.hero.useSkill2(this.effects);
        }
    }
    
    showScreen(screenId) {
        try {
            const screens = ['start-screen', 'skill-tree-screen', 'tutorial-screen', 'level-select-screen', 'game-screen'];
            screens.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    if (id === screenId) {
                        el.classList.add('active');
                        console.log('Showing screen:', screenId);
                    } else {
                        el.classList.remove('active');
                    }
                } else {
                    console.warn('Screen element not found:', id);
                }
            });
        } catch (error) {
            console.error('Error in showScreen:', error);
        }
    }
    
    showLevelSelect() {
        this.showScreen('level-select-screen');
        this.renderLevelSelect();
    }
    
    renderLevelSelect() {
        const grid = document.getElementById('level-grid');
        grid.innerHTML = '';
        
        for (const level of LEVELS) {
            const unlocked = this.state.unlockedLevels.includes(level.id);
            const stars = this.state.levelStars[level.id] || 0;
            
            const card = document.createElement('div');
            card.className = `level-card ${unlocked ? '' : 'locked'} ${stars > 0 ? 'completed' : ''}`;
            
            card.innerHTML = `
                <div class="level-number">${level.id}</div>
                <div class="level-name">${level.name}</div>
                <div class="level-difficulty">${level.difficulty}</div>
                <div class="level-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
            `;
            
            if (unlocked) {
                card.addEventListener('click', () => this.startLevel(level.id));
            }
            
            grid.appendChild(card);
        }
    }
    
    showSkillTree() {
        this.showScreen('skill-tree-screen');
        this.renderSkillTree();
    }
    
    renderSkillTree() {
        document.getElementById('skill-points-display').textContent = this.state.skillPoints;
        document.getElementById('menu-skill-points').textContent = this.state.skillPoints;
        
        const categories = {
            arrow: 'arrow-skills',
            cannon: 'cannon-skills',
            magic: 'magic-skills',
            barracks: 'barracks-skills',
            hero: 'hero-skills',
        };
        
        for (const [category, containerId] of Object.entries(categories)) {
            const container = document.getElementById(containerId);
            container.innerHTML = '';
            
            for (const skill of SKILL_TREE[category]) {
                const currentLevel = this.state.skillLevels[skill.id] || 0;
                const maxed = currentLevel >= skill.maxLevel;
                const canAfford = !maxed && this.state.skillPoints >= skill.cost;
                
                const item = document.createElement('div');
                item.className = `skill-item ${currentLevel > 0 ? 'unlocked' : ''} ${maxed ? 'maxed' : ''}`;
                
                item.innerHTML = `
                    <div class="skill-info">
                        <div class="skill-name">${skill.name}</div>
                        <div class="skill-desc">${skill.desc}</div>
                    </div>
                    <div class="skill-level">
                        <div class="skill-level-text">${currentLevel}/${skill.maxLevel}</div>
                        <button class="skill-btn" ${!canAfford ? 'disabled' : ''}>
                            ${maxed ? '已满' : `+${skill.cost}点`}
                        </button>
                    </div>
                `;
                
                if (canAfford) {
                    const btn = item.querySelector('.skill-btn');
                    btn.addEventListener('click', () => {
                        this.upgradeSkill(skill);
                    });
                }
                
                container.appendChild(item);
            }
        }
    }
    
    upgradeSkill(skill) {
        if (this.state.skillPoints < skill.cost) return;
        
        const currentLevel = this.state.skillLevels[skill.id] || 0;
        if (currentLevel >= skill.maxLevel) return;
        
        this.state.skillPoints -= skill.cost;
        this.state.skillLevels[skill.id] = currentLevel + 1;
        
        this.state.save();
        this.renderSkillTree();
    }
    
    startLevel(levelId) {
        const level = LEVELS[levelId - 1];
        
        // 重置关卡状态
        this.state.currentLevel = levelId;
        this.state.gold = level.startingGold;
        this.state.lives = CONFIG.INITIAL_LIVES;
        this.state.currentWave = 0;
        this.state.totalWaves = level.waves;
        this.state.isWaveActive = false;
        this.state.gameOver = false;
        this.state.victory = false;
        
        // 重置游戏对象
        this.towers = [];
        this.enemies = [];
        this.projectiles = [];
        this.effects = [];
        this.isPaused = false;
        this.gameSpeed = 1;
        this.selectedTowerType = null;
        this.selectedTower = null;
        this.selectedBuildSpot = null;
        this.gameOver = false;
        this.victory = false;
        
        // 创建地图
        this.map = new Map(this.canvas, level.path);
        this.hero = new Hero(this.state);
        this.waveManager = new WaveManager(levelId, this.state);
        
        // 显示游戏界面
        this.showScreen('game-screen');
        
        // 更新UI
        this.updateUI();
        
        // 重置按钮状态
        document.getElementById('pause-btn').textContent = '⏸️ 暂停';
        document.getElementById('speed-btn').textContent = '⏩ 1x';
        document.getElementById('pause-menu').classList.add('hidden');
        document.getElementById('game-over-screen').classList.add('hidden');
        document.getElementById('tower-panel').classList.add('hidden');
        
        const towerOptions = document.querySelectorAll('.tower-option');
        towerOptions.forEach(option => option.classList.remove('selected'));
    }
    
    restartLevel() {
        if (this.state.currentLevel) {
            this.startLevel(this.state.currentLevel);
        }
    }
    
    exitToMenu() {
        this.showScreen('start-screen');
        this.isPaused = false;
    }
    
    updateUI() {
        // 主菜单技能点
        document.getElementById('menu-skill-points').textContent = this.state.skillPoints;
        
        // 游戏界面
        if (this.state.currentLevel) {
            document.getElementById('lives').textContent = this.state.lives;
            document.getElementById('gold').textContent = this.state.gold;
            document.getElementById('wave').textContent = this.state.currentWave;
            document.getElementById('total-waves').textContent = this.state.totalWaves;
        }
        
        // 更新塔选择器按钮状态
        const towerOptions = document.querySelectorAll('.tower-option');
        towerOptions.forEach(option => {
            const type = option.dataset.tower;
            const cost = TOWER_TYPES[type].base.cost;
            const canAfford = this.state.gold >= cost;
            
            if (canAfford) {
                option.classList.remove('disabled');
            } else {
                option.classList.add('disabled');
            }
        });
    }
    
    checkGameOver() {
        if (this.state.lives <= 0 && !this.gameOver) {
            this.gameOver = true;
            this.victory = false;
            this.showGameOverScreen(false);
        }
        
        if (this.waveManager && this.waveManager.currentWave >= this.waveManager.totalWaves &&
            !this.waveManager.isWaveActive && this.enemies.every(e => e.isDead)) {
            this.gameOver = true;
            this.victory = true;
            
            // 解锁下一关
            const nextLevelId = this.state.currentLevel + 1;
            if (!this.state.unlockedLevels.includes(nextLevelId) && nextLevelId <= LEVELS.length) {
                this.state.unlockedLevels.push(nextLevelId);
            }
            
            // 计算星级
            let stars = 1;
            if (this.state.lives >= 15) stars = 3;
            else if (this.state.lives >= 10) stars = 2;
            
            this.state.levelStars[this.state.currentLevel] = Math.max(
                this.state.levelStars[this.state.currentLevel] || 0,
                stars
            );
            
            // 给予奖励
            const level = LEVELS[this.state.currentLevel - 1];
            this.state.skillPoints += level.reward;
            
            this.state.save();
            this.showGameOverScreen(true, stars, level.reward);
        }
    }
    
    showGameOverScreen(victory, stars = 0, reward = 0) {
        const screen = document.getElementById('game-over-screen');
        screen.classList.remove('hidden');
        
        const title = document.getElementById('game-result-title');
        const info = document.getElementById('game-result-info');
        
        if (victory) {
            title.textContent = '🎉 胜利！🎉';
            title.style.color = '#4ade80';
            info.innerHTML = `
                <p>恭喜你成功守护了王国！</p>
                <p>剩余生命: <span>${this.state.lives}</span></p>
                <p>获得星级: <span>${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span></p>
                <p>获得技能点: <span>+${reward}</span></p>
            `;
        } else {
            title.textContent = '💀 失败 💀';
            title.style.color = '#ef4444';
            info.innerHTML = `
                <p>敌人突破了防线...</p>
                <p>坚持波次: <span>${this.state.currentWave}</span></p>
                <p>再试一次吧！</p>
            `;
        }
    }
    
    gameLoop(currentTime = 0) {
        // 第一次调用时，使用currentTime作为lastTime，避免负数deltaTime
        if (this.lastTime === 0 || currentTime === 0) {
            this.lastTime = currentTime || performance.now();
        }
        
        const deltaTime = Math.max(0, (currentTime - this.lastTime)) * this.gameSpeed;
        this.lastTime = currentTime;
        
        // 如果在游戏界面且未暂停
        if (this.state.currentLevel && !this.isPaused && !this.gameOver) {
            this.update(deltaTime, currentTime);
        }
        
        // 渲染
        this.render();
        
        requestAnimationFrame((t) => this.gameLoop(t));
    }
    
    update(deltaTime, currentTime) {
        // 更新波次管理器
        if (this.waveManager) {
            this.waveManager.update(deltaTime, currentTime, this.enemies, this.map, this.effects);
        }
        
        // 更新塔
        for (const tower of this.towers) {
            tower.update(deltaTime, currentTime, this.enemies, this.projectiles, this.effects);
        }
        
        // 更新敌人
        for (const enemy of this.enemies) {
            enemy.update(deltaTime, currentTime, this.enemies, this.effects);
        }
        
        // 更新投射物
        for (const projectile of this.projectiles) {
            projectile.update(deltaTime, this.enemies, this.effects);
        }
        
        // 更新英雄
        if (this.hero) {
            this.hero.update(deltaTime, currentTime, this.enemies, this.effects);
        }
        
        // 更新效果
        for (const effect of this.effects) {
            effect.update(deltaTime);
        }
        
        // 清理已死亡的对象
        this.enemies = this.enemies.filter(e => !e.isDead || e.deathAnimation > 0);
        this.projectiles = this.projectiles.filter(p => !p.isDead);
        this.effects = this.effects.filter(e => !e.isDead);
        
        // 检查游戏结束
        this.checkGameOver();
        
        // 更新UI
        this.updateUI();
    }
    
    render() {
        // 如果不在游戏界面，不渲染游戏内容
        if (!this.state.currentLevel) return;
        
        const ctx = this.ctx;
        
        // 清空画布
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制地图
        if (this.map) {
            this.map.render(ctx);
        }
        
        // 绘制塔
        for (const tower of this.towers) {
            tower.render(ctx);
        }
        
        // 绘制敌人
        for (const enemy of this.enemies) {
            enemy.render(ctx);
        }
        
        // 绘制投射物
        for (const projectile of this.projectiles) {
            projectile.render(ctx);
        }
        
        // 绘制英雄
        if (this.hero) {
            this.hero.render(ctx);
        }
        
        // 绘制效果
        for (const effect of this.effects) {
            effect.render(ctx);
        }
        
        // 绘制选中建造点的预览
        if (this.selectedTowerType && this.selectedBuildSpot) {
            this.renderTowerPreview(ctx);
        }
    }
    
    renderTowerPreview(ctx) {
        const spot = this.selectedBuildSpot;
        const towerType = TOWER_TYPES[this.selectedTowerType];
        const base = towerType.base;
        
        const x = spot.x + spot.width / 2;
        const y = spot.y + spot.height / 2;
        
        // 范围预览
        ctx.fillStyle = 'rgba(74, 144, 217, 0.1)';
        ctx.strokeStyle = 'rgba(74, 144, 217, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, base.range, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        
        // 塔预览
        ctx.globalAlpha = 0.6;
        ctx.fillStyle = base.color;
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.font = '20px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(base.icon, x, y);
        ctx.globalAlpha = 1;
    }
}

// ==================== 初始化游戏 ====================
let game;

document.addEventListener('DOMContentLoaded', () => {
    game = new Game();
});
