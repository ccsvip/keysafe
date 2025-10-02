import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import type { Credential } from '../lib/supabase'
import { Plus, Search, Star, Globe, User, Lock, Mail, Tag } from 'lucide-react'
import CredentialForm from '../components/CredentialForm'

export default function CredentialList() {
  const [credentials, setCredentials] = useState<Credential[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingCredential, setEditingCredential] = useState<Credential | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchCredentials()
  }, [])

  async function fetchCredentials() {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('credentials')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setCredentials(data || [])
    } catch (error) {
      console.error('获取凭证失败:', error)
    } finally {
      setLoading(false)
    }
  }

  async function toggleFavorite(credential: Credential) {
    try {
      const { error } = await supabase
        .from('credentials')
        .update({ is_favorite: !credential.is_favorite })
        .eq('id', credential.id)

      if (error) throw error
      fetchCredentials()
    } catch (error) {
      console.error('更新收藏状态失败:', error)
    }
  }

  const filteredCredentials = credentials.filter(cred =>
    cred.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cred.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cred.url?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cred.email?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">加载中...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 搜索和操作栏 */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="搜索凭证..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          onClick={() => {
            setEditingCredential(null)
            setShowForm(true)
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          新建凭证
        </button>
      </div>

      {/* 凭证列表 */}
      {filteredCredentials.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">暂无凭证数据</p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-4 text-blue-600 hover:text-blue-700"
          >
            创建第一个凭证
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCredentials.map((credential) => (
            <div
              key={credential.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => {
                setEditingCredential(credential)
                setShowForm(true)
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900 text-lg flex-1">{credential.name}</h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorite(credential)
                  }}
                  className="text-gray-400 hover:text-yellow-500 transition-colors"
                >
                  <Star
                    className={`w-5 h-5 ${credential.is_favorite ? 'fill-yellow-500 text-yellow-500' : ''}`}
                  />
                </button>
              </div>

              <div className="space-y-2 text-sm">
                {credential.url && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Globe className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{credential.url}</span>
                  </div>
                )}

                {credential.username && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{credential.username}</span>
                  </div>
                )}

                {credential.email && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{credential.email}</span>
                  </div>
                )}

                {credential.password && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <Lock className="w-4 h-4 flex-shrink-0" />
                    <span>••••••••</span>
                  </div>
                )}

                {credential.tags && credential.tags.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    {credential.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {credential.category && (
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-500">{credential.category}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 表单模态框 */}
      {showForm && (
        <CredentialForm
          credential={editingCredential}
          onClose={() => {
            setShowForm(false)
            setEditingCredential(null)
          }}
          onSuccess={() => {
            fetchCredentials()
            setShowForm(false)
            setEditingCredential(null)
          }}
        />
      )}
    </div>
  )
}
