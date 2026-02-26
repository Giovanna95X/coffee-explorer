const { brewMethods } = require('../../utils/data')

Page({
  data: {
    brewMethods,
    filteredBrews: brewMethods,
    difficultyOptions: ['全部', '入门', '进阶', '专业'],
    difficultyFilter: '全部'
  },

  onDifficultyFilter(e) {
    const val = e.currentTarget.dataset.val
    let filtered = brewMethods
    if (val === '入门') filtered = brewMethods.filter(b => b.difficulty <= 1)
    else if (val === '进阶') filtered = brewMethods.filter(b => b.difficulty === 2 || b.difficulty === 3)
    else if (val === '专业') filtered = brewMethods.filter(b => b.difficulty >= 4)
    this.setData({ difficultyFilter: val, filteredBrews: filtered })
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/brew/detail/index?id=${id}` })
  }
})
