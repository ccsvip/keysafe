# 🔐 KeySafe - 密钥管理系统

KeySafe 是一个灵活的密钥管理系统，用于安全存储和管理常用字段信息。

## ✨ 功能特性

- ✅ **灵活字段**：支持存储各种类型的信息（账号密码、Token、API密钥等）
- ✅ **CRUD 操作**：完整的创建、读取、更新、删除功能
- ✅ **搜索筛选**：快速搜索和标签筛选
- ✅ **收藏功能**：标记重要凭证
- ✅ **响应式设计**：80% 宽度居中布局，移动端自适应
- ✅ **数据安全**：基于 Supabase Row Level Security (RLS)

## 🏗️ 技术栈

**前端：**
- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (图标)

**后端/数据库：**
- Supabase (PostgreSQL + Auth + RLS)

## 📦 安装与运行

### 1. 克隆项目

```bash
git clone <repository-url>
cd KeySafe
```

### 2. 应用数据库迁移

访问 [Supabase Dashboard](https://supabase.com/dashboard/project/gqdtabkntozriqnrwlme/editor) 并执行：

```sql
-- 复制 supabase/migrations/20251002_create_credentials_table.sql 的内容并执行
```

详细说明见：`supabase/README.md`

### 3. 配置环境变量

```bash
cd client
cp .env.example .env
```

编辑 `.env` 文件，填入你的 Supabase 配置：

```env
VITE_SUPABASE_URL=https://gqdtabkntozriqnrwlme.supabase.co
VITE_SUPABASE_ANON_KEY=你的匿名密钥
```

> 从 [Supabase Project Settings](https://supabase.com/dashboard/project/gqdtabkntozriqnrwlme/settings/api) 获取 Anon Key

### 4. 安装依赖并运行

```bash
npm install
npm run dev
```

访问 http://localhost:5173

## 📊 数据库表结构

**credentials 表：**

| 字段 | 类型 | 说明 | 必填 |
|------|------|------|------|
| id | UUID | 主键 | ✅ |
| user_id | UUID | 用户ID | ✅ |
| name | TEXT | 凭证名称 | ✅ |
| url | TEXT | 网址 | ❌ |
| username | TEXT | 用户名/账号 | ❌ |
| password | TEXT | 密码/Token/密钥 | ❌ |
| email | TEXT | 邮箱 | ❌ |
| notes | TEXT | 备注 | ❌ |
| tags | TEXT[] | 标签数组 | ❌ |
| category | TEXT | 分类 | ❌ |
| is_favorite | BOOLEAN | 是否收藏 | ✅ |
| created_at | TIMESTAMPTZ | 创建时间 | ✅ |
| updated_at | TIMESTAMPTZ | 更新时间 | ✅ |

## 🎨 使用场景

KeySafe 非常灵活，可以用于存储：

1. **完整的账号信息**
   - 网站、账号、密码、邮箱等

2. **API Token**
   - 只需要 name + password 字段

3. **备忘录**
   - 只需要 name + notes 字段

4. **开发凭证**
   - 使用标签和分类进行组织

## 📁 项目结构

```
KeySafe/
├── client/                 # 前端项目
│   ├── src/
│   │   ├── components/     # UI 组件
│   │   │   ├── Layout.tsx
│   │   │   └── CredentialForm.tsx
│   │   ├── pages/          # 页面
│   │   │   └── CredentialList.tsx
│   │   ├── lib/            # 工具库
│   │   │   └── supabase.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── supabase/               # 数据库迁移
    ├── migrations/
    │   └── 20251002_create_credentials_table.sql
    └── README.md
```

## 🛠️ 开发命令

```bash
# 进入前端目录
cd client

# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview

# 代码检查
npm run lint
```

## 🔒 安全说明

- ✅ 使用 Supabase Row Level Security (RLS) 确保数据隔离
- ✅ 用户只能访问自己的数据
- ⚠️ 当前版本密码字段为明文存储（适合存储非高敏感信息）
- 💡 如需存储高敏感信息，建议实现客户端加密

## 📝 开发规范

根据 `CLAUDE.md` 规定：

- 每次代码修改后必须使用 `repomix mcp` 打包项目
- 更新 `项目说明.md`
- 更新 `依赖分析报告.md`
- 使用 `memory mcp` 保存关键决策到记忆

## 📄 License

MIT
