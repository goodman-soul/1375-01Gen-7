## 1. 架构设计

```mermaid
graph LR
    A["浏览器端 React 前端"] --> B["React Router 路由"]
    B --> C["页面组件"]
    C --> D["首页 Home"]
    C --> E["分类浏览页 Explore"]
    C --> F["展品详情页 ArtifactDetail"]
    C --> G["工坊体验页 Workshop"]
    H["数据层 Mock Data"] --> C
    I["样式系统 Tailwind CSS"] --> C
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript
- **构建工具**：Vite@5
- **样式方案**：Tailwind CSS@3 + CSS Variables
- **路由管理**：React Router DOM@6
- **状态管理**：Zustand（轻量状态，用于筛选状态等）
- **图标库**：Lucide React
- **后端**：无（纯前端展示，Mock 数据内置

## 3. 路由定义

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 品牌叙事、四维度导航、精选展品 |
| `/explore` | 分类浏览页 | 多维度筛选、展品列表 |
| `/artifact/:id` | 展品详情页 | 展品信息、年代、用途、馆藏 |
| `/workshop` | 工坊体验页 | 路线、预约、安全 |

## 4. 数据模型

### 4.1 展品数据 (Artifact)

```typescript
interface Artifact {
  id: string;
  name: string;
  era: string;           // 年代
  dynasty: string;    // 朝代
  purpose: string;   // 用途
  location: string; // 馆藏位置
  kiln: string;     // 窑址
  glaze: string;      // 釉色
  shape: string;      // 器型
  process: string;   // 烧制工序
  images: string[];  // 图片列表
  description: string; // 详细描述
  craftDetail: {
    glaze: string;   // 釉色详解
    shape: string;   // 器型详解
    firing: string; // 烧制工艺详解
  };
}
```

### 4.2 窑址数据 (Kiln)

```typescript
interface Kiln {
  id: string;
  name: string;
  location: string;
  era: string;
  description: string;
  image: string;
}
```

### 4.3 釉色数据 (Glaze)

```typescript
interface Glaze {
  id: string;
  name: string;
  color: string;
  description: string;
  image: string;
}
```

### 4.4 器型数据 (Shape)

```typescript
interface Shape {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
}
```

### 4.5 工序数据 (Process)

```typescript
interface Process {
  id: string;
  name: string;
  steps: string[];
  description: string;
  image: string;
}
```

### 4.6 工坊体验数据 (Workshop)

```typescript
interface WorkshopInfo {
  routes: WorkshopRoute[];
  bookingInfo: BookingInfo;
  safetyRules: SafetyRule[];
}

interface WorkshopRoute {
  id: string;
  name: string;
  duration: string;
  description: string;
  steps: RouteStep[];
}

interface RouteStep {
  order: number;
  title: string;
  description: string;
  duration: string;
}

interface BookingInfo {
  methods: string[];
  price: string;
  capacity: string;
  notice: string[];
}

interface SafetyRule {
  category: string;
  items: string[];
}
```

## 5. 项目结构

```
src/
├── components/         # 可复用组件
│   ├── layout/        # 布局组件（Header、Footer等）
│   ├── artifact/      # 展品相关组件
│   └── ui/           # 基础 UI 组件
├── pages/            # 页面组件
│   ├── Home.tsx
│   ├── Explore.tsx
│   ├── ArtifactDetail.tsx
│   └── Workshop.tsx
├── data/             # Mock 数据
│   ├── artifacts.ts
│   ├── kilns.ts
│   ├── glazes.ts
│   ├── shapes.ts
│   ├── processes.ts
│   └── workshop.ts
├── types/            # TypeScript 类型定义
│   └── index.ts
├── hooks/            # 自定义 Hooks
├── utils/            # 工具函数
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 样式体系

### 6.1 设计令牌（CSS Variables + Tailwind Config）

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        clay: {
          50: '#F5F0E8',
          100: '#E8DFD0',
          200: '#D4C4A8',
          300: '#B8A080',
          400: '#8B7355',
          500: '#6B5344',
          600: '#5A4538',
          700: '#4A2C2A',
          800: '#3A2220',
          900: '#2A1818',
        },
        celadon: {
          100: '#E0EDE9',
          200: '#C0D9D2',
          300: '#9CC0B7',
          400: '#7BA098',
          500: '#5D857E',
          600: '#456963',
        },
        ochre: {
          300: '#E09060',
          400: '#D07840',
          500: '#B8602C',
          600: '#9A4E20',
        },
        ink: {
          900: '#1A1614',
          800: '#2A2420',
          700: '#3A3430',
        }
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'serif'],
        sans: ['"Noto Sans SC"', 'sans-serif'],
      },
    }
  }
}
```

### 6.2 动画体系

- `fade-in`：淡入动画
- `slide-up`：上滑淡入
- `slow-reveal`：缓慢揭示
- `hover-lift`：悬停微抬升

## 7. 性能与体验优化

- 图片懒加载
- 组件按需渲染
- CSS 动画使用 transform/opacity 实现硬件加速
- 滚动使用 Intersection Observer 实现滚动触发动画
- 响应式图片，不同设备加载合适尺寸
