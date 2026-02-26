const { regions } = require('../../utils/data')

Page({
  data: {
    regions,
    filteredRegions: regions,
    continents: ['全部', '非洲', '中美洲', '南美洲', '亚太'],
    continentFilter: '全部',
    selectedRegion: null,
    drawerShow: false,
    mapWidth: 375,
    mapHeight: 180
  },

  onLoad() {
    const sysInfo = wx.getSystemInfoSync()
    this.setData({
      mapWidth: sysInfo.windowWidth,
      mapHeight: 180
    })
    this.drawWorldMap()
  },

  onShow() {
    this.drawWorldMap()
  },

  // 绘制世界地图（Canvas 2D 简化版）
  drawWorldMap() {
    const ctx = wx.createCanvasContext('worldMap')
    const w = this.data.mapWidth
    const h = this.data.mapHeight

    // 背景
    ctx.setFillStyle('#1a0a00')
    ctx.fillRect(0, 0, w, h)

    // 绘制简化大陆轮廓
    this.drawContinents(ctx, w, h)

    // 经纬网格（淡化）
    ctx.setStrokeStyle('rgba(200,149,108,0.08)')
    ctx.setLineWidth(1)
    for (let x = 0; x <= w; x += w / 6) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke()
    }
    for (let y = 0; y <= h; y += h / 3) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke()
    }

    ctx.draw()
  },

  drawContinents(ctx, w, h) {
    const scale = (x, y) => [x / 100 * w, y / 100 * h]

    // 北美洲
    ctx.setFillStyle('rgba(93,55,27,0.5)')
    ctx.beginPath()
    ctx.moveTo(...scale(8, 15))
    ctx.lineTo(...scale(32, 15))
    ctx.lineTo(...scale(34, 25))
    ctx.lineTo(...scale(28, 35))
    ctx.lineTo(...scale(22, 55))
    ctx.lineTo(...scale(14, 55))
    ctx.lineTo(...scale(8, 40))
    ctx.lineTo(...scale(6, 25))
    ctx.closePath()
    ctx.fill()

    // 南美洲
    ctx.beginPath()
    ctx.moveTo(...scale(22, 55))
    ctx.lineTo(...scale(36, 55))
    ctx.lineTo(...scale(38, 70))
    ctx.lineTo(...scale(32, 88))
    ctx.lineTo(...scale(22, 85))
    ctx.lineTo(...scale(16, 70))
    ctx.lineTo(...scale(18, 58))
    ctx.closePath()
    ctx.fill()

    // 欧洲
    ctx.beginPath()
    ctx.moveTo(...scale(44, 12))
    ctx.lineTo(...scale(60, 12))
    ctx.lineTo(...scale(62, 28))
    ctx.lineTo(...scale(54, 32))
    ctx.lineTo(...scale(44, 28))
    ctx.closePath()
    ctx.fill()

    // 非洲
    ctx.beginPath()
    ctx.moveTo(...scale(44, 32))
    ctx.lineTo(...scale(66, 32))
    ctx.lineTo(...scale(68, 48))
    ctx.lineTo(...scale(62, 68))
    ctx.lineTo(...scale(54, 78))
    ctx.lineTo(...scale(44, 72))
    ctx.lineTo(...scale(40, 55))
    ctx.lineTo(...scale(42, 38))
    ctx.closePath()
    ctx.fill()

    // 亚洲
    ctx.beginPath()
    ctx.moveTo(...scale(60, 12))
    ctx.lineTo(...scale(95, 12))
    ctx.lineTo(...scale(95, 30))
    ctx.lineTo(...scale(88, 55))
    ctx.lineTo(...scale(78, 60))
    ctx.lineTo(...scale(66, 48))
    ctx.lineTo(...scale(62, 32))
    ctx.closePath()
    ctx.fill()

    // 澳洲
    ctx.beginPath()
    ctx.moveTo(...scale(76, 62))
    ctx.lineTo(...scale(92, 62))
    ctx.lineTo(...scale(94, 76))
    ctx.lineTo(...scale(84, 82))
    ctx.lineTo(...scale(74, 76))
    ctx.closePath()
    ctx.fill()

    // 海洋颜色（深蓝绿）覆盖非大陆区域 - 实际用背景色代替
  },

  onMapTap(e) {
    // Canvas 点击事件（可扩展为更精确的区域识别）
  },

  onRegionTap(e) {
    const id = e.currentTarget.dataset.id
    const region = this.data.regions.find(r => r.id === id)
    if (region) {
      this.setData({
        selectedRegion: region,
        drawerShow: true
      })
    }
  },

  onContinentFilter(e) {
    const continent = e.currentTarget.dataset.continent
    const filtered = continent === '全部'
      ? this.data.regions
      : this.data.regions.filter(r => r.continent === continent)
    this.setData({
      continentFilter: continent,
      filteredRegions: filtered
    })
  },

  toggleContinent() {
    // 可扩展为弹窗筛选
  },

  closeDrawer() {
    this.setData({
      drawerShow: false,
      selectedRegion: null
    })
  },

  goToBeansOfRegion() {
    const regionId = this.data.selectedRegion.id
    wx.switchTab({
      url: '/pages/beans/index',
      success: () => {
        const page = getCurrentPages().find(p => p.route === 'pages/beans/index')
        if (page) {
          page.filterByRegion && page.filterByRegion(regionId)
        }
      }
    })
    this.closeDrawer()
  }
})
