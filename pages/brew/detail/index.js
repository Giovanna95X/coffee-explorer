const { brewMethods } = require('../../../utils/data')

Page({
  data: {
    brew: null,
    isFavorite: false,
    grindOptions: ['极粗', '粗', '中粗', '中细', '细', '极细']
  },

  onLoad(options) {
    const brew = brewMethods.find(b => b.id === options.id)
    if (brew) {
      wx.setNavigationBarTitle({ title: brew.name })
      this.setData({ brew })
      this.checkFavorite(brew.id)
    }
  },

  onShow() {
    if (this.data.brew) {
      this.checkFavorite(this.data.brew.id)
    }
  },

  checkFavorite(id) {
    const favorites = wx.getStorageSync('favorites') || { beans: [], brews: [] }
    this.setData({ isFavorite: (favorites.brews || []).includes(id) })
  },

  toggleFavorite() {
    const id = this.data.brew.id
    const favorites = wx.getStorageSync('favorites') || { beans: [], brews: [] }
    if (!favorites.brews) favorites.brews = []
    const idx = favorites.brews.indexOf(id)
    if (idx > -1) {
      favorites.brews.splice(idx, 1)
    } else {
      favorites.brews.push(id)
    }
    wx.setStorageSync('favorites', favorites)
    this.setData({ isFavorite: idx === -1 })
    wx.showToast({
      title: idx > -1 ? '已取消收藏' : '收藏成功 ❤️',
      icon: 'none',
      duration: 1200
    })
  },

  goToBean(e) {
    wx.switchTab({ url: '/pages/beans/index' })
  }
})
