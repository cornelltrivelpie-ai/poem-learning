const poems = require('../../data/poems.js');
const { needsReviewToday, getTodayPoems } = require('../../data/ebbinghaus.js');
const { getOpenid, getLearningRecords, updateReviewCount } = require('../../utils/storage.js');

Page({
  data: { today: '', todayPoems: [] },
  onLoad() {
    this.setData({ today: this.formatDate(new Date()) });
    this.getTodayPoems();
  },
  formatDate(date) {
    return `${date.getFullYear()}年${date.getMonth()+1}月${date.getDate()}日`;
  },
  async getTodayPoems() {
    try {
      const openid = getOpenid();
      if (!openid) return;
      const records = getLearningRecords();
      const todayPoems = await getTodayPoems(poems, records);
      this.setData({ todayPoems });
    } catch (err) {
      console.error(err);
    }
  },
  goToDetail(e) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${e.currentTarget.dataset.id}` });
  },
  async completePoem(e) {
    const id = e.currentTarget.dataset.id;
    try {
      await updateReviewCount(id);
      wx.showToast({ title: '已完成', icon: 'success' });
      this.getTodayPoems();
    } catch (err) {
      console.error(err);
    }
  }
});
