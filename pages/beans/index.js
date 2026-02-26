const { beans, regions } = require('../../utils/data')

Page({
  data: {
    beans,
    filteredBeans: beans,
    keyword: '',
    flavorFilters: [
      { key: 'all', label: '全部' },
      { key: '花香', label: '🌸 花香' },
      { key: '果酸', label: '🍋 果酸' },
      { key: '巧克力', label: '🍫 巧克力' },
      { key: '坚果', label: '🌰 坚果' },
      { key: '草本', label: '🌿 草本' },
      { key: '甜感', label: '🍯 甜感' }
    ],
    activeFlavorFilter: 'all',
    regionFilters: [{ id: 'all', flag: '🌍', name_cn: '全部产区' }, ...regions],
    activeRegionFilter: 'all',
    favMap: {}
  },

  onLoad() {
    this.loadFavorites()
  },

  onShow() {
    this.loadFavorites()
  },

  loadFavorites() {
    const favorites = wx.getStorageSync('favorites') || { beans: [] }
    const favMap = {}
    favorites.beans.forEach(id => { favMap[id] = true })
    this.setData({ favMap })
  },

  // 供地图页调用
  filterByRegion(regionId) {
    this.setData({ activeRegionFilter: regionId })
    this.applyFilters()
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value })
    this.applyFilters()
  },

  clearSearch() {
    this.setData({ keyword: '' })
    this.applyFilters()
  },

  onFlavorFilter(e) {
    this.setData({ activeFlavorFilter: e.currentTarget.dataset.key })
    this.applyFilters()
  },

  onRegionFilter(e) {
    this.setData({ activeRegionFilter: e.currentTarget.dataset.id })
    this.applyFilters()
  },

  applyFilters() {
    const { keyword, activeFlavorFilter, activeRegionFilter } = this.data
    let result = [...beans]

    // 关键词搜索
    if (keyword) {
      const kw = keyword.toLowerCase()
      result = result.filter(b =>
        b.name_cn.includes(kw) ||
        b.name_en.toLowerCase().includes(kw) ||
        b.region_cn.includes(kw)
      )
    }

    // 风味筛选
    if (activeFlavorFilter !== 'all') {
      result = result.filter(b =>
        b.flavor_tags.some(tag => tag.includes(activeFlavorFilter))
      )
    }

    // 产区筛选
    if (activeRegionFilter !== 'all') {
      result = result.filter(b => b.region_id === activeRegionFilter)
    }

    this.setData({ filteredBeans: result })
  },

  clearAllFilter() {
    this.setData({
      keyword: '',
      activeFlavorFilter: 'all',
      activeRegionFilter: 'all',
      filteredBeans: beans
    })
  },

  toggleFavorite(e) {
    const id = e.currentTarget.dataset.id
    const favorites = wx.getStorageSync('favorites') || { beans: [] }
    const idx = favorites.beans.indexOf(id)
    if (idx > -1) {
      favorites.beans.splice(idx, 1)
    } else {
      favorites.beans.push(id)
    }
    wx.setStorageSync('favorites', favorites)
    this.loadFavorites()
    wx.showToast({
      title: idx > -1 ? '已取消收藏' : '收藏成功',
      icon: 'none',
      duration: 1200
    })
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/beans/detail/index?id=${id}` })
  }
})
