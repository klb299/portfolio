// 修改项目文案、播放时间和章节位置时，只需编辑这里。
// 章节时间用秒表示，对应 assets/项目代号-序号.webp 的实录截图。
const profile = {
  name: '白宇航',
  email: 'lvjinyang678@gmail.com',
  school: '长春光华学院 · 数字媒体技术 · 2028 届本科',
  intro: '我用 Unity 和 Three.js 开发交互作品，也做三维建模、角色动画和视频剪辑。我喜欢把抽象的知识变成能亲手试一试的体验，比如在网页中逐层拆解斗拱，或在虚拟展馆里跟着步骤制作打糕。'
};

const projects = [
  {
    id: 'yiguang', name: '遗光秘钥', icon: 'game',
    category: '第一人称解谜游戏', platform: 'Unity',
    summary: '重返童年旧宅，翻找散落各处的日记与卡牌。循着微弱的灯光，解开环环相扣的机关。',
    focus: 78, mobile: 83, concept: true,
    duration: '05:11',
    subtitle: '第一人称 3D 解谜游戏',
    role: 'Unity 协作开发',
    work: '我参与了部分 C# 脚本的编写，并协助团队排查和修复游戏功能缺陷。',
    detail: '玩家从一间熟悉的客厅出发，搜集物品、翻阅日记，把看似无关的线索串联起来。接通电路、排列卡牌，再从拼图中找出密码，打开通往地下的门。',
    tools: ['Unity', 'C#'],
    award: '全国大学生数字媒体科技作品及创意竞赛 · 全国三等奖',
    chapters: [[86,'旧宅探索'], [109,'电路机关'], [194,'卡牌谜题'], [268,'拼图密码']]
  },
  {
    id: 'baishan', name: '白山薪传', icon: 'cube',
    category: '非遗交互体验', platform: 'Unity',
    summary: '走进朝鲜族民俗展馆，探索展品背后的故事。亲手打糕、投掷尤茨，跟着工序制作一支洞箫。',
    focus: 53, mobile: 52, light: true,
    duration: '05:51',
    subtitle: '朝鲜族民俗非遗交互体验馆',
    role: 'Unity 交互开发与三维制作',
    work: '我将打糕、尤茨游戏和洞箫制作拆成可操作的步骤，用 C# 编写交互脚本，两周内完成 PC 端体验。我还制作了场景模型，完成人物骨骼绑定和动画制作。',
    detail: '参观者在虚拟村落和展馆中自由走动，点选展品了解民俗故事，也可以参加小游戏，通过问答复习刚刚接触的知识。',
    tools: ['Unity', 'C#', 'Blender', '腾讯混元 3D'],
    award: '吉林省虚拟现实大赛 · 一等奖',
    chapters: [[52,'民俗展馆'], [151,'打糕体验'], [247,'乐器展区'], [297,'AI 问答']]
  },
  {
    id: 'yunlian', name: '云联匠境', icon: 'chip',
    category: 'AIoT 仿真实训', platform: 'Unity',
    summary: '接好开发板，编译程序，点亮 LED 流水灯。再把多块开发板连成网，查看传感器的实时读数。',
    focus: 75, mobile: 79, concept: true,
    duration: '02:27',
    subtitle: 'AIoT 虚实一体化仿真教育平台',
    credit: '全部效果由我独立实现',
    role: 'Unity 客户端独立开发',
    work: '我用 C# 实现了开发板接线、工程导入和程序编译的仿真流程。学生每完成一步，清单里的对应项就会变绿并打勾。程序运行后，板上的 LED 按设定顺序亮起。',
    implementation: '我把实验步骤写进 JSON，新增同类实验时只需改配置。为了让学生边做边验证，我通过 TCP 对接上位机，展示实时读数，并接入 DeepSeek 提供实验问答。',
    detail: '学生先在虚拟实验台上调试一块开发板，再配置网关，把多台设备连起来。接入真实硬件后，可以对照温湿度计、监测大屏和手机端的读数，检查数据有没有传到位。',
    tools: ['Unity', 'C#', 'TCP', 'DeepSeek'],
    chapters: [[25,'流水灯调试'], [48,'网关组网'], [84,'数据监测'], [131,'AI 助教']]
  },
  {
    id: 'jiyun', name: '吉韵禾野', icon: 'globe',
    category: '乡村振兴数字平台', platform: 'Web',
    summary: '农户在手机上预约农机，合作社在后台接单调度。走进三维展厅，还能用一分钟体验黑土地上的四季。',
    focus: 57, mobile: 60, light: true,
    duration: '04:47',
    subtitle: '乡村振兴数字平台',
    credit: '整个项目由我独立完成',
    role: '独立设计与开发',
    work: '我把手机端和管理后台并排放在同一屏，用 Pinia 让两端共享数据。在后台上架一款农产品，左侧手机就会同步显示新品，无需刷新页面。',
    implementation: '我用 Three.js 展示一米深的黑土剖面，给水稻模型加上时间轴，方便对照抽穗和成熟时的变化。我还设计并开发了《黑土守护者》，把春耕、夏管、秋收和冬藏做成一分钟的田间游戏。',
    detail: '消费者可以查一袋米的产地和流转记录，农户能按地块预约农机。合作社在后台安排作业，管理人员则通过指挥大屏查看各地的生产情况。',
    tools: ['Web', 'Pinia', 'Three.js', '数据可视化'],
    chapters: [[30,'移动端体验'], [112,'双端联动'], [169,'三维展厅'], [257,'四季游戏']]
  },
  {
    id: 'gongque', name: '宫阙志', icon: 'cube',
    category: '古建三维交互', platform: 'Three.js',
    summary: '从大明宫的殿宇全景，走近檐下的斗拱。逐层拆解模型，看清木构件如何彼此咬合。',
    focus: 76, mobile: 71, light: true, concept: true,
    duration: window.gongqueVideo?.duration,
    subtitle: '数绘山河 · 古建筑三维交互网站',
    credit: '全部效果由我独立实现',
    role: '前端独立开发与三维建模',
    work: '我制作了大明宫和斗拱模型，用 Three.js 实现旋转、缩放和分层拆解。拖动滑杆可以控制各层的间距。我用射线检测识别点选的木构件，让它高亮并同步显示名称、尺寸和承托作用。',
    implementation: '我保留了模型的几何结构，只优化 GLB 内嵌贴图，就让两份模型的合计文件体积减少了约 89%。',
    detail: '从故宫的中轴平面图切换到滕王阁的立面线稿，再绕着大明宫观察重檐。走近檐下的斗拱，可以在实体模型和营造线图之间切换，看清各层木构件如何咬合。',
    tools: ['Three.js', 'JavaScript', 'GLB'],
    award: '中国大学生计算机设计大赛吉林省赛 · 一等奖',
    chapters: window.gongqueVideo?.chapters || []
  },
  {
    id: 'otter', name: '獭獭小屋', icon: 'game', portrait: true,
    category: '休闲陪伴游戏', platform: 'Android',
    summary: '给小水獭取个名字，和它一起住进湖边小屋。拆一件包裹，画一张明信片，或折架纸飞机去旅行。',
    focus: 29, mobile: 28, light: true, duration: '07:03',
    subtitle: '湖边小屋里的十款互动小游戏',
    tools: ['Android', 'JavaScript', 'WebGL', '本地 AI'],
    detail: '小屋里的物件就是游戏入口。轻点玻璃瓶，敲出的碎片可以拼成彩窗。点选窗边的纸飞机，沿折痕拖动指尖，就能把它放飞到山谷、枫林或雪原。',
    work: '在格子铺可以直接挑选十款小游戏。回到小屋，还能给小獭换装、和它聊天，或翻看收藏的画作和磁带。',
    chapters: [[0,'初遇糯米'],[23,'捏捏盒'],[42,'碎光彩窗'],[60,'晴雨磁带'],[88,'窗边书房'],
      [110,'小獭邮局'],[184,'纸翼乘风'],[219,'随雁远行'],[249,'正念时光'],[291,'漫彩画本'],
      [329,'水獭嬉游与衣橱'],[354,'小屋与彩石罐'],[367,'和糯米聊天'],[378,'收藏与设置'],[400,'晚安小獭']]
  },
  {
    id: 'island', name: '成长岛', icon: 'game',
    category: '企业员工成长小游戏', platform: 'H5',
    summary: '答一道微课题，给同事写一张感谢卡。完成每日和每周任务，积累经验，解锁岛上的成长徽章。',
    focus: 74, mobile: 72, light: true,
    url: 'https://klb299.github.io/growth-island/',
    subtitle: '员工学习与协作的游戏化体验',
    tools: ['HTML5', 'JavaScript', 'CSS', '本地存档'],
    detail: '从 3 级开始，距离升级还差 40 点经验。答对第一道微课题，就能获得 50 点经验，升到 4 级并解锁「乘风破浪」徽章。',
    work: '除了答题，还可以写感谢卡、提名 AI 先行者、回顾每周目标。连续签到七天能打开宝箱，在头像菜单里选择「模拟下一天」即可体验。',
    chapters: []
  },
  {
    id: 'guojing', name: '过境：雨季之后', icon: 'film', shortFilm: true,
    category: '三维动画短片', platform: 'Blender',
    summary: '雨停了，废弃的公交车旁，积水映出一道缓缓移动的巨影。顺着倒影抬头望去，它正从楼宇之间经过。',
    focus: 46, mobile: 45, duration: '00:20',
    subtitle: '末日废城中的 20 秒长镜头',
    role: '场景建模与动画渲染',
    work: '我在 Blender 中搭建了雨后的街区，把镜头放在接近路面的位置，让观众先从积水的倒影里察觉远处的动静。',
    implementation: '场景建模和细节制作按 4K 渲染目标准备。受设备性能和渲染时间限制，最终成片以 720p（1280 × 720）输出。',
    detail: '藤蔓爬上车窗，杂草从路面裂隙里长出来。镜头沿着路灯向上仰起，两侧的楼房逐渐退到画面边缘，巨大的身影没入浓雾，街道又恢复了平静。',
    tools: ['Blender', '场景建模', '镜头动画'],
    chapters: [[0,'雨后街道'], [6,'循影仰望'], [9,'巨影过境'], [15,'雾中余景']]
  },
  {
    id: 'beyond', name: '跨越命运的彼岸', icon: 'film', film: true,
    category: '动画电影混剪', platform: '剪映独立剪辑',
    summary: '从晴空下伸出的手，到黄昏时交错的身影。我用剪映把三部电影剪成了一场跨越时空的重逢。',
    focus: 53, mobile: 62, light: true,
    duration: '06:41',
    subtitle: '新海诚三部曲 · 动画电影混剪',
    role: '个人独立剪辑',
    work: '我用剪映独立完成了这支混剪。前半段用雨滴、彗星和烟花衔接不同电影的场景，结尾放慢节奏，把镜头留给擦肩而过后回头的两个人。',
    detail: '画面选自新海诚执导的《你的名字。》《天气之子》和《铃芽之旅》。',
    tools: ['剪映', '镜头组接', '音乐卡点'],
    chapters: [[34,'晴空之上'], [157,'彗星与烟花'], [225,'穿越风暴'], [346,'阶梯重逢']]
  }
];
