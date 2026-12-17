# 食味 · 中华风味图志

全国 **34 省级行政区**美食地图与七大中华美食专题全集。借鉴「城因」的地图交互、单列深度阅读流与高清图片语义巡检架构，呈现镇桌大菜、街头小吃、粉面碳水、道地风物与寻味老字号，并支持「吃过 / 想吃」双维打卡与个人美食护照。

## 功能亮点

- **全国美食地图门户**：34 省交互地图，支持八大菜系、味型分布、南粉北面、打卡点亮四种着色模式
- **城市美食图志长卷**：城市风味总论 + 五大分卷（大菜 / 小吃 / 粉面 / 风物 / 老街）纯单列宽幅阅读
- **七大中华美食专题馆**：八大菜系全席、中华面全集、中华粉全集、火锅江湖、碳水早点、烧烤夜市、糕点糖水
- **美食护照打卡**：每道菜「吃过 / 想吃」、点亮城市与省份、八大菜系解锁进度
- **寻味地图沙盘**：MapLibre GL 老店与美食街定位联动
- **美图语义巡检**：`scripts/food_photo_audit.py` 抓取维基/Commons 高清实拍并写入 `semantic-ledger.json`

## 技术栈

- React 18 + TypeScript + Vite 6
- MapLibre GL
- 本地瓦片磁盘缓存（兼容 dili 的 tiles-cache 软链）

## 本地开发

```bash
npm install
npm run dev        # 默认 http://localhost:5196
npm run build
npm run preview
```

### 离线研发检查

`npm test` 使用 Node 内置测试运行器直接加载 TypeScript 源文件，需
Node **22.18+ 或 24+**（原生类型擦除支持）；无需安装测试框架或项目依赖。
测试只使用合成字符串，不启动浏览器、不访问网络、不读取个人打卡记录。
当前覆盖 `publicPath` 的根路径回退、斜杠归一化、HTTP/data URL 保留及查询串；
不覆盖 Vite 注入的子路径 `BASE_URL`、地图服务或 UI。

```bash
npm test
npm run typecheck  # 复用 build 的 tsc --noEmit，需要已安装锁文件依赖
npm run build      # 原有完整验收：类型检查通过后才构建
```

全新环境没有 `node_modules` 时，类型检查和构建会因缺少 `tsc` 失败，
不能把独立合成测试通过视为完整构建通过。需要完整构建时，可在允许安装依赖的
环境使用 `npm ci --ignore-scripts --no-audit --no-fund` 复用 `package-lock.json`，
不升级依赖；禁用安装脚本后的构建可用性仍需实测。离线安装还需要完整的 npm 缓存。

Cloud 和本地采用相同命令，但依赖缓存、Node 版本和服务可达性可能不同。
`dev` 默认端口为 5196，`preview` 默认端口为 4176；两者的瓦片中间件
可能访问外部地图服务并写入 `public/tiles-cache`。下列图片抓取及内容生成脚本
也会联网或覆盖文件，不属于离线检查。无外部服务授权时仅运行上述合成测试和静态检查。

### 美食图片抓取

```bash
python3 scripts/food_photo_audit.py --limit 40 --only-missing
python3 scripts/food_photo_audit.py --only-missing   # 继续补全
```

### 重新生成城市 / 专题数据

```bash
python3 scripts/gen_all_city_packs.py
cd scripts && python3 gen_topic_1_eight_cuisines.py && python3 gen_topic_2_noodles.py \
  && python3 gen_topic_3_4_rice_hotpot.py && python3 gen_topic_5_6_7_and_index.py
```

## 数据规模

- **78** 座核心美食名城，覆盖全部 **34** 省级行政区
- 每城 5 卷 × 3 词条 ≈ **1170** 道城市菜品词条
- 七大专题合计 **160+** 道跨省策展名录
- 「丹砂宣纸 · 烟火食单」东方美食视觉体系

## 美学

宣纸白 `#FAF6F0` · 朱砂红 `#B91C1C` · 琥珀金 `#B45309` · 青花蓝 `#1E3A5F` · 山野绿 `#15803D`
