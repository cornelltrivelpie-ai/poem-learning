const poems = require('../../data/poems.js');
const { getTodayPoems } = require('../../data/ebbinghaus.js');
const { getOpenid, getLearningRecords } = require('../../utils/storage.js');

Page({
  data: {
    reviewPoems: []
  },

  onLoad() {
    this.loadReviewList();
  },

  async loadReviewList() {
    try {
      const openid = getOpenid();
      if (!openid) return;

      const records = getLearningRecords();
      const todayPoems = await getTodayPoems(poems, records);

      this.setData({ reviewPoems: todayPoems });
    } catch (err) {
      console.error(err);
    }
  },

  goToDetail(e) {
    wx.navigateTo({
      url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}`
    });
  }
});
