const { beans } = require('../../../utils/data')

Page({
  data: {
    bean: null,
    isFavorite: false,
    grindOptions: ['极粗', '粗', '中粗', '中细', '细', '极细']
  },

  onLoad(options) {
    const bean = beans.find(b => b.id === options.id)
    if (bean) {
      wx.setNavigationBarTitle({ title: bean.name_cn })
      this.setData({ bean })
      this.checkFavorite(bean.id)
    }
  },

  onShow() {
    if (this.data.bean) {
      this.checkFavorite(this.data.bean.id)
    }
  },

  checkFavorite(id) {
    const favorites = wx.getStorageSync('favorites') || { beans: [] }
    this.setData({ isFavorite: favorites.beans.includes(id) })
  },

  toggleFavorite() {
    const id = this.data.bean.id
    const favorites = wx.getStorageSync('favorites') || { beans: [] }
    const idx = favorites.beans.indexOf(id)
    if (idx > -1) {
      favorites.beans.splice(idx, 1)
    } else {
      favorites.beans.push(id)
    }
    wx.setStorageSync('favorites', favorites)
    this.setData({ isFavorite: idx === -1 })
    wx.showToast({
      title: idx > -1 ? '已取消收藏' : '收藏成功 ❤️',
      icon: 'none',
      duration: 1200
    })
  },

  goToBrew(e) {
    const brewName = e.currentTarget.dataset.brew
    wx.switchTab({ url: '/pages/brew/index' })
  }
})
