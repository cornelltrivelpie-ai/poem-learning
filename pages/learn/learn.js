const poems = require('../../data/poems.js');
const { getOpenid, getLearningRecords, saveLearningRecord } = require('../../utils/storage.js');

Page({
  data: {
    poems: [],
    learnedIds: []
  },

  onLoad() {
    this.setData({ poems });
    this.getLearnedIds();
  },

  getLearnedIds() {
    try {
      const openid = getOpenid();
      if (!openid) {
        return;
      }

      const records = getLearningRecords();
      const learnedIds = records.map(r => r.poemId);

      this.setData({ learnedIds });
    } catch (err) {
      console.error('获取学习记录失败', err);
    }
  },

  async startLearn(e) {
    const id = parseInt(e.currentTarget.dataset.id);
    const learnedIds = this.data.learnedIds;

    if (learnedIds.includes(id)) {
      wx.showToast({
        title: '这首诗已经在学习中',
        icon: 'none'
      });
      return;
    }

    try {
      await saveLearningRecord({
        poemId: id,
        reviewCount: 0,
        nextReviewIndex: 0
      });

      wx.showToast({
        title: '开始学习',
        icon: 'success'
      });

      setTimeout(() => {
        wx.navigateTo({
          url: `/pages/detail/detail?id=${id}`
        });
      }, 1000);
    } catch (err) {
      console.error('开始学习失败', err);
      wx.showToast({
        title: '操作失败',
        icon: 'none'
      });
    }
  },

  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    });
  }
});
