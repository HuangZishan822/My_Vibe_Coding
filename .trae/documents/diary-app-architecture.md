## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        A[React 应用]
        B[状态管理 - Context API]
        C[本地存储 - LocalStorage]
    end
    
    subgraph "组件层"
        D[日记编辑器]
        E[主题设置]
        F[图片管理]
        G[日记列表]
    end
    
    A --> B
    B --> C
    A --> D
    A --> E
    A --> F
    A --> G
```

## 2. 技术说明
- **前端框架**：React@18 + TypeScript
- **样式方案**：Tailwind CSS@3 + CSS Variables
- **构建工具**：Vite
- **图标库**：Lucide React
- **数据存储**：LocalStorage（本地持久化）
- **图片存储**：Base64 编码存储在 LocalStorage

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| `/` | 日记列表页，展示所有日记 |
| `/edit/:id` | 编辑日记页面，id 为 new 时创建新日记 |

## 4. API 定义
无需后端 API，使用本地存储

### 数据接口定义
```typescript
interface Diary {
  id: string;
  title: string;
  content: string;
  images: string[];
  createdAt: string;
  updatedAt: string;
  theme: ThemeSettings;
}

interface ThemeSettings {
  backgroundColor: string;
  fontFamily: string;
  fontSize: number;
  textColor: string;
}

interface AppSettings {
  globalTheme: 'light' | 'dark';
  defaultFont: string;
  defaultFontSize: number;
}
```

## 5. 服务器架构图
无需服务器，纯前端应用

## 6. 数据模型

### 6.1 数据模型定义

```mermaid
erDiagram
    DIARY {
        string id PK
        string title
        text content
        json images
        datetime createdAt
        datetime updatedAt
        json theme
    }
    
    SETTINGS {
        string id PK
        string globalTheme
        string defaultFont
        number defaultFontSize
    }
```

### 6.2 数据存储结构
```typescript
const STORAGE_KEYS = {
  DIARIES: 'diary_app_diaries',
  SETTINGS: 'diary_app_settings'
};

const DEFAULT_SETTINGS: AppSettings = {
  globalTheme: 'light',
  defaultFont: 'Noto Serif SC',
  defaultFontSize: 16
};
```

## 7. 关键技术实现

### 7.1 图片处理
- 使用 FileReader API 读取图片为 Base64
- 图片压缩：限制最大宽度 1200px
- 存储限制：单张图片不超过 2MB

### 7.2 主题系统
- 使用 CSS Variables 实现主题切换
- 预设 5 种主题配色方案
- 支持自定义颜色选择

### 7.3 富文本编辑
- 使用 contentEditable 实现基础富文本
- 支持基本格式：粗体、斜体、下划线
- 字体选择：提供 5-8 种优雅字体

### 7.4 数据持久化
- 自动保存：输入防抖 500ms 后保存
- 手动保存：点击保存按钮
- 数据迁移：支持导出/导入 JSON
