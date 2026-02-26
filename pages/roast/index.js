const { roastLevels } = require('../../utils/data')

Page({
  data: {
    roastLevels,
    activeLevel: 'light',
    currentLevel: roastLevels[0]
  },

  onLevelSelect(e) {
    const id = e.currentTarget.dataset.id
    const level = roastLevels.find(l => l.id === id)
    this.setData({
      activeLevel: id,
      currentLevel: level
    })
  }
})
