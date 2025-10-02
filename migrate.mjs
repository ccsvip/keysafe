import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://gqdtabkntozriqnrwlme.supabase.co'
const supabaseKey = 'sbp_b3ed493b5e5b657cea39a6ddb941a7142f8c16a1'

const supabase = createClient(supabaseUrl, supabaseKey)

const sql = `
-- 创建 credentials 表
CREATE TABLE IF NOT EXISTS credentials (
  -- 基础字段
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,

  -- 必填字段
  name TEXT NOT NULL,

  -- 可选字段（全部明文可读）
  url TEXT,
  username TEXT,
  password TEXT,
  email TEXT,
  notes TEXT,

  -- 辅助字段
  tags TEXT[] DEFAULT '{}',
  category TEXT,
  is_favorite BOOLEAN DEFAULT false,

  -- 时间戳
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引以优化查询性能
CREATE INDEX IF NOT EXISTS idx_credentials_user_id ON credentials(user_id);
CREATE INDEX IF NOT EXISTS idx_credentials_name ON credentials(name);
CREATE INDEX IF NOT EXISTS idx_credentials_category ON credentials(category);
CREATE INDEX IF NOT EXISTS idx_credentials_tags ON credentials USING GIN(tags);
CREATE INDEX IF NOT EXISTS idx_credentials_created_at ON credentials(created_at DESC);

-- 创建更新时间自动触发器
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_credentials_updated_at
  BEFORE UPDATE ON credentials
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- 启用 Row Level Security (RLS)
ALTER TABLE credentials ENABLE ROW LEVEL SECURITY;

-- 创建 RLS 策略：用户只能访问自己的数据
CREATE POLICY "用户只能查看自己的凭证"
  ON credentials FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "用户只能创建自己的凭证"
  ON credentials FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "用户只能更新自己的凭证"
  ON credentials FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "用户只能删除自己的凭证"
  ON credentials FOR DELETE
  USING (auth.uid() = user_id);
`

async function runMigration() {
  try {
    console.log('🚀 开始执行数据库迁移...')

    const { data, error } = await supabase.rpc('exec_sql', { sql_query: sql })

    if (error) {
      console.error('❌ 迁移失败:', error)
      process.exit(1)
    }

    console.log('✅ 数据库迁移成功！')
    console.log('📊 结果:', data)
  } catch (err) {
    console.error('❌ 执行错误:', err)
    process.exit(1)
  }
}

runMigration()
