import type { ReactNode } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { LogOut, User } from 'lucide-react'
import Swal from 'sweetalert2'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    const result = await Swal.fire({
      icon: 'question',
      title: '确认登出',
      text: '确定要登出吗？',
      showCancelButton: true,
      confirmButtonText: '确定登出',
      cancelButtonText: '取消',
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#6b7280'
    })

    if (result.isConfirmed) {
      try {
        await signOut()
      } catch (error) {
        console.error('登出失败:', error)
        Swal.fire({
          icon: 'error',
          title: '登出失败',
          text: '登出失败，请重试',
          confirmButtonColor: '#3b82f6'
        })
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="w-[80%] max-w-[1600px] mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">🔐 KeySafe</h1>
              <p className="text-sm text-gray-500">安全的密钥管理系统</p>
            </div>

            {/* 用户信息和登出 */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>{user?.email}</span>
              </div>
              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                登出
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="w-[80%] max-w-[1600px] mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  )
}
