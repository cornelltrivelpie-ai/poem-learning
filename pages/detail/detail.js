const poems = require('../../data/poems.js');
const { updateReviewCount, getLearningRecords } = require('../../utils/storage.js');

Page({
  data: {
    poem: null,
    poemId: null
  },

  onLoad(options) {
    const id = parseInt(options.id);
    const poem = poems.find(p => p.id === id);

    this.setData({
      poem,
      poemId: id
    });
  },

  async review() {
    const { poemId } = this.data;
    try {
      const updatedRecord = await updateReviewCount(poemId);

      if (updatedRecord) {
        wx.showToast({
          title: `第${updatedRecord.reviewCount}次复习完成`,
          icon: 'success'
        });

        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      } else {
        wx.showToast({
          title: '复习失败',
          icon: 'error'
        });
      }
    } catch (err) {
      console.error(err);
      wx.showToast({
        title: '复习失败',
        icon: 'error'
      });
    }
  }
});
