const { beans, brewMethods } = require('../../utils/data')

Page({
  data: {
    preferences: { acidity: 3, bitterness: 2, body: 4 },
    prefLabels: {
      acidity: ['极低', '偏低', '适中', '偏高', '极高'],
      bitterness: ['极低', '偏低', '适中', '偏高', '极高'],
      body: ['极轻', '偏轻', '适中', '偏厚', '极厚']
    },
    editingPrefs: false,
    favBeans: [],
    favBrews: [],
    tastingNotes: [],
    showNoteModal: false,
    newNote: { bean: '', content: '', acidity: 3, bitterness: 2, body: 3 }
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const preferences = wx.getStorageSync('preferences') || { acidity: 3, bitterness: 2, body: 4 }
    const favorites = wx.getStorageSync('favorites') || { beans: [], brews: [] }
    const tastingNotes = wx.getStorageSync('tastingNotes') || []

    const favBeans = (favorites.beans || []).map(id => beans.find(b => b.id === id)).filter(Boolean)
    const favBrews = (favorites.brews || []).map(id => brewMethods.find(b => b.id === id)).filter(Boolean)

    this.setData({ preferences, favBeans, favBrews, tastingNotes })
  },

  editPreferences() {
    this.setData({ editingPrefs: !this.data.editingPrefs })
  },

  onPrefChange(e) {
    const key = e.currentTarget.dataset.key
    const val = e.detail.value
    const preferences = { ...this.data.preferences, [key]: val }
    this.setData({ preferences })
  },

  savePreferences() {
    wx.setStorageSync('preferences', this.data.preferences)
    this.setData({ editingPrefs: false })
    wx.showToast({ title: '偏好已保存', icon: 'success' })
  },

  goToBeanDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/beans/detail/index?id=${id}` })
  },

  goToBrewDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/brew/detail/index?id=${id}` })
  },

  goToBeans() {
    wx.switchTab({ url: '/pages/beans/index' })
  },

  goToBrew() {
    wx.switchTab({ url: '/pages/brew/index' })
  },

  showAddNote() {
    this.setData({ showNoteModal: true })
  },

  closeNoteModal() {
    this.setData({ showNoteModal: false })
  },

  onNoteInput(e) {
    const key = e.currentTarget.dataset.key
    const val = e.detail.value !== undefined ? e.detail.value : e.detail
    const newNote = { ...this.data.newNote, [key]: val }
    this.setData({ newNote })
  },

  saveNote() {
    const { newNote } = this.data
    if (!newNote.bean.trim()) {
      wx.showToast({ title: '请填写咖啡名称', icon: 'none' })
      return
    }
    const now = new Date()
    const dateStr = `${now.getMonth() + 1}/${now.getDate()}`
    const note = {
      id: Date.now(),
      ...newNote,
      date: dateStr
    }
    const notes = [note, ...this.data.tastingNotes]
    wx.setStorageSync('tastingNotes', notes)
    this.setData({
      tastingNotes: notes,
      showNoteModal: false,
      newNote: { bean: '', content: '', acidity: 3, bitterness: 2, body: 3 }
    })
    wx.showToast({ title: '笔记已保存 📝', icon: 'none' })
  },

  deleteNote(e) {
    const id = e.currentTarget.dataset.id
    wx.showModal({
      title: '删除笔记',
      content: '确定要删除这条笔记吗？',
      success: (res) => {
        if (res.confirm) {
          const notes = this.data.tastingNotes.filter(n => n.id !== id)
          wx.setStorageSync('tastingNotes', notes)
          this.setData({ tastingNotes: notes })
        }
      }
    })
  }
})
