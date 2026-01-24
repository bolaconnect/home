import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import Dropdown from '../../../components/ui/Dropdown'
import EmptyState from '../../../components/ui/EmptyState'
import CreateAppModal from './components/CreateAppModal'
import EditAppModal from './components/EditAppModal'
import { PlusIcon, EditIcon, TrashIcon, MoreVerticalIcon, CopyIcon, SearchIcon } from '../../../components/icons'
import { useAuth } from '../../../contexts/AuthContext'
import { copyToClipboard } from '../../../utils/copyToClipboard'

interface App {
  id: string
  name: string
  playStoreLink: string
  imageUrl?: string
  status: 'active' | 'inactive' | 'suspended'
  cardPrefix?: string
  note?: string
}

const Apps: React.FC = () => {
  const { userRole } = useAuth()
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const isManager = userRole === 'manager'
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedApp, setSelectedApp] = useState<App | null>(null)
  const [apps, setApps] = useState<App[]>([
    {
      id: '1',
      name: 'Talking Tom Gold Run',
      playStoreLink: 'https://play.google.com/pc-store/games/details?id=com.outfit7.talkingtomgoldrun&pcampaignid=WS_games_home_windows_rfy_cluster',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.outfit7.talkingtomgoldrun',
      status: 'active',
      cardPrefix: '4111',
      note: 'Endless runner game với Talking Tom và bạn bè',
    },
    {
      id: '2',
      name: 'Clash of Clans',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.supercell.clashofclans',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.supercell.clashofclans',
      status: 'active',
      cardPrefix: '5222',
      note: 'Game chiến thuật xây dựng làng',
    },
    {
      id: '3',
      name: 'PUBG Mobile',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.tencent.ig',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.tencent.ig',
      status: 'active',
      cardPrefix: '4333',
      note: 'Battle royale game phổ biến',
    },
    {
      id: '4',
      name: 'Free Fire',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.dts.freefireth',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.dts.freefireth',
      status: 'active',
      cardPrefix: '5444',
      note: 'Battle royale game nhẹ',
    },
    {
      id: '5',
      name: 'Mobile Legends',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.mobile.legends',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.mobile.legends',
      status: 'inactive',
      cardPrefix: '4555',
      note: 'MOBA game phổ biến',
    },
    {
      id: '6',
      name: 'Call of Duty Mobile',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.activision.callofduty.shooter',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.activision.callofduty.shooter',
      status: 'active',
      cardPrefix: '4111',
      note: 'FPS game hành động',
    },
    {
      id: '7',
      name: 'Genshin Impact',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.miHoYo.GenshinImpact',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.miHoYo.GenshinImpact',
      status: 'active',
      cardPrefix: '5222',
      note: 'RPG game thế giới mở',
    },
    {
      id: '8',
      name: 'Among Us',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.innersloth.amongus',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.innersloth.amongus',
      status: 'suspended',
      cardPrefix: '4333',
      note: 'Game xã hội giải đố',
    },
    {
      id: '9',
      name: 'Roblox',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.roblox.client',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.roblox.client',
      status: 'active',
      cardPrefix: '5444',
      note: 'Nền tảng game sáng tạo',
    },
    {
      id: '10',
      name: 'Minecraft',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.mojang.minecraftpe',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.mojang.minecraftpe',
      status: 'active',
      cardPrefix: '4555',
      note: 'Game xây dựng sandbox',
    },
    {
      id: '11',
      name: 'Brawl Stars',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.supercell.brawlstars',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.supercell.brawlstars',
      status: 'active',
      cardPrefix: '4111',
      note: 'Game chiến đấu nhanh',
    },
    {
      id: '12',
      name: 'Subway Surfers',
      playStoreLink: 'https://play.google.com/store/apps/details?id=com.kiloo.subwaysurf',
      imageUrl: 'https://icon.horse/icon/play.google.com/store/apps/details?id=com.kiloo.subwaysurf',
      status: 'inactive',
      cardPrefix: '5222',
      note: 'Game chạy vô tận',
    },
  ])

  const handleCreateApp = (data: {
    name: string
    playStoreLink: string
    status: 'active' | 'inactive' | 'suspended'
    cardPrefix?: string
    note?: string
    imageUrl?: string
  }) => {
    const imageUrl = data.imageUrl || getAppImageUrl(data.playStoreLink)

    const newApp: App = {
      id: String(Date.now()),
      name: data.name,
      playStoreLink: data.playStoreLink,
      imageUrl,
      status: data.status,
      cardPrefix: data.cardPrefix,
      note: data.note,
    }
    setApps([...apps, newApp])
    // TODO: Show success toast
  }

  const handleEditApp = (data: {
    id: string
    name: string
    playStoreLink: string
    status: 'active' | 'inactive' | 'suspended'
    cardPrefix?: string
    note?: string
    imageUrl?: string
  }) => {
    const imageUrl = data.imageUrl || getAppImageUrl(data.playStoreLink)

    setApps(
      apps.map((app) =>
        app.id === data.id
          ? {
              ...app,
              name: data.name,
              playStoreLink: data.playStoreLink,
              imageUrl: imageUrl || app.imageUrl,
              status: data.status,
              cardPrefix: data.cardPrefix,
              note: data.note,
            }
          : app
      )
    )
    // TODO: Show success toast
  }

  const handleDeleteApp = (appId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa app này?')) {
      setApps(apps.filter((app) => app.id !== appId))
      // TODO: Show success toast
    }
  }

  const handleEdit = (app: App) => {
    setSelectedApp(app)
    setIsEditModalOpen(true)
  }

  const handleCopyLink = async (link: string) => {
    const success = await copyToClipboard(link)
    if (success) {
      // TODO: Show toast notification
      console.log('Copied link:', link)
    }
  }

  const extractAppIdFromLink = (link: string): string | null => {
    try {
      const url = new URL(link)
      const idMatch = url.searchParams.get('id')
      return idMatch || null
    } catch {
      // Try to extract from path if searchParams doesn't work
      const idMatch = link.match(/[?&]id=([^&]+)/)
      return idMatch ? idMatch[1] : null
    }
  }

  const getAppImageUrl = (playStoreLink: string, existingImageUrl?: string): string | undefined => {
    // If imageUrl is already provided, use it
    if (existingImageUrl) return existingImageUrl
    
    const appId = extractAppIdFromLink(playStoreLink)
    if (!appId) return undefined
    
    // Try using a proxy service to get Play Store app icon
    // Note: These services may not always work due to CORS or rate limiting
    // In production, you should use a backend API to fetch the icon
    
    // Method 1: Using icon.horse service
    return `https://icon.horse/icon/play.google.com/store/apps/details?id=${appId}`
    
    // Alternative methods (uncomment to try):
    // Method 2: Using favicon service
    // return `https://www.google.com/s2/favicons?domain=play.google.com&sz=256`
    
    // Method 3: Direct Play Store (requires backend proxy due to CORS)
    // return `https://play-lh.googleusercontent.com/${appId}`
  }

  const getStatusBadge = (status: 'active' | 'inactive' | 'suspended') => {
    const variants = {
      active: 'success' as const,
      inactive: 'default' as const,
      suspended: 'error' as const,
    }
    const labels = {
      active: 'Active',
      inactive: 'Inactive',
      suspended: 'Suspended',
    }
    return (
      <Badge variant={variants[status]} dot>
        {labels[status]}
      </Badge>
    )
  }

  const filteredApps = apps.filter(app => {
    if (filterStatus !== 'all' && app.status !== filterStatus) return false
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const matchesName = app.name.toLowerCase().includes(query)
      const matchesNote = app.note?.toLowerCase().includes(query)
      const matchesPrefix = app.cardPrefix?.toLowerCase().includes(query)
      if (!matchesName && !matchesNote && !matchesPrefix) return false
    }
    return true
  })

  useEffect(() => {
    setPageTitle('Quản lý App')
    setPageDescription('Quản lý các ứng dụng từ Play Store')
    setPageActions(undefined)
    setFilters(
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <SearchIcon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
          />
          <input
            type="text"
            placeholder="Tìm kiếm tên app, ghi chú, đầu thẻ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-10 pr-3 text-sm bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive' | 'suspended')}
          className="px-3 py-1.5 text-sm border border-border-tertiary rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="suspended">Suspended</option>
        </select>
        {isManager && (
          <div className="flex items-center gap-2 ml-auto">
            <Button variant="primary" size="sm" onClick={() => setIsCreateModalOpen(true)}>
              <PlusIcon size={18} className="mr-1.5" />
              Thêm app
            </Button>
          </div>
        )}
      </div>
    )
    return () => {
      setPageTitle('Dashboard')
      setPageDescription(undefined)
      setPageActions(undefined)
      setFilters(undefined)
    }
  }, [setPageTitle, setPageDescription, setPageActions, setFilters, isManager, filterStatus, searchQuery])

  return (
    <DashboardLayout>
      <div className="w-full">
        {/* Cards List or Empty State */}
        {filteredApps.length === 0 ? (
          <div className="bg-white border border-border-tertiary rounded-xl">
            <EmptyState
              icon={<div className="w-16 h-16 bg-background-tertiary rounded-xl" />}
              title="Chưa có app nào"
              description="Bắt đầu bằng cách thêm app đầu tiên"
              actionLabel="Thêm app"
              onAction={() => setIsCreateModalOpen(true)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredApps.map((app) => (
                <div
                  key={app.id}
                  className="bg-white border border-border-tertiary rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow w-full relative"
                  style={{ maxWidth: '384px' }}
                >
                  <div className="flex" style={{ minWidth: '256px' }}>
                  {/* App Image - Horizontal */}
                  <div className="w-32 h-32 flex-shrink-0 bg-background-secondary flex items-center justify-center p-4">
                    {app.imageUrl ? (
                      <img
                        src={app.imageUrl}
                        alt={app.name}
                        className="w-full h-full object-contain rounded-lg"
                        onError={(e) => {
                          // Fallback to placeholder if image fails to load
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          if (target.parentElement) {
                            const fallback = target.parentElement.querySelector('.fallback-placeholder') as HTMLElement
                            if (fallback) {
                              fallback.style.display = 'flex'
                            } else {
                              target.parentElement.innerHTML = `
                                <div class="w-full h-full flex items-center justify-center bg-background-tertiary rounded-lg">
                                  <span class="text-2xl">📱</span>
                                </div>
                              `
                            }
                          }
                        }}
                      />
                    ) : null}
                    {/* Fallback placeholder */}
                    <div className="fallback-placeholder hidden w-full h-full items-center justify-center bg-background-tertiary rounded-lg">
                      <span className="text-2xl">📱</span>
                    </div>
                  </div>

                  {/* App Info - Horizontal */}
                  <div className="flex-1 p-4 flex flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <h3 className="text-base font-semibold text-text-primary flex-1 min-w-0 truncate">
                        {app.name}
                      </h3>
                      {isManager && (
                        <div className="relative z-[100] flex-shrink-0">
                          <Dropdown
                            trigger={
                              <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-background-secondary transition-colors text-text-secondary hover:text-text-primary">
                                <MoreVerticalIcon size={20} />
                              </button>
                            }
                            items={[
                              {
                                label: 'Chỉnh sửa',
                                icon: EditIcon,
                                onClick: () => handleEdit(app),
                              },
                              {
                                label: 'Xóa',
                                icon: TrashIcon,
                                onClick: () => handleDeleteApp(app.id),
                                danger: true,
                              },
                            ]}
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-2 mb-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs text-text-secondary whitespace-nowrap">Trạng thái:</span>
                        {getStatusBadge(app.status)}
                      </div>
                      {app.cardPrefix && (
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs text-text-secondary whitespace-nowrap">Đầu thẻ:</span>
                          <span className="text-xs font-mono text-text-primary font-semibold">
                            {app.cardPrefix}
                          </span>
                        </div>
                      )}
                      {app.note && (
                        <div className="min-w-0">
                          <span className="text-xs text-text-secondary block mb-1">Ghi chú:</span>
                          <p className="text-xs text-text-primary line-clamp-2 break-words">
                            {app.note}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-border-tertiary mt-auto">
                      <Button
                        variant="secondary"
                        onClick={() => handleCopyLink(app.playStoreLink)}
                        className="text-sm w-full"
                      >
                        <CopyIcon size={16} className="mr-2" />
                        Copy link
                      </Button>
                    </div>
                  </div>
                  </div>
                </div>
              ))}
            </div>
        )}

        {/* Modals */}
        {isManager && (
          <>
            <CreateAppModal
              isOpen={isCreateModalOpen}
              onClose={() => setIsCreateModalOpen(false)}
              onSubmit={handleCreateApp}
            />

            <EditAppModal
              isOpen={isEditModalOpen}
              onClose={() => {
                setIsEditModalOpen(false)
                setSelectedApp(null)
              }}
              app={selectedApp}
              onSubmit={handleEditApp}
            />
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Apps
