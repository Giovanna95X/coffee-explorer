App({
  onLaunch() {
    // 初始化本地数据
    const favorites = wx.getStorageSync('favorites') || { beans: [], brews: [] }
    if (!wx.getStorageSync('favorites')) {
      wx.setStorageSync('favorites', favorites)
    }
    const tastingNotes = wx.getStorageSync('tastingNotes') || []
    if (!wx.getStorageSync('tastingNotes')) {
      wx.setStorageSync('tastingNotes', tastingNotes)
    }
    const preferences = wx.getStorageSync('preferences') || {
      acidity: 3,
      bitterness: 2,
      body: 4
    }
    if (!wx.getStorageSync('preferences')) {
      wx.setStorageSync('preferences', preferences)
    }
  },

  globalData: {
    userInfo: null
  }
})
