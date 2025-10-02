import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { Credential } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { X, Eye, EyeOff, Trash2, Save, Star } from 'lucide-react'
import Swal from 'sweetalert2'

interface CredentialFormProps {
  credential: Credential | null
  onClose: () => void
  onSuccess: () => void
}

export default function CredentialForm({ credential, onClose, onSuccess }: CredentialFormProps) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    username: '',
    password: '',
    email: '',
    notes: '',
    tags: [] as string[],
    category: '',
    is_favorite: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [tagInput, setTagInput] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (credential) {
      setFormData({
        name: credential.name,
        url: credential.url || '',
        username: credential.username || '',
        password: credential.password || '',
        email: credential.email || '',
        notes: credential.notes || '',
        tags: credential.tags || [],
        category: credential.category || '',
        is_favorite: credential.is_favorite,
      })
    }
  }, [credential])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      Swal.fire({
        icon: 'warning',
        title: '提示',
        text: '请输入凭证名称',
        confirmButtonColor: '#3b82f6'
      })
      return
    }

    try {
      setSaving(true)

      const dataToSave = {
        name: formData.name.trim(),
        url: formData.url.trim() || null,
        username: formData.username.trim() || null,
        password: formData.password.trim() || null,
        email: formData.email.trim() || null,
        notes: formData.notes.trim() || null,
        tags: formData.tags.length > 0 ? formData.tags : null,
        category: formData.category.trim() || null,
        is_favorite: formData.is_favorite,
      }

      if (credential) {
        const { error } = await supabase
          .from('credentials')
          .update(dataToSave)
          .eq('id', credential.id)

        if (error) throw error
      } else {
        const { error } = await supabase
          .from('credentials')
          .insert([{
            ...dataToSave,
            user_id: user?.id
          }])

        if (error) throw error
      }

      onSuccess()
    } catch (error) {
      console.error('保存凭证失败:', error)
      Swal.fire({
        icon: 'error',
        title: '保存失败',
        text: '保存失败，请重试',
        confirmButtonColor: '#3b82f6'
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!credential) return

    const result = await Swal.fire({
      icon: 'warning',
      title: '确认删除',
      text: '确定要删除这个凭证吗？此操作无法撤销。',
      showCancelButton: true,
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280'
    })

    if (!result.isConfirmed) {
      return
    }

    try {
      setDeleting(true)

      const { error } = await supabase
        .from('credentials')
        .delete()
        .eq('id', credential.id)

      if (error) throw error

      onSuccess()
    } catch (error) {
      console.error('删除凭证失败:', error)
      Swal.fire({
        icon: 'error',
        title: '删除失败',
        text: '删除失败，请重试',
        confirmButtonColor: '#3b82f6'
      })
    } finally {
      setDeleting(false)
    }
  }

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()],
      })
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove),
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* 头部 */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              {credential ? '编辑凭证' : '创建新凭证'}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 表单内容 */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-4">
            {/* 名称 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                凭证名称 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="例如：GitHub API Token"
              />
            </div>

            {/* URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                网址
              </label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="https://example.com"
              />
            </div>

            {/* 用户名和邮箱 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  用户名/账号
                </label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="admin"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  邮箱
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="user@example.com"
                />
              </div>
            </div>

            {/* 密码 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                密码/Token/密钥
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* 分类和标签 */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  分类
                </label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="开发、生产、个人"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  标签
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="按回车添加"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                  >
                    添加
                  </button>
                </div>
              </div>
            </div>

            {/* 标签显示 */}
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-red-600 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* 备注 */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                备注信息
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                placeholder="添加备注信息..."
              />
            </div>

            {/* 收藏 */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                id="is_favorite"
                checked={formData.is_favorite}
                onChange={(e) => setFormData({ ...formData, is_favorite: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <Star className={`w-4 h-4 ${formData.is_favorite ? 'text-yellow-500 fill-yellow-500' : 'text-gray-400'}`} />
              <span className="text-sm font-medium text-gray-700">添加到收藏</span>
            </label>
          </div>

          {/* 按钮区域 */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200">
            <div>
              {credential && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 bg-red-50 rounded-md hover:bg-red-100 transition-colors disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                  {deleting ? '删除中...' : '删除凭证'}
                </button>
              )}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {saving ? '保存中...' : credential ? '更新凭证' : '创建凭证'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
