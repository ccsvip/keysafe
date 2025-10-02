# 数据库迁移说明

## 应用迁移

有两种方式应用数据库迁移：

### 方式 1：通过 Supabase Dashboard（推荐）

1. 访问 [Supabase Dashboard](https://supabase.com/dashboard)
2. 选择项目：`gqdtabkntozriqnrwlme`
3. 进入 SQL Editor
4. 复制 `supabase/migrations/20251002_create_credentials_table.sql` 的内容
5. 粘贴并执行

### 方式 2：使用 Supabase CLI

```bash
# 安装 Supabase CLI（如果还没安装）
npm install -g supabase

# 链接到远程项目
supabase link --project-ref gqdtabkntozriqnrwlme

# 应用迁移
supabase db push
```

## 表结构说明

**credentials 表字段：**
- `name` (必填) - 凭证名称
- `url` (可选) - 网址
- `username` (可选) - 账号/用户名
- `password` (可选) - 密码/Token/密钥
- `email` (可选) - 邮箱
- `notes` (可选) - 备注
- `tags` (可选) - 标签数组
- `category` (可选) - 分类
- `is_favorite` - 是否收藏

**安全特性：**
- 启用了 Row Level Security (RLS)
- 用户只能访问自己的数据
- 自动更新 `updated_at` 时间戳
